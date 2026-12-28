/**
 * Código do "Show code" nas páginas de Docs.
 *
 * O Storybook mostra só o JSX da story. Quando ela usa um componente auxiliar
 * do próprio arquivo, aparece `<CheckboxExample />`, que não serve para copiar.
 * Aqui o código ganha a definição do auxiliar, o que ele usa e os imports,
 * lidos do arquivo da story.
 */
const files = import.meta.glob("../stories/**/*.stories.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
});

// Com o Prettier, só declarações de topo (e comentários) começam na coluna 0.
const TOP_LEVEL =
  /^(?=(?:import|export|const|let|function|type|interface)\b|\/[*/])/m;
const DECLARATION = /^(?:const|let|function|type|interface) (\w+)/;
const IMPORT = /^import (type )?([\s\S]+?) from ("[^"]+");/;
const RENDER_ONLY = /^\{[\s\S]*?^\s*render: \(\) => (<[A-Z]\w* \/>),?$/m;

// Só existem para o Storybook.
const IGNORED = ["meta", "Story"];

const uses = (code, name) =>
  new RegExp(`(?<![\\w$.])${name}(?![\\w$])`).test(code);

/** O import só com o que o código usa, ou "" se não usa nada dele. */
const trimImport = (chunk, code) => {
  const [, type = "", clause, from] = chunk.match(IMPORT) ?? [];
  if (!clause) return "";

  const isUsed = (specifier) => uses(code, specifier.split(" ").at(-1));
  const named = (clause.match(/\{([\s\S]*)\}/)?.[1] ?? "")
    .split(",")
    .map((specifier) => specifier.trim())
    .filter((specifier) => specifier && isUsed(specifier));
  const whole = clause.replace(/,?\s*\{[\s\S]*\}/, "").trim();
  const main = whole && isUsed(whole) ? [whole] : [];
  if (!main.length && !named.length) return "";

  const build = (names) =>
    `import ${type}${[...main, ...names].join(", ")} from ${from};`;
  const line = build(named.length ? [`{ ${named.join(", ")} }`] : []);
  return line.length <= 80 ? line : build([`{\n  ${named.join(",\n  ")},\n}`]);
};

/** O lucide se apresenta sem o sufixo: volta `<Trash2 />` a `<Trash2Icon />`. */
const fixIconNames = (jsx, imports) =>
  jsx.replace(/<([A-Z]\w*)(?=[\s/>])/g, (tag, name) =>
    !uses(imports, name) && uses(imports, `${name}Icon`) ? `${tag}Icon` : tag,
  );

/**
 * `parameters.docs.source.transform` do Storybook. Uma story pode ajustar o
 * código antes com `parameters.showCode: (code, args) => string`.
 */
export const showCode = (original, { args, parameters }) => {
  const source = files[parameters.fileName?.replace(/^\.\//, "../")];
  if (!source) return original;

  const adjust = parameters.showCode ?? ((text) => text);
  const code = adjust(original, args);
  const file = adjust(source, args);
  const chunks = file.split(TOP_LEVEL).map((chunk) => chunk.trim());
  const declarations = chunks
    .map((chunk) => ({ chunk, name: chunk.match(DECLARATION)?.[1] }))
    .filter(({ name }) => name && !IGNORED.includes(name));

  const jsx = fixIconNames(
    code.match(RENDER_ONLY)?.[1] ?? code,
    chunks.filter((chunk) => IMPORT.test(chunk)).join("\n"),
  );
  let used = declarations.filter(({ name }) =>
    new RegExp(`<${name}\\b`).test(jsx),
  );
  if (!used.length) return code;

  // Junta também o que os auxiliares usam, até não faltar nada.
  for (let count = 0; count !== used.length; ) {
    count = used.length;
    const known = used.map(({ chunk }) => chunk).join("\n");
    used = declarations.filter(
      (item) => used.includes(item) || uses(known, item.name),
    );
  }

  const body = [...used.map(({ chunk }) => chunk), jsx].join("\n\n");
  const imports = chunks
    .map((chunk) => trimImport(chunk, body))
    .filter(Boolean)
    .join("\n");
  return `${imports}\n\n${body}`;
};
