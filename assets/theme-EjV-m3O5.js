const a=`/*
 * @gaia-dev/theme — tokens do design system, no padrão do shadcn/ui.
 *
 * Como mexer no visual: troque os valores aqui. Os componentes do
 * @gaia-dev/ui só leem estes tokens; nenhum tem cor, raio, sombra ou fonte
 * fixa no CSS. Cada token de cor usa \`light-dark(claro, escuro)\`, então os
 * dois modos ficam lado a lado.
 *
 * Pares: todo token de fundo tem um \`-foreground\` para o texto em cima dele
 * (ex.: \`--primary\` + \`--primary-foreground\`).
 *
 * Texto: a hierarquia fica em \`--foreground-strong\`, \`--foreground\`,
 * \`--foreground-soft\`, \`--muted-foreground\` e \`--foreground-subtle\`, do mais
 * forte ao mais fraco.
 *
 * Paleta de partida: "bronze" (tinta #1C2230, fundo
 * #F6F7F9, bronze #9C4A22). No escuro, os neutros são grafite
 * (fundo #131211), sem azul. É ponto de partida para o time de design.
 */
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=JetBrains+Mono:wght@400..600&display=swap");

:root {
  color-scheme: light dark;

  /* ---------------------------------------------------------------- */
  /* Cores base                                                       */
  /* ---------------------------------------------------------------- */

  /* Fundo da página. */
  --background: light-dark(#f6f7f9, #131211);

  /* Texto, do mais forte ao mais fraco. Contraste sobre \`--background\` no
     claro / escuro. Os quatro primeiros servem para qualquer texto (≥4,5:1
     também sobre card e muted). */
  /* Títulos, item ativo, número em destaque. 14,8:1 / 17,8:1. */
  --foreground-strong: light-dark(#1c2230, #faf9f7);
  /* Texto corrido, valor de campo, botão. 10:1 / 12,9:1. */
  --foreground: light-dark(#363e50, #d9d6d1);
  /* Descrição e subtítulo, logo abaixo de um título. 7,3:1 / 9,6:1. */
  --foreground-soft: light-dark(#4a5264, #bdb9b3);
  /* Legenda, dica, placeholder, cabeçalho de tabela. 5,5:1 / 7,2:1. */
  --muted-foreground: light-dark(#5c6475, #a5a09a);
  /* Só ícone decorativo e separador (≥3:1). Não use em texto para ler. */
  --foreground-subtle: light-dark(#788192, #857f78);

  /* Superfícies elevadas: card, painel. */
  --card: light-dark(#fdfdfc, #1c1b19);
  --card-foreground: var(--foreground);

  /* Camadas flutuantes: popover, menu, select, dialog. */
  --popover: light-dark(#fdfdfc, #211f1d);
  --popover-foreground: var(--foreground);

  /* Ação principal (bronze). 6:1 com o texto no claro, 8,3:1 no escuro. */
  --primary: light-dark(#9c4a22, #e8a57c);
  --primary-hover: light-dark(#833d1b, #f0b994);
  --primary-foreground: light-dark(#fdfdfc, #1c1a18);
  /* Versão suave: item selecionado, badge, destaque leve. */
  --primary-soft: light-dark(#f6e7de, #3a2419);
  --primary-soft-foreground: light-dark(#7a3818, #f0b994);

  /* Ação secundária e controles neutros (botão secundário, tabs, chips). */
  --secondary: light-dark(#e9ecf1, #2b2926);
  --secondary-hover: light-dark(#dde2ea, #383531);
  --secondary-foreground: var(--foreground);

  /* Fundos discretos. O texto de apoio é \`--muted-foreground\`, lá em cima. */
  --muted: light-dark(#e9ecf1, #2b2926);

  /* Hover e item em foco de listas, menus e linhas de tabela. O texto sobe
     um degrau, para o item se destacar dos outros. */
  --accent: light-dark(#e9ecf1, #2f2c29);
  --accent-foreground: var(--foreground-strong);

  /* Bordas. \`--border\` é decorativa; \`--input\` contorna campos e precisa
     de 3:1 sobre card e background (WCAG 1.4.11). */
  --border: light-dark(#d8dce4, #33302c);
  --input: light-dark(#858e9e, #7a746d);
  --input-hover: light-dark(#5c6475, #958f87);

  /* Anel de foco. */
  --ring: light-dark(#9c4a22, #e8a57c);

  /* Fundo de overlay de dialog, sheet e drawer. */
  --overlay: light-dark(rgb(28 34 48 / 0.5), rgb(0 0 0 / 0.6));

  /* ---------------------------------------------------------------- */
  /* Status                                                           */
  /* Forte (texto, ícone, preenchimento) + suave (fundo de alerta).   */
  /* ---------------------------------------------------------------- */

  --destructive: light-dark(#96183c, #f08da5);
  --destructive-hover: light-dark(#7d1432, #f5a8ba);
  --destructive-foreground: light-dark(#fdfdfc, #1c1a18);
  --destructive-soft: light-dark(#fbdce4, #3d1a26);
  --destructive-soft-foreground: light-dark(#96183c, #f5a8ba);

  --success: light-dark(#176b45, #6fd4a1);
  --success-foreground: light-dark(#fdfdfc, #1c1a18);
  --success-soft: light-dark(#d9f2e4, #15352a);
  --success-soft-foreground: light-dark(#176b45, #8fe0b6);

  --warning: light-dark(#5f4b00, #f2cf5b);
  --warning-foreground: light-dark(#fdfdfc, #1c1a18);
  --warning-soft: light-dark(#fff0b3, #3a3214);
  --warning-soft-foreground: light-dark(#5f4b00, #f5d97c);

  --info: light-dark(#1e4fb8, #8db0ff);
  --info-foreground: light-dark(#fdfdfc, #1c1a18);
  --info-soft: light-dark(#dce7ff, #1b2a4d);
  --info-soft-foreground: light-dark(#1e4fb8, #a9c3ff);

  /* ---------------------------------------------------------------- */
  /* Gráficos                                                         */
  /* ---------------------------------------------------------------- */

  --chart-1: light-dark(#9c4a22, #e8a57c);
  --chart-2: light-dark(#1e4fb8, #8db0ff);
  --chart-3: light-dark(#176b45, #6fd4a1);
  --chart-4: light-dark(#b8860b, #f2cf5b);
  --chart-5: light-dark(#5c6475, #a5a09a);

  /* ---------------------------------------------------------------- */
  /* Sidebar                                                          */
  /* ---------------------------------------------------------------- */

  --sidebar: light-dark(#f0f2f5, #0c0b0b);
  --sidebar-foreground: var(--foreground);
  --sidebar-primary: light-dark(#9c4a22, #e8a57c);
  --sidebar-primary-foreground: light-dark(#fdfdfc, #1c1a18);
  --sidebar-accent: light-dark(#dde2ea, #232120);
  --sidebar-accent-foreground: var(--foreground-strong);
  --sidebar-border: light-dark(#d8dce4, #2b2926);
  --sidebar-ring: light-dark(#9c4a22, #e8a57c);

  /* ---------------------------------------------------------------- */
  /* Tipografia                                                       */
  /* ---------------------------------------------------------------- */

  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-heading: var(--font-sans);
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.875rem;
  --text-4xl: 2.25rem;
  --text-5xl: 3rem;

  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  --leading-tight: 1.25;
  --leading-normal: 1.5;
  --tracking-tight: -0.02em;

  /* ---------------------------------------------------------------- */
  /* Forma                                                            */
  /* Mude só \`--radius\`; os outros derivam dele.                      */
  /* ---------------------------------------------------------------- */

  --radius: 0.5rem;
  --radius-xs: calc(var(--radius) - 6px);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --radius-2xl: calc(var(--radius) + 8px);
  --radius-full: 9999px;

  /* ---------------------------------------------------------------- */
  /* Elevação                                                         */
  /* ---------------------------------------------------------------- */

  --shadow-xs: 0 1px 2px rgb(28 34 48 / 0.05);
  --shadow-sm: 0 1px 3px rgb(28 34 48 / 0.1), 0 1px 2px rgb(28 34 48 / 0.06);
  --shadow-md: 0 4px 6px -1px rgb(28 34 48 / 0.1),
    0 2px 4px -2px rgb(28 34 48 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(28 34 48 / 0.1),
    0 4px 6px -4px rgb(28 34 48 / 0.1);
  --shadow-xl: 0 20px 25px -5px rgb(28 34 48 / 0.1),
    0 8px 10px -6px rgb(28 34 48 / 0.1);

  /* ---------------------------------------------------------------- */
  /* Foco e movimento                                                 */
  /* ---------------------------------------------------------------- */

  --ring-width: 2px;
  --ring-offset: 2px;

  --duration-fast: 120ms;
  --duration-normal: 160ms;
  --duration-slow: 240ms;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
}

/* Força um modo num trecho da página (ou no <html>). */
.light {
  color-scheme: light;
}

.dark {
  color-scheme: dark;
}

/* ------------------------------------------------------------------ */
/* Base                                                               */
/* ------------------------------------------------------------------ */

*,
*::before,
*::after {
  box-sizing: border-box;
  border-color: var(--border);
}

body,
h1,
h2,
h3,
h4,
h5,
h6,
p,
figure,
blockquote,
ul,
ol,
li {
  margin: 0;
  padding: 0;
}

ul,
ol {
  list-style: none;
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans);
  line-height: var(--leading-normal);
  -webkit-font-smoothing: antialiased;
}

button,
input,
select,
textarea {
  font: inherit;
  color: inherit;
}

img,
video {
  display: block;
  max-width: 100%;
}
`,c=a.indexOf(":root {"),t=a.slice(c,a.indexOf(`
}`,c)),h=/\/\* -{10,} \*\/\s*\/\* ([^\n]+?) \*\/[\s\S]*?\/\* -{10,} \*\//g,l=/(?:\/\*((?:(?!\*\/)[\s\S])*)\*\/\s*)?(--[\w-]+):\s*([^;]+);/g,b=/light-dark\(|^#|^rgb/,p=(n="")=>{var r;return n.includes("----")?"":(((r=n.replace(/\s+/g," ").trim().match(/^.+?[.:](?=\s|$)/))==null?void 0:r[0])??"").replace(/:$/,".").replace(/`/g,"")},x=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\W+/g,"-"),g=(n,r)=>{var o;const e=(o=n.match(/^var\((--[\w-]+)\)$/))==null?void 0:o[1];return e?g(r.get(e)??"",r):b.test(n)},f=[...t.matchAll(h)],k=new Map([...t.matchAll(l)].map(([,,n,r])=>[n,r])),v=f.map((n,r)=>{var d;const e=n[1].trim(),o=n.index+n[0].length,u=t.slice(o,(d=f[r+1])==null?void 0:d.index);return{title:e,id:x(e),tokens:[...u.matchAll(l)].map(([,m,s,i])=>({name:s,value:i.replace(/\s+/g," "),description:p(m),isColor:!s.startsWith("--shadow")&&g(i,k)}))}}),w=new Map(v.flatMap(({tokens:n})=>n).map(n=>[n.name,n])),y=n=>{const r=new Set(n.match(new RegExp("(?<=var\\()--[\\w-]+","g")));return[...w.values()].filter(e=>r.has(e.name))},C=n=>{var o;const r=(o=n.match(/^light-dark\((.*)\)$/))==null?void 0:o[1];if(!r)return[n,n];const e=r.search(/,(?![^(]*\))/);return[r.slice(0,e).trim(),r.slice(e+1).trim()]};export{v as a,C as s,y as t};
