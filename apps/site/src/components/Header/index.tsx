import { Button } from "@gaia-dev/ui";
import {
  ArrowUpRightIcon,
  MoonIcon,
  RotateCcwIcon,
  SunIcon,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";

import { useColorScheme } from "../../hooks/useColorScheme";
import { asset, REPO_URL, STORYBOOK_URL } from "../../libs/links";
import { withTransition } from "../../libs/transition";
import { useTweaks } from "../../providers/TweaksProvider";
import styles from "./styles.module.css";

const links = [
  { to: "/como-usar", label: "Como usar" },
  { to: "/componentes", label: "Componentes" },
  { to: "/tokens", label: "Tokens" },
];

/** Topo do site: páginas, Storybook, modo claro/escuro. */
export const Header = () => {
  const [scheme, setScheme] = useColorScheme();
  const { isChanged, reset } = useTweaks();
  const isDark = scheme === "dark";

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo} aria-label="Página inicial">
          <img
            src={asset(isDark ? "gaia-logo-light.svg" : "gaia-logo-dark.svg")}
            alt="GAIA"
            width={83}
            height={24}
          />
        </Link>

        <nav aria-label="Principal" className={styles.nav}>
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} className={styles.link}>
              {label}
            </NavLink>
          ))}
          <a href={STORYBOOK_URL} className={styles.link}>
            Storybook
            <ArrowUpRightIcon aria-hidden size={14} />
          </a>
        </nav>

        <div className={styles.actions}>
          {isChanged && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => withTransition(reset)}
            >
              <RotateCcwIcon aria-hidden />
              <span className={styles.resetText}>Visual original</span>
            </Button>
          )}
          <Button variant="ghost" size="sm" asChild className={styles.repo}>
            <a href={REPO_URL}>GitHub</a>
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={isDark ? "Mudar para claro" : "Mudar para escuro"}
            onClick={() => setScheme(isDark ? "light" : "dark")}
          >
            {isDark ? <SunIcon aria-hidden /> : <MoonIcon aria-hidden />}
          </Button>
        </div>
      </div>
    </header>
  );
};
