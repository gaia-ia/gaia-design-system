import { catalog } from "./catalog";

export type PageMeta = { path: string; title: string; description: string };

const SITE = "GAIA Design System";

/** Todas as páginas do site. O build cria um HTML para cada uma. */
export const pages: PageMeta[] = [
  {
    path: "/",
    title: SITE,
    description: `${catalog.length} componentes React no padrão do shadcn/ui, em CSS puro, com todo o visual em um só arquivo de tokens.`,
  },
  {
    path: "/como-usar",
    title: `Como usar · ${SITE}`,
    description: "Instale, importe o tema e monte a primeira tela.",
  },
  {
    path: "/componentes",
    title: `Componentes · ${SITE}`,
    description: `Os ${catalog.length} componentes funcionando, com o código de cada um.`,
  },
  {
    path: "/tokens",
    title: `Tokens · ${SITE}`,
    description: "Cores, letras, cantos e sombras, lidos direto do tema.",
  },
  ...catalog.map((item) => ({
    path: `/componentes/${item.slug}`,
    title: `${item.name} · ${SITE}`,
    description: item.description,
  })),
];

export const notFound: PageMeta = {
  path: "/404",
  title: `Página não encontrada · ${SITE}`,
  description: "",
};

export const metaFor = (pathname: string) =>
  pages.find((page) => page.path === (pathname.replace(/\/+$/, "") || "/")) ??
  notFound;
