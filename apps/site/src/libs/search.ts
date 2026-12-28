import type { CatalogItem } from "../catalog";

const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/** Filtra por nome ou descrição, sem ligar para acento ou espaço. */
export const search = (items: CatalogItem[], query: string) => {
  const words = normalize(query).split(/\s+/).filter(Boolean);

  return items.filter((item) => {
    const text = normalize(`${item.name} ${item.slug} ${item.description}`);
    return words.every((word) => text.includes(word));
  });
};
