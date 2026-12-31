var y=Object.defineProperty;var r=(t,o)=>y(t,"name",{value:o,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{B as h}from"./index-0JKWWUE9.js";import{S as P,a as L,b as N,c as z,d as A,e as H,f as O,g as G}from"./index-9WdgxWP2.js";import{g as I}from"./portalContainer-G--ASSoU.js";import{r as J}from"./index-BTKtewIM.js";import"./clsx-DBe7CcG5.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-BKa2ZyKm.js";import"./x-Djq5NFJc.js";import"./index-CskyXfBl.js";import"./dom-D5clMmLg.js";import"./index-Dpt15Cmv.js";import"./index-CVxSsH6X.js";import"./index-DyE7fsaP.js";import"./index-7rdC2_fx.js";import"./index-Yi2WvacX.js";import"./index-DnXgWLmA.js";import"./index-CX8MsQtg.js";import"./index-zmhDRtRR.js";import"./index-CO05WqVn.js";import"./aria-hidden-CSB5n4lA.js";import"./array-C4T5nVsL.js";const K="_wrapper_16l3r_1",M="_dark_16l3r_6",Q="_light_16l3r_7",k={wrapper:K,dark:M,light:Q},u=r(({theme:t,children:o})=>{const[c,l]=J.useState(null);return e.jsx(I,{value:c,children:e.jsx("div",{ref:l,className:k[t],children:o})})},"ThemePanel"),U=r(t=>e.jsxs("div",{className:k.wrapper,children:[e.jsx(u,{theme:"dark",children:e.jsx(t,{})}),e.jsx(u,{theme:"light",children:e.jsx(t,{})})]}),"SheetDecorator"),V=r(({title:t="Título do Sheet",description:o="Descrição do sheet vai aqui.",side:c="right",showCloseButton:l=!0,hasFooter:W=!0})=>e.jsxs(P,{children:[e.jsx(L,{asChild:!0,children:e.jsx(h,{children:"Abrir Sheet"})}),e.jsxs(N,{side:c,showCloseButton:l,children:[e.jsxs(z,{children:[e.jsx(A,{children:t}),e.jsx(H,{children:o})]}),e.jsx("div",{style:{padding:"0 1rem"},children:e.jsx("p",{children:"Conteúdo principal do sheet."})}),W&&e.jsxs(O,{children:[e.jsx(h,{children:"Confirmar"}),e.jsx(G,{asChild:!0,children:e.jsx(h,{variant:"outline",children:"Cancelar"})})]})]})]}),"SheetExample"),be={title:"Components/general/Sheet",component:V,tags:["autodocs"],decorators:[U],argTypes:{title:{control:"text",description:"Título exibido no cabeçalho do sheet"},description:{control:"text",description:"Descrição exibida abaixo do título"},side:{options:["top","right","bottom","left"],control:{type:"select"},description:"Borda da tela pela qual o sheet desliza para dentro"},showCloseButton:{control:"boolean",description:"Se deve exibir o botão de fechar no canto superior direito"},hasFooter:{control:"boolean",description:"Se deve exibir o rodapé com botões de ação"}}},s={args:{title:"Título do Sheet",description:"Descrição do sheet vai aqui.",side:"right",showCloseButton:!0,hasFooter:!0}},a={args:{title:"Sheet pela Esquerda",description:"Este sheet abre a partir da esquerda.",side:"left",showCloseButton:!0,hasFooter:!0}},i={args:{title:"Sheet pelo Rodapé",description:"Este sheet abre a partir do rodapé da tela.",side:"bottom",showCloseButton:!0,hasFooter:!0}},n={args:{title:"Sheet pelo Topo",description:"Este sheet abre a partir do topo da tela.",side:"top",showCloseButton:!0,hasFooter:!0}},d={args:{title:"Sheet sem Botão de Fechar",description:"Este sheet não possui o ícone de fechar no canto.",side:"right",showCloseButton:!1,hasFooter:!0}},p={args:{title:"Sheet sem Rodapé",description:"Este sheet não possui botões de ação no rodapé.",side:"right",showCloseButton:!0,hasFooter:!1}};var m,g,S;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    title: "Título do Sheet",
    description: "Descrição do sheet vai aqui.",
    side: "right",
    showCloseButton: true,
    hasFooter: true
  }
}`,...(S=(g=s.parameters)==null?void 0:g.docs)==null?void 0:S.source}}};var x,C,b;a.parameters={...a.parameters,docs:{...(x=a.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    title: "Sheet pela Esquerda",
    description: "Este sheet abre a partir da esquerda.",
    side: "left",
    showCloseButton: true,
    hasFooter: true
  }
}`,...(b=(C=a.parameters)==null?void 0:C.docs)==null?void 0:b.source}}};var f,j,B;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    title: "Sheet pelo Rodapé",
    description: "Este sheet abre a partir do rodapé da tela.",
    side: "bottom",
    showCloseButton: true,
    hasFooter: true
  }
}`,...(B=(j=i.parameters)==null?void 0:j.docs)==null?void 0:B.source}}};var F,w,E;n.parameters={...n.parameters,docs:{...(F=n.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    title: "Sheet pelo Topo",
    description: "Este sheet abre a partir do topo da tela.",
    side: "top",
    showCloseButton: true,
    hasFooter: true
  }
}`,...(E=(w=n.parameters)==null?void 0:w.docs)==null?void 0:E.source}}};var T,v,_;d.parameters={...d.parameters,docs:{...(T=d.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    title: "Sheet sem Botão de Fechar",
    description: "Este sheet não possui o ícone de fechar no canto.",
    side: "right",
    showCloseButton: false,
    hasFooter: true
  }
}`,...(_=(v=d.parameters)==null?void 0:v.docs)==null?void 0:_.source}}};var q,D,R;p.parameters={...p.parameters,docs:{...(q=p.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    title: "Sheet sem Rodapé",
    description: "Este sheet não possui botões de ação no rodapé.",
    side: "right",
    showCloseButton: true,
    hasFooter: false
  }
}`,...(R=(D=p.parameters)==null?void 0:D.docs)==null?void 0:R.source}}};const fe=["Default","Left","Bottom","Top","WithoutCloseButton","WithoutFooter"];export{i as Bottom,s as Default,a as Left,n as Top,d as WithoutCloseButton,p as WithoutFooter,fe as __namedExportsOrder,be as default};
