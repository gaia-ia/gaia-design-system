import type { ComponentType } from "react";

import { type CatalogItem, findComponent } from "../catalog";
import { type Token, tokensIn } from "./theme";

const modules = import.meta.glob<ComponentType>("../examples/*.tsx", {
  import: "default",
});
const sources = import.meta.glob<string>("../examples/*.tsx", {
  query: "?raw",
  import: "default",
});
const styles = import.meta.glob<string>(
  [
    "../../../../packages/ui/src/*/*/styles.module.css",
    "../../../../packages/ui/src/utils/menu.module.css",
  ],
  { query: "?raw", import: "default" },
);

// Os três menus dividem o mesmo CSS.
const MENU_STYLE = "../../../../packages/ui/src/utils/menu.module.css";
const MENUS = ["DropdownMenu", "ContextMenu", "Menubar"];

export type ComponentData = {
  item: CatalogItem;
  Example: ComponentType;
  source: string;
  tokens: Token[];
};

export const loadExample = (slug: string) =>
  modules[`../examples/${slug}.tsx`]();

/** Exemplo, código e tokens de um componente; `null` se ele não existe. */
export const loadComponent = async (
  slug?: string,
): Promise<ComponentData | null> => {
  const item = findComponent(slug);
  if (!item) return null;

  const file = `../examples/${item.slug}.tsx`;
  const style = `../../../../packages/ui/src/${item.folder}/styles.module.css`;
  const isMenu = MENUS.some((name) => item.folder.endsWith(`/${name}`));
  const [Example, source, css, menuCss] = await Promise.all([
    modules[file](),
    sources[file](),
    styles[style]?.() ?? "",
    isMenu ? styles[MENU_STYLE]() : "",
  ]);
  return {
    item,
    Example,
    source: source.trim(),
    tokens: tokensIn(css + menuCss),
  };
};
