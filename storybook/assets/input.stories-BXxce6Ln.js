import{I as h}from"./index-ssOxDQiJ.js";import"./jsx-runtime-CI4hjjks.js";import"./index-BTKtewIM.js";import"./index-DMcmHG7z.js";import"./clsx-DBe7CcG5.js";const D={title:"Components/inputs/Input",component:h,tags:["autodocs"],argTypes:{label:{control:{type:"text"},description:"Rótulo exibido acima do campo"},id:{control:{type:"text"},description:"ID do input (liga o rótulo, a dica e o erro)"},error:{control:{type:"text"},description:"Mensagem de erro; marca o campo com aria-invalid"},hint:{control:{type:"text"},description:"Texto de ajuda abaixo do campo"},placeholder:{control:{type:"text"},description:"Texto de exemplo dentro do campo"},disabled:{control:{type:"boolean"},description:"Desabilita o campo"}}},e={args:{label:"E-mail",id:"input-default",type:"email",placeholder:"voce@empresa.com",required:!0}},a={args:{label:"E-mail",id:"input-hint",placeholder:"voce@empresa.com",hint:"Nunca compartilhamos seu e-mail."}},r={args:{label:"E-mail",id:"input-error",defaultValue:"voce@",error:"Digite um e-mail válido."}},o={args:{label:"E-mail",id:"input-disabled",placeholder:"voce@empresa.com",disabled:!0}};var t,i,l;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    label: "E-mail",
    id: "input-default",
    type: "email",
    placeholder: "voce@empresa.com",
    required: true
  }
}`,...(l=(i=e.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};var s,n,c;a.parameters={...a.parameters,docs:{...(s=a.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    label: "E-mail",
    id: "input-hint",
    placeholder: "voce@empresa.com",
    hint: "Nunca compartilhamos seu e-mail."
  }
}`,...(c=(n=a.parameters)==null?void 0:n.docs)==null?void 0:c.source}}};var p,d,m;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    label: "E-mail",
    id: "input-error",
    defaultValue: "voce@",
    error: "Digite um e-mail válido."
  }
}`,...(m=(d=r.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};var u,b,g;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    label: "E-mail",
    id: "input-disabled",
    placeholder: "voce@empresa.com",
    disabled: true
  }
}`,...(g=(b=o.parameters)==null?void 0:b.docs)==null?void 0:g.source}}};const I=["Default","WithHint","WithError","Disabled"];export{e as Default,o as Disabled,r as WithError,a as WithHint,I as __namedExportsOrder,D as default};
