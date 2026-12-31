var S=Object.defineProperty;var s=(o,t)=>S(o,"name",{value:t,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{S as i}from"./index-Nn3i0654.js";import"./index-BTKtewIM.js";import"./clsx-DBe7CcG5.js";import"./index-Bavf9wUj.js";import"./index-DnXgWLmA.js";import"./index-CX8MsQtg.js";import"./index-BKa2ZyKm.js";const E={title:"Components/general/Separator",component:i,tags:["autodocs"],argTypes:{orientation:{options:["horizontal","vertical"],control:{type:"radio"},description:"Direção da linha"},decorative:{control:"boolean",description:"Se verdadeiro, é só visual (role none); se falso, é anunciado como separador"}}},a={args:{orientation:"horizontal",decorative:!0},decorators:[(o,{args:t})=>e.jsxs("div",{style:{display:"flex",flexDirection:t.orientation==="vertical"?"row":"column",gap:16,width:240,height:t.orientation==="vertical"?40:void 0},children:[e.jsx("span",{children:"Antes"}),e.jsx(o,{}),e.jsx("span",{children:"Depois"})]})]},r={render:s(()=>e.jsxs("div",{style:{fontSize:"var(--text-sm)"},children:[e.jsxs("div",{style:{display:"grid",gap:4},children:[e.jsx("strong",{children:"Radix Primitives"}),e.jsx("p",{style:{color:"var(--muted-foreground)"},children:"Uma biblioteca de componentes de UI de código aberto."})]}),e.jsx(i,{style:{marginBlock:16}}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16,height:20},children:[e.jsx("span",{children:"Blog"}),e.jsx(i,{orientation:"vertical"}),e.jsx("span",{children:"Docs"}),e.jsx(i,{orientation:"vertical"}),e.jsx("span",{children:"Código"})]})]}),"render")},n={args:{decorative:!1},decorators:[o=>e.jsx("div",{style:{width:240},children:e.jsx(o,{})})]};var d,c,l;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    orientation: "horizontal",
    decorative: true
  },
  decorators: [(Story, {
    args
  }) => <div style={{
    display: "flex",
    flexDirection: args.orientation === "vertical" ? "row" : "column",
    gap: 16,
    width: 240,
    height: args.orientation === "vertical" ? 40 : undefined
  }}>
        <span>Antes</span>
        <Story />
        <span>Depois</span>
      </div>]
}`,...(l=(c=a.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var p,m,v,g,x;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => <div style={{
    fontSize: "var(--text-sm)"
  }}>
      <div style={{
      display: "grid",
      gap: 4
    }}>
        <strong>Radix Primitives</strong>
        <p style={{
        color: "var(--muted-foreground)"
      }}>
          Uma biblioteca de componentes de UI de código aberto.
        </p>
      </div>
      <Separator style={{
      marginBlock: 16
    }} />
      <div style={{
      display: "flex",
      alignItems: "center",
      gap: 16,
      height: 20
    }}>
        <span>Blog</span>
        <Separator orientation="vertical" />
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Código</span>
      </div>
    </div>
}`,...(v=(m=r.parameters)==null?void 0:m.docs)==null?void 0:v.source},description:{story:"Exemplo do shadcn: horizontal separando blocos e vertical entre links.",...(x=(g=r.parameters)==null?void 0:g.docs)==null?void 0:x.description}}};var h,y,u,f,j;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    decorative: false
  },
  decorators: [Story => <div style={{
    width: 240
  }}>
        <Story />
      </div>]
}`,...(u=(y=n.parameters)==null?void 0:y.docs)==null?void 0:u.source},description:{story:"Semântico (decorative=false): leitores de tela anunciam o separador.",...(j=(f=n.parameters)==null?void 0:f.docs)==null?void 0:j.description}}};const R=["Default","Composicao","Semantico"];export{r as Composicao,a as Default,n as Semantico,R as __namedExportsOrder,E as default};
