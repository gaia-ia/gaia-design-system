var h=Object.defineProperty;var d=(u,y)=>h(u,"name",{value:y,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{B as o}from"./index-DMcmHG7z.js";import"./index-BTKtewIM.js";import"./clsx-DBe7CcG5.js";const v={title:"Components/typography/Body",tags:["autodocs"],component:o,argTypes:{variant:{options:["body","body_medium","body_bold","small_body","small_body_medium","small_body_bold","caption","caption_bold","label","button","link"],control:{type:"radio"},defaultValue:"body",description:"Estilo do texto (tamanho e peso da escala --text-*)"},tone:{options:["strong","default","soft","muted","subtle"],control:{type:"radio"},description:"Tom do texto, do mais forte ao mais fraco. Sem ele, vale a cor da variante. `subtle` é só para detalhe decorativo."},as:{options:["span","h1","h2","h3","h4","h5","h6","p","label"],control:{type:"radio"},defaultValue:"span",description:"Tag HTML renderizada"},children:{defaultValue:"Some text here",control:{type:"text"},description:"Conteúdo do texto"}}},a={args:{children:"Some text here",variant:"body",as:"span"}},t={render:d(()=>e.jsxs("div",{style:{display:"grid",gap:8},children:[e.jsx(o,{tone:"strong",children:"strong: destaque dentro do texto"}),e.jsx(o,{tone:"default",children:"default: texto corrido"}),e.jsx(o,{tone:"soft",children:"soft: descrição abaixo de um título"}),e.jsx(o,{tone:"muted",children:"muted: legenda, dica"}),e.jsx(o,{tone:"subtle","aria-hidden":!0,children:"subtle: só detalhe decorativo"})]}),"render")};var r,s,n;a.parameters={...a.parameters,docs:{...(r=a.parameters)==null?void 0:r.docs,source:{originalSource:`{
  args: {
    children: "Some text here",
    variant: "body",
    as: "span"
  }
}`,...(n=(s=a.parameters)==null?void 0:s.docs)==null?void 0:n.source}}};var i,l,c,m,p;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "grid",
    gap: 8
  }}>
      <Body tone="strong">strong: destaque dentro do texto</Body>
      <Body tone="default">default: texto corrido</Body>
      <Body tone="soft">soft: descrição abaixo de um título</Body>
      <Body tone="muted">muted: legenda, dica</Body>
      <Body tone="subtle" aria-hidden>
        subtle: só detalhe decorativo
      </Body>
    </div>
}`,...(c=(l=t.parameters)==null?void 0:l.docs)==null?void 0:c.source},description:{story:"A mesma família de texto em cada tom.",...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.description}}};const _=["Default","Tons"];export{a as Default,t as Tons,_ as __namedExportsOrder,v as default};
