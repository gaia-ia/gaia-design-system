import { Button } from "@gaia-dev/ui";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link, NavLink, useLoaderData } from "react-router-dom";

import { catalog, catalogGroups } from "../../catalog";
import { CodeBlock } from "../../components/CodeBlock";
import { Preview } from "../../components/Preview";
import { TokenList } from "../../components/TokenList";
import type { ComponentData } from "../../libs/examples";
import { REPO_URL, storyUrl } from "../../libs/links";
import { NotFoundPage } from "../NotFound";
import styles from "./styles.module.css";

/** Um componente: exemplo rodando, código, tokens e link para o Storybook. */
export const ComponentPage = () => {
  const data = useLoaderData() as ComponentData | null;
  const list = useRef<HTMLDivElement>(null);

  // Quem chega por link direto vê o componente atual na lista ao lado.
  useEffect(() => {
    const current = list.current?.querySelector<HTMLElement>("[aria-current]");
    if (!list.current || !current) return;
    list.current.scrollTop = current.offsetTop - list.current.clientHeight / 2;
  }, []);

  if (!data) return <NotFoundPage />;

  const { item, Example, source, tokens } = data;
  const index = catalog.indexOf(item);
  const previous = catalog[index - 1];
  const next = catalog[index + 1];

  return (
    <div className={styles.page}>
      <nav aria-label="Componentes" className={styles.nav}>
        <div ref={list} className={styles.navScroll}>
          {catalogGroups.map((group) => (
            <div key={group.title}>
              <p className={styles.navGroup}>{group.title}</p>
              <ul>
                {group.items.map((entry) => (
                  <li key={entry.slug}>
                    <NavLink to={`/componentes/${entry.slug}`}>
                      {entry.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      <article className={styles.content}>
        <header className={styles.top}>
          <div>
            <h1>{item.name}</h1>
            <p>{item.description}</p>
          </div>
          <div className={styles.links}>
            {item.storyId && (
              <Button asChild variant="outline" size="sm">
                <a href={storyUrl(item.storyId)}>
                  Props no Storybook
                  <ArrowUpRightIcon aria-hidden />
                </a>
              </Button>
            )}
            <Button asChild variant="ghost" size="sm">
              <a href={`${REPO_URL}/tree/main/packages/ui/src/${item.folder}`}>
                Código-fonte
              </a>
            </Button>
          </div>
        </header>

        {/* A chave recomeça o exemplo do zero em cada componente. */}
        <Preview key={item.slug}>
          <Example />
        </Preview>
        <CodeBlock code={source} label={`Código do exemplo de ${item.name}`} />

        {tokens.length > 0 && (
          <section className={styles.tokens}>
            <h2>Tokens que mudam este componente</h2>
            <TokenList tokens={tokens} />
          </section>
        )}

        <nav aria-label="Anterior e próximo" className={styles.pager}>
          {previous && (
            <Link to={`/componentes/${previous.slug}`}>
              <ArrowLeftIcon aria-hidden size={16} />
              {previous.name}
            </Link>
          )}
          {next && (
            <Link to={`/componentes/${next.slug}`} className={styles.next}>
              {next.name}
              <ArrowRightIcon aria-hidden size={16} />
            </Link>
          )}
        </nav>
      </article>
    </div>
  );
};
