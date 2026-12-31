var x=Object.defineProperty;var l=(n,i)=>x(n,"name",{value:i,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{B as d}from"./index-DMcmHG7z.js";import{r as T}from"./index-BTKtewIM.js";import{c as S}from"./clsx-DBe7CcG5.js";const D="_text_125hv_1",j="_display_125hv_10",C="_headline_125hv_14",q="_title_125hv_18",B="_subheading_125hv_22",E="_subtitle_125hv_27",M="_toneStrong_125hv_59",V="_toneDefault_125hv_63",O="_toneSoft_125hv_67",z="_toneMuted_125hv_71",A="_toneSubtle_125hv_75",t={text:D,display:j,headline:C,title:q,"subheading-bold":"_subheading-bold_125hv_22",subheading:B,subtitle:E,"subtitle-small":"_subtitle-small_125hv_31",toneStrong:M,toneDefault:V,toneSoft:O,toneMuted:z,toneSubtle:A},H={strong:t.toneStrong,default:t.toneDefault,soft:t.toneSoft,muted:t.toneMuted,subtle:t.toneSubtle},o=l(({children:n,className:i,as:b="span",variant:v="title",tone:r,...y})=>T.createElement(b,{className:S(t.text,t[v],r&&H[r],i),...y},n),"Title");o.displayName="Title";o.__docgenInfo={description:`Typography component for rendering styled titles or headings.

Allows control over both semantic tag (\`as\`) and visual style (\`variant\`).
Designed for section headers, page titles, or smaller contextual headings.

@component
@example
<Title as="h2" variant="subtitle">Profile</Title>

@example
<Title as="h1" variant="title">Dashboard</Title>

@example
<Title as="h3" variant="subtitle" tone="soft">Last 30 days</Title>`,methods:[],displayName:"Title",props:{as:{defaultValue:{value:'"span"',computed:!1},required:!1},variant:{defaultValue:{value:'"title"',computed:!1},required:!1}}};const P={title:"Components/typography/Title",tags:["autodocs"],component:o,argTypes:{variant:{options:["display","headline","title","subheading-bold","subheading","subtitle","subtitle-small"],control:{type:"radio"},defaultValue:"title",description:"Estilo do título (usa --font-heading e a escala --text-*)"},tone:{options:["strong","default","soft","muted","subtle"],control:{type:"radio"},description:"Tom do texto, do mais forte ao mais fraco. O padrão é `strong`. `subtle` é só para detalhe decorativo."},as:{options:["span","h1","h2","h3","h4","h5","h6","p","label"],control:{type:"radio"},defaultValue:"span",description:"Tag HTML renderizada"},children:{defaultValue:"Some text here",control:{type:"text"},description:"Conteúdo do título"}}},s={args:{children:"Some text here",variant:"title",as:"span"}},a={name:"Com hierarquia",render:l(()=>e.jsxs("div",{style:{display:"grid",gap:4},children:[e.jsx(o,{as:"h2",children:"Relatório mensal"}),e.jsx(o,{as:"h3",variant:"subheading",tone:"soft",children:"Últimos 30 dias"}),e.jsx(d,{as:"p",children:"O total subiu 12% em relação ao mês anterior."}),e.jsx(d,{as:"p",variant:"caption",tone:"muted",children:"Atualizado há 2 horas"})]}),"render")};var u,p,c;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    children: "Some text here",
    variant: "title",
    as: "span"
  }
}`,...(c=(p=s.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};var h,m,_,f,g;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:`{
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
}`,...(_=(m=a.parameters)==null?void 0:m.docs)==null?void 0:_.source},description:{story:"Título forte, subtítulo e texto de apoio mais leves.",...(g=(f=a.parameters)==null?void 0:f.docs)==null?void 0:g.description}}};const k=["Default","ComHierarquia"];export{a as ComHierarquia,s as Default,k as __namedExportsOrder,P as default};
