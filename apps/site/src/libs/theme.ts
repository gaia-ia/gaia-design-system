import css from "@gaia-dev/theme/index.css?raw";

/**
 * Lê os tokens do próprio `index.css` do tema: nome, valor, seção e o
 * comentário logo acima. Quando o tema muda, a página de tokens muda junto.
 */

export type Token = {
  name: string;
  value: string;
  description: string;
  isColor: boolean;
};

export type TokenSection = { title: string; id: string; tokens: Token[] };

const start = css.indexOf(":root {");
const root = css.slice(start, css.indexOf("\n}", start));

// `/* ---- */`, `/* Nome */`: título de seção, sozinho entre duas réguas.
const SECTION =
  /\/\* -{10,} \*\/\s*\/\* ([^\n]+?) \*\/[\s\S]*?\/\* -{10,} \*\//g;
const TOKEN = /(?:\/\*((?:(?!\*\/)[\s\S])*)\*\/\s*)?(--[\w-]+):\s*([^;]+);/g;

const COLOR = /light-dark\(|^#|^rgb/;

const firstSentence = (comment = "") =>
  comment.includes("----")
    ? ""
    : (
        comment
          .replace(/\s+/g, " ")
          .trim()
          .match(/^.+?[.:](?=\s|$)/)?.[0] ?? ""
      )
        .replace(/:$/, ".")
        .replace(/`/g, "");

const toId = (title: string) =>
  title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\W+/g, "-");

const isColor = (value: string, all: Map<string, string>): boolean => {
  const alias = value.match(/^var\((--[\w-]+)\)$/)?.[1];
  return alias ? isColor(all.get(alias) ?? "", all) : COLOR.test(value);
};

const headings = [...root.matchAll(SECTION)];
const values = new Map(
  [...root.matchAll(TOKEN)].map(([, , name, value]) => [name, value]),
);

export const tokenSections: TokenSection[] = headings.map((heading, index) => {
  const title = heading[1].trim();
  const from = heading.index + heading[0].length;
  const body = root.slice(from, headings[index + 1]?.index);

  return {
    title,
    id: toId(title),
    tokens: [...body.matchAll(TOKEN)].map(([, comment, name, value]) => ({
      name,
      value: value.replace(/\s+/g, " "),
      description: firstSentence(comment),
      // Sombra tem cor no meio, mas não é uma cor.
      isColor: !name.startsWith("--shadow") && isColor(value, values),
    })),
  };
});

const byName = new Map(
  tokenSections
    .flatMap(({ tokens }) => tokens)
    .map((item) => [item.name, item]),
);

/** Os tokens que um CSS usa, na ordem em que aparecem no tema. */
export const tokensIn = (source: string) => {
  const used = new Set(source.match(/(?<=var\()--[\w-]+/g));
  return [...byName.values()].filter((token) => used.has(token.name));
};

/** `light-dark(a, b)` separado em [claro, escuro]. */
export const splitModes = (value: string) => {
  const inside = value.match(/^light-dark\((.*)\)$/)?.[1];
  if (!inside) return [value, value];
  // A vírgula que separa os modos é a que está fora de qualquer parêntese.
  let depth = 0;
  const comma = [...inside].findIndex((char) => {
    if (char === "(") depth++;
    if (char === ")") depth--;
    return char === "," && depth === 0;
  });
  return [inside.slice(0, comma).trim(), inside.slice(comma + 1).trim()];
};
