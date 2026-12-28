var W=Object.defineProperty;var r=(t,o)=>W(t,"name",{value:o,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{r as y}from"./index-BTKtewIM.js";import{S as L,a as N,b as z,c as A,d as H,e as O,f as G,g as I}from"./index-rJJ38Xxf.js";import{B as h}from"./index-DuU9YlST.js";import{P as J}from"./portalContainer-B83ki3VO.js";import"./clsx-DBe7CcG5.js";import"./x-Djq5NFJc.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-CsIdF94y.js";import"./index-DkaQ5Psy.js";import"./index-Is_GtufT.js";import"./index-Dmcs-aFu.js";import"./index-CRXplATn.js";import"./index-LmH21IaA.js";import"./index-DwpnCU7Y.js";import"./index-DarWrmAx.js";import"./index-CyvmFZYu.js";import"./index-CX8MsQtg.js";import"./index-eiDu6-Zx.js";import"./index-Eixs7D3d.js";import"./index-CtjSdJy4.js";import"./index-BfzjeOFm.js";import"./index-CRqn7NKM.js";import"./index-BbUaxElA.js";const K="_wrapper_16l3r_1",M="_dark_16l3r_6",Q="_light_16l3r_7",k={wrapper:K,dark:M,light:Q},u=r(({theme:t,children:o})=>{const[c,l]=y.useState(null);return e.jsx(J,{value:c,children:e.jsx("div",{ref:l,className:k[t],children:o})})},"ThemePanel"),U=r(t=>e.jsxs("div",{className:k.wrapper,children:[e.jsx(u,{theme:"dark",children:e.jsx(t,{})}),e.jsx(u,{theme:"light",children:e.jsx(t,{})})]}),"SheetDecorator"),V=r(({title:t="Título do Sheet",description:o="Descrição do sheet vai aqui.",side:c="right",showCloseButton:l=!0,hasFooter:P=!0})=>e.jsxs(L,{children:[e.jsx(N,{asChild:!0,children:e.jsx(h,{children:"Abrir Sheet"})}),e.jsxs(z,{side:c,showCloseButton:l,children:[e.jsxs(A,{children:[e.jsx(H,{children:t}),e.jsx(O,{children:o})]}),e.jsx("div",{style:{padding:"0 1rem"},children:e.jsx("p",{children:"Conteúdo principal do sheet."})}),P&&e.jsxs(G,{children:[e.jsx(h,{children:"Confirmar"}),e.jsx(I,{asChild:!0,children:e.jsx(h,{variant:"outline",children:"Cancelar"})})]})]})]}),"SheetExample"),je={title:"Components/general/Sheet",component:V,tags:["autodocs"],decorators:[U],argTypes:{title:{control:"text",description:"Título exibido no cabeçalho do sheet"},description:{control:"text",description:"Descrição exibida abaixo do título"},side:{options:["top","right","bottom","left"],control:{type:"select"},description:"Borda da tela pela qual o sheet desliza para dentro"},showCloseButton:{control:"boolean",description:"Se deve exibir o botão de fechar no canto superior direito"},hasFooter:{control:"boolean",description:"Se deve exibir o rodapé com botões de ação"}}},s={args:{title:"Título do Sheet",description:"Descrição do sheet vai aqui.",side:"right",showCloseButton:!0,hasFooter:!0}},a={args:{title:"Sheet pela Esquerda",description:"Este sheet abre a partir da esquerda.",side:"left",showCloseButton:!0,hasFooter:!0}},i={args:{title:"Sheet pelo Rodapé",description:"Este sheet abre a partir do rodapé da tela.",side:"bottom",showCloseButton:!0,hasFooter:!0}},n={args:{title:"Sheet pelo Topo",description:"Este sheet abre a partir do topo da tela.",side:"top",showCloseButton:!0,hasFooter:!0}},d={args:{title:"Sheet sem Botão de Fechar",description:"Este sheet não possui o ícone de fechar no canto.",side:"right",showCloseButton:!1,hasFooter:!0}},p={args:{title:"Sheet sem Rodapé",description:"Este sheet não possui botões de ação no rodapé.",side:"right",showCloseButton:!0,hasFooter:!1}};var m,g,S;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(R=(D=p.parameters)==null?void 0:D.docs)==null?void 0:R.source}}};const Be=["Default","Left","Bottom","Top","WithoutCloseButton","WithoutFooter"];export{i as Bottom,s as Default,a as Left,n as Top,d as WithoutCloseButton,p as WithoutFooter,Be as __namedExportsOrder,je as default};
