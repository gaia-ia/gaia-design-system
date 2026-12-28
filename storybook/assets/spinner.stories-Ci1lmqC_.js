var z=Object.defineProperty;var r=(o,d)=>z(o,"name",{value:d,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{c as _}from"./clsx-DBe7CcG5.js";import{L as T}from"./loader-circle-BhAixkuq.js";import{B as l}from"./index-DuU9YlST.js";import{B as p}from"./index-Ccbg4xlF.js";import"./index-BTKtewIM.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-Is_GtufT.js";const L="_spinner_1mfuv_1",N={spinner:L};function n({className:o,...d}){return e.jsx(T,{"data-slot":"spinner",role:"status","aria-label":"Carregando",className:_(N.spinner,o),...d})}r(n,"Spinner");n.__docgenInfo={description:`Loading indicator: a spinning \`Loader2\` icon with \`role="status"\`.
Takes the current text color; default 16px; resize with \`style\` or \`className\` (the \`size\` prop is overridden by CSS).

@component
@param {SpinnerProps} props - Lucide icon props (SVG attributes, \`strokeWidth\`).
@param {string} [props["aria-label"]="Carregando"] - Accessible name announced by screen readers.
@param {string} [props.className] - Additional CSS class names.
@returns {JSX.Element} The spinner icon.

@example
<Spinner />

@example
<Button disabled>
  <Spinner data-icon="inline-start" />
  Salvando
</Button>`,methods:[],displayName:"Spinner"};const R={title:"Components/general/Spinner",component:n,tags:["autodocs"],argTypes:{"aria-label":{control:"text",description:"Nome acessível anunciado por leitores de tela"},strokeWidth:{control:{type:"number",min:1,max:4,step:.5},description:"Espessura do traço do ícone"}}},t={args:{"aria-label":"Carregando"}},a={render:r(()=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16},children:[e.jsx(n,{style:{width:12,height:12}}),e.jsx(n,{}),e.jsx(n,{style:{width:24,height:24}}),e.jsx(n,{style:{width:32,height:32,color:"var(--primary)"}}),e.jsx(n,{style:{width:32,height:32,color:"var(--muted-foreground)"}})]}),"render")},s={render:r(()=>e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[e.jsxs(l,{disabled:!0,size:"sm",children:[e.jsx(n,{"data-icon":"inline-start"}),"Carregando…"]}),e.jsxs(l,{variant:"outline",disabled:!0,size:"sm",children:[e.jsx(n,{"data-icon":"inline-start"}),"Enviando"]}),e.jsxs(l,{variant:"secondary",disabled:!0,size:"sm",children:["Processando",e.jsx(n,{"data-icon":"inline-end"})]})]}),"render")},i={render:r(()=>e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsxs(p,{children:[e.jsx(n,{}),"Sincronizando"]}),e.jsxs(p,{variant:"secondary",children:[e.jsx(n,{}),"Atualizando"]})]}),"render")};var c,m,u;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    "aria-label": "Carregando"
  }
}`,...(u=(m=t.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var g,h,x,y,S;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
}`,...(x=(h=a.parameters)==null?void 0:h.docs)==null?void 0:x.source},description:{story:"Tamanho via `style` (ou classe); a cor segue o texto (`currentColor`).",...(S=(y=a.parameters)==null?void 0:y.docs)==null?void 0:S.description}}};var v,f,j,B,b;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(j=(f=s.parameters)==null?void 0:f.docs)==null?void 0:j.source},description:{story:"Em botões desabilitados durante o carregamento.",...(b=(B=s.parameters)==null?void 0:B.docs)==null?void 0:b.description}}};var C,E,w;i.parameters={...i.parameters,docs:{...(C=i.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
}`,...(w=(E=i.parameters)==null?void 0:E.docs)==null?void 0:w.source}}};const V=["Default","TamanhosECores","EmBotao","EmBadge"];export{t as Default,i as EmBadge,s as EmBotao,a as TamanhosECores,V as __namedExportsOrder,R as default};
