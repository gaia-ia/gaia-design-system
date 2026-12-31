var C=Object.defineProperty;var n=(t,f)=>C(t,"name",{value:f,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{N as c,a,b as d}from"./index-D3b0Ty8s.js";import"./index-BTKtewIM.js";import"./clsx-DBe7CcG5.js";import"./chevron-down-B8D3wiAL.js";import"./createLucideIcon-BG9rLDXY.js";const I={title:"Components/inputs/NativeSelect",component:c,tags:["autodocs"],argTypes:{size:{options:["default","sm"],control:{type:"radio"},description:"Altura do campo: `default` (36px) ou `sm` (32px)"},disabled:{control:{type:"boolean"},description:"Desabilita o select"},"aria-invalid":{control:{type:"boolean"},description:"Marca o campo como inválido (borda vermelha)"},onChange:{action:"change",description:"Chamado quando a opção muda"}},args:{"aria-label":"Status",defaultValue:""},render:n(t=>e.jsxs(c,{...t,children:[e.jsx(a,{value:"",disabled:!0,children:"Selecione o status"}),e.jsx(a,{value:"rascunho",children:"Rascunho"}),e.jsx(a,{value:"revisao",children:"Em revisão"}),e.jsx(a,{value:"publicado",children:"Publicado"})]}),"render")},r={},o={args:{size:"sm"}},s={args:{"aria-label":"Estado",defaultValue:"SP"},render:n(t=>e.jsxs(c,{...t,children:[e.jsxs(d,{label:"Sudeste",children:[e.jsx(a,{value:"SP",children:"São Paulo"}),e.jsx(a,{value:"RJ",children:"Rio de Janeiro"}),e.jsx(a,{value:"MG",children:"Minas Gerais"})]}),e.jsxs(d,{label:"Sul",children:[e.jsx(a,{value:"PR",children:"Paraná"}),e.jsx(a,{value:"SC",children:"Santa Catarina"}),e.jsx(a,{value:"RS",children:"Rio Grande do Sul"})]})]}),"render")},i={args:{"aria-invalid":!0}},l={args:{disabled:!0}};var u,p,S;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(S=(p=r.parameters)==null?void 0:p.docs)==null?void 0:S.source}}};var v,m,N;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    size: "sm"
  }
}`,...(N=(m=o.parameters)==null?void 0:m.docs)==null?void 0:N.source}}};var h,b,g;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    "aria-label": "Estado",
    defaultValue: "SP"
  },
  render: args => <NativeSelect {...args}>
      <NativeSelectOptGroup label="Sudeste">
        <NativeSelectOption value="SP">São Paulo</NativeSelectOption>
        <NativeSelectOption value="RJ">Rio de Janeiro</NativeSelectOption>
        <NativeSelectOption value="MG">Minas Gerais</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Sul">
        <NativeSelectOption value="PR">Paraná</NativeSelectOption>
        <NativeSelectOption value="SC">Santa Catarina</NativeSelectOption>
        <NativeSelectOption value="RS">Rio Grande do Sul</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
}`,...(g=(b=s.parameters)==null?void 0:b.docs)==null?void 0:g.source}}};var x,O,j;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    "aria-invalid": true
  }
}`,...(j=(O=i.parameters)==null?void 0:O.docs)==null?void 0:j.source}}};var G,R,P;l.parameters={...l.parameters,docs:{...(G=l.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...(P=(R=l.parameters)==null?void 0:R.docs)==null?void 0:P.source}}};const W=["Default","Small","WithGroups","Invalid","Disabled"];export{r as Default,l as Disabled,i as Invalid,o as Small,s as WithGroups,W as __namedExportsOrder,I as default};
