var C=Object.defineProperty;var s=(w,z)=>C(w,"name",{value:z,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{S as n,B as i}from"./index-0JKWWUE9.js";import{B as d}from"./index-DQGgRdfZ.js";import"./index-BTKtewIM.js";import"./clsx-DBe7CcG5.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-BKa2ZyKm.js";const N={title:"Components/general/Spinner",component:n,tags:["autodocs"],argTypes:{"aria-label":{control:"text",description:"Nome acessível anunciado por leitores de tela"},strokeWidth:{control:{type:"number",min:1,max:4,step:.5},description:"Espessura do traço do ícone"}}},t={args:{"aria-label":"Carregando"}},r={render:s(()=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16},children:[e.jsx(n,{style:{width:12,height:12}}),e.jsx(n,{}),e.jsx(n,{style:{width:24,height:24}}),e.jsx(n,{style:{width:32,height:32,color:"var(--primary)"}}),e.jsx(n,{style:{width:32,height:32,color:"var(--muted-foreground)"}})]}),"render")},a={render:s(()=>e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[e.jsxs(i,{disabled:!0,size:"sm",children:[e.jsx(n,{"data-icon":"inline-start"}),"Carregando…"]}),e.jsxs(i,{variant:"outline",disabled:!0,size:"sm",children:[e.jsx(n,{"data-icon":"inline-start"}),"Enviando"]}),e.jsxs(i,{variant:"secondary",disabled:!0,size:"sm",children:["Processando",e.jsx(n,{"data-icon":"inline-end"})]})]}),"render")},o={render:s(()=>e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsxs(d,{children:[e.jsx(n,{}),"Sincronizando"]}),e.jsxs(d,{variant:"secondary",children:[e.jsx(n,{}),"Atualizando"]})]}),"render")};var l,c,p;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    "aria-label": "Carregando"
  }
}`,...(p=(c=t.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var m,u,g,h,x;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    alignItems: "center",
    gap: 16
  }}>
      <Spinner style={{
      width: 12,
      height: 12
    }} />
      <Spinner />
      <Spinner style={{
      width: 24,
      height: 24
    }} />
      <Spinner style={{
      width: 32,
      height: 32,
      color: "var(--primary)"
    }} />
      <Spinner style={{
      width: 32,
      height: 32,
      color: "var(--muted-foreground)"
    }} />
    </div>
}`,...(g=(u=r.parameters)==null?void 0:u.docs)==null?void 0:g.source},description:{story:"Tamanho via `style` (ou classe); a cor segue o texto (`currentColor`).",...(x=(h=r.parameters)==null?void 0:h.docs)==null?void 0:x.description}}};var y,v,j,S,B;a.parameters={...a.parameters,docs:{...(y=a.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 8,
    flexWrap: "wrap"
  }}>
      <Button disabled size="sm">
        <Spinner data-icon="inline-start" />
        Carregando…
      </Button>
      <Button variant="outline" disabled size="sm">
        <Spinner data-icon="inline-start" />
        Enviando
      </Button>
      <Button variant="secondary" disabled size="sm">
        Processando
        <Spinner data-icon="inline-end" />
      </Button>
    </div>
}`,...(j=(v=a.parameters)==null?void 0:v.docs)==null?void 0:j.source},description:{story:"Em botões desabilitados durante o carregamento.",...(B=(S=a.parameters)==null?void 0:S.docs)==null?void 0:B.description}}};var f,b,E;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 8
  }}>
      <Badge>
        <Spinner />
        Sincronizando
      </Badge>
      <Badge variant="secondary">
        <Spinner />
        Atualizando
      </Badge>
    </div>
}`,...(E=(b=o.parameters)==null?void 0:b.docs)==null?void 0:E.source}}};const O=["Default","TamanhosECores","EmBotao","EmBadge"];export{t as Default,o as EmBadge,a as EmBotao,r as TamanhosECores,O as __namedExportsOrder,N as default};
