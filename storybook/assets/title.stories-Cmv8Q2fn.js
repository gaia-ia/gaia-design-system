var y=Object.defineProperty;var r=(h,g)=>y(h,"name",{value:g,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{T as o}from"./index-DoFQUBum.js";import{B as s}from"./index-DMcmHG7z.js";import"./index-BTKtewIM.js";import"./clsx-DBe7CcG5.js";const B={title:"Components/typography/Title",tags:["autodocs"],component:o,argTypes:{variant:{options:["display","headline","title","subheading-bold","subheading","subtitle","subtitle-small"],control:{type:"radio"},defaultValue:"title",description:"Estilo do título (usa --font-heading e a escala --text-*)"},tone:{options:["strong","default","soft","muted","subtle"],control:{type:"radio"},description:"Tom do texto, do mais forte ao mais fraco. O padrão é `strong`. `subtle` é só para detalhe decorativo."},as:{options:["span","h1","h2","h3","h4","h5","h6","p","label"],control:{type:"radio"},defaultValue:"span",description:"Tag HTML renderizada"},children:{defaultValue:"Some text here",control:{type:"text"},description:"Conteúdo do título"}}},a={args:{children:"Some text here",variant:"title",as:"span"}},t={name:"Com hierarquia",render:r(()=>e.jsxs("div",{style:{display:"grid",gap:4},children:[e.jsx(o,{as:"h2",children:"Relatório mensal"}),e.jsx(o,{as:"h3",variant:"subheading",tone:"soft",children:"Últimos 30 dias"}),e.jsx(s,{as:"p",children:"O total subiu 12% em relação ao mês anterior."}),e.jsx(s,{as:"p",variant:"caption",tone:"muted",children:"Atualizado há 2 horas"})]}),"render")};var i,n,d;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    children: "Some text here",
    variant: "title",
    as: "span"
  }
}`,...(d=(n=a.parameters)==null?void 0:n.docs)==null?void 0:d.source}}};var l,p,m,u,c;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: "Com hierarquia",
  render: () => <div style={{
    display: "grid",
    gap: 4
  }}>
      <Title as="h2">Relatório mensal</Title>
      <Title as="h3" variant="subheading" tone="soft">
        Últimos 30 dias
      </Title>
      <Body as="p">O total subiu 12% em relação ao mês anterior.</Body>
      <Body as="p" variant="caption" tone="muted">
        Atualizado há 2 horas
      </Body>
    </div>
}`,...(m=(p=t.parameters)==null?void 0:p.docs)==null?void 0:m.source},description:{story:"Título forte, subtítulo e texto de apoio mais leves.",...(c=(u=t.parameters)==null?void 0:u.docs)==null?void 0:c.description}}};const C=["Default","ComHierarquia"];export{t as ComHierarquia,a as Default,C as __namedExportsOrder,B as default};
