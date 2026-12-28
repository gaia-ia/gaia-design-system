var c=Object.defineProperty;var o=(s,e)=>c(s,"name",{value:e,configurable:!0});import{j as n}from"./jsx-runtime-CI4hjjks.js";import{useMDXComponents as d}from"./index-BCajCdPs.js";import{M as i}from"./index-DwoSpWYZ.js";import"./index-BTKtewIM.js";import"./iframe-CjUg2Gi0.js";import"./index-CX8MsQtg.js";import"./index-COz_CE_n.js";import"./index-B7qynYb3.js";function r(s){const e={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...d(),...s.components};return n.jsxs(n.Fragment,{children:[n.jsx(i,{title:"Introdução"}),`
`,n.jsx(e.h1,{id:"gaia-design-system",children:"GAIA Design System"}),`
`,n.jsxs(e.p,{children:[`Componentes e tokens dos produtos da GAIA, no padrão do
`,n.jsx(e.a,{href:"https://ui.shadcn.com",rel:"nofollow",children:"shadcn/ui"}),`: mesmos nomes de componentes, partes e
variantes, com CSS Modules no lugar do Tailwind.`]}),`
`,n.jsx(e.h2,{id:"pacotes",children:"Pacotes"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:n.jsx(e.code,{children:"@gaia-dev/theme"})}),": tokens (cores, raio, sombra, fonte, movimento), em claro e escuro, como variáveis CSS."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:n.jsx(e.code,{children:"@gaia-dev/ui"})}),": componentes React que só leem esses tokens."]}),`
`]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-bash",children:`yarn add @gaia-dev/theme @gaia-dev/ui
`})}),`
`,n.jsx(e.p,{children:"Importe o tema uma vez, na entrada do app, antes de qualquer componente:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`import "@gaia-dev/theme/index.css";
`})}),`
`,n.jsx(e.h2,{id:"mudar-o-visual",children:"Mudar o visual"}),`
`,n.jsxs(e.p,{children:["Todo o visual mora em ",n.jsx(e.code,{children:"packages/theme/index.css"}),`. Nenhum componente tem cor,
raio, sombra ou fonte fixa; para mudar o design, troque os valores lá:`]}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Cores"}),": ",n.jsx(e.code,{children:"--primary"}),", ",n.jsx(e.code,{children:"--background"}),", ",n.jsx(e.code,{children:"--card"}),", ",n.jsx(e.code,{children:"--border"}),"… Cada token usa ",n.jsx(e.code,{children:"light-dark(claro, escuro)"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Raio"}),": mude só ",n.jsx(e.code,{children:"--radius"}),"; ",n.jsx(e.code,{children:"--radius-sm"}),", ",n.jsx(e.code,{children:"-md"}),", ",n.jsx(e.code,{children:"-lg"}),", ",n.jsx(e.code,{children:"-xl"})," derivam dele."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Fonte"}),": ",n.jsx(e.code,{children:"--font-sans"}),", ",n.jsx(e.code,{children:"--font-heading"}),", ",n.jsx(e.code,{children:"--font-mono"})," e a escala ",n.jsx(e.code,{children:"--text-*"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Sombra e movimento"}),": ",n.jsx(e.code,{children:"--shadow-*"}),", ",n.jsx(e.code,{children:"--duration-*"}),", ",n.jsx(e.code,{children:"--ease-*"}),"."]}),`
`]}),`
`,n.jsxs(e.p,{children:[`As cores de partida são a paleta "bronze". Veja tudo
em `,n.jsx(e.strong,{children:"Tokens → Cores"})," e ",n.jsx(e.strong,{children:"Tokens → Fundamentos"}),"."]}),`
`,n.jsx(e.h2,{id:"tokens-principais",children:"Tokens principais"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"--background"})," / ",n.jsx(e.code,{children:"--foreground"}),": página e texto."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"--foreground-strong"}),", ",n.jsx(e.code,{children:"--foreground"}),", ",n.jsx(e.code,{children:"--foreground-soft"}),", ",n.jsx(e.code,{children:"--muted-foreground"}),", ",n.jsx(e.code,{children:"--foreground-subtle"}),": hierarquia de texto, do título ao ícone decorativo. No ",n.jsx(e.code,{children:"Body"})," e no ",n.jsx(e.code,{children:"Title"}),", use a prop ",n.jsx(e.code,{children:"tone"}),"."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"--card"}),", ",n.jsx(e.code,{children:"--popover"}),", ",n.jsx(e.code,{children:"--muted"}),": superfícies."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"--primary"})," / ",n.jsx(e.code,{children:"--primary-foreground"}),": ação principal (bronze)."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"--secondary"}),", ",n.jsx(e.code,{children:"--accent"}),": botão secundário e hover de listas."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"--border"}),", ",n.jsx(e.code,{children:"--input"}),", ",n.jsx(e.code,{children:"--ring"}),": divisórias, campos e foco."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"--destructive"}),", ",n.jsx(e.code,{children:"--success"}),", ",n.jsx(e.code,{children:"--warning"}),", ",n.jsx(e.code,{children:"--info"})," (com ",n.jsx(e.code,{children:"-soft"})," para fundos suaves)."]}),`
`]}),`
`,n.jsx(e.h2,{id:"como-ver-os-componentes",children:"Como ver os componentes"}),`
`,n.jsxs(e.p,{children:["Use o seletor ",n.jsx(e.strong,{children:"Tema"})," na barra superior:"]}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Claro"})," e ",n.jsx(e.strong,{children:"Escuro"})," trocam o Storybook inteiro."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Lado a lado"})," mostra a mesma história nos dois temas."]}),`
`]}),`
`,n.jsx(e.h2,{id:"vindo-da-v5",children:"Vindo da v5"}),`
`,n.jsxs(e.p,{children:["Os tokens ",n.jsx(e.code,{children:"--color-*"}),` saíram. A tabela de equivalência está em
`,n.jsx(e.code,{children:"packages/theme/MIGRATION.md"}),`. Para migrar aos poucos, importe também
`,n.jsx(e.code,{children:"@gaia-dev/theme/legacy.css"}),", que recria os nomes antigos."]})]})}o(r,"_createMdxContent");function g(s={}){const{wrapper:e}={...d(),...s.components};return e?n.jsx(e,{...s,children:n.jsx(r,{...s})}):r(s)}o(g,"MDXContent");export{g as default};
