import { useEffect, useRef } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";

import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { metaFor } from "../pageMeta";
import styles from "./styles.module.css";

export const SiteLayout = () => {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const previous = useRef(pathname);

  useEffect(() => {
    document.title = metaFor(pathname).title;
    if (previous.current === pathname) return;
    // Na troca de página, o leitor de tela e o Tab recomeçam do conteúdo.
    previous.current = pathname;
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a href="#conteudo" className={styles.skip}>
        Ir para o conteúdo
      </a>
      <Header />
      <main id="conteudo" ref={main} tabIndex={-1} className={styles.main}>
        <Outlet />
      </main>
      <Footer />
      {/* Na primeira carga a chave é sempre "default"; o caminho separa as páginas. */}
      <ScrollRestoration
        getKey={({ key, pathname, hash }) =>
          key === "default" ? pathname + hash : key
        }
      />
    </>
  );
};
