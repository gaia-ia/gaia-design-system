var ge=Object.defineProperty;var x=(v,S)=>ge(v,"name",{value:S,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{B as he}from"./index-DuU9YlST.js";import{M as ce}from"./mail-wPEcwW-q.js";import{P as le}from"./plus-BMaMLS0j.js";import{T as de}from"./trash-2-DbIaYDLE.js";import{L as ve}from"./chunk-D4RADZKF-Be_V-Zj3.js";import{c as h}from"./createLucideIcon-BG9rLDXY.js";import{U as Se}from"./upload-Dd-DACDw.js";import{S as xe}from"./settings-Bh2WUbD1.js";import{S as ze}from"./search-FrTk6WGH.js";import"./index-BTKtewIM.js";import"./clsx-DBe7CcG5.js";import"./index-Is_GtufT.js";import"./index-BD1fnYAf.js";/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const be=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],ke=h("download",be);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ye=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],fe=h("heart",ye);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const je=[["path",{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",key:"1m0v6g"}],["path",{d:"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",key:"ohrbg2"}]],De=h("square-pen",je);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Le=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],_e=h("star",Le),Ce="_panel_1ohck_6",Me={panel:Ce},me={none:null,Mail:e.jsx(ce,{size:16}),Plus:e.jsx(le,{size:16}),Trash2:e.jsx(de,{size:16}),Heart:e.jsx(fe,{size:16}),Star:e.jsx(_e,{size:16}),Search:e.jsx(ze,{size:16}),Settings:e.jsx(xe,{size:16}),Download:e.jsx(ke,{size:16}),Upload:e.jsx(Se,{size:16}),Edit:e.jsx(De,{size:16})},Ie=x((v,S)=>{const{icon:pe,...z}=S.args,ue=me[pe]??null??z.children;return e.jsx("div",{className:Me.panel,children:e.jsx(v,{args:{...z,children:ue,onClick:x(()=>window.alert("Clicked!"),"onClick")}})})},"ButtonDecorator"),Ve={title:"Components/buttons/Button",component:he,tags:["autodocs"],decorators:[Ie],argTypes:{variant:{options:["default","outline","secondary","ghost","destructive","link"],control:{type:"radio"},description:"Estilo visual do botão"},size:{options:["default","xs","sm","lg","icon","icon-xs","icon-sm","icon-lg"],control:{type:"radio"},description:"Tamanho do botão"},children:{control:{type:"text"},description:"Conteúdo do botão"},asChild:{control:{type:"boolean"},description:"Renderiza o elemento filho como root usando Radix Slot"},disabled:{control:{type:"boolean"},description:"Desabilita o botão"},icon:{options:Object.keys(me),control:{type:"select"},description:"Ícone exibido ao lado do texto"}}},r={args:{children:"Click me",variant:"default",size:"default"}},a={args:{children:"Outline",variant:"outline"}},s={args:{children:"Secondary",variant:"secondary"}},o={args:{children:"Ghost",variant:"ghost"}},n={args:{children:"Delete",variant:"destructive"}},t={args:{children:"Link button",variant:"link"}},i={args:{children:"Small",size:"sm"}},c={args:{children:"Large",size:"lg"}},l={args:{children:"Extra small",size:"xs"}},d={args:{children:e.jsxs(e.Fragment,{children:[e.jsx(ce,{size:16}),"Send email"]})}},m={args:{children:e.jsx(le,{size:16}),size:"icon","aria-label":"Add item"}},p={args:{children:e.jsx(de,{size:16}),variant:"destructive",size:"icon","aria-label":"Delete item"}},u={args:{children:"Disabled",disabled:!0}},g={args:{asChild:!0,variant:"default",children:e.jsx(ve,{to:"https://google.com",target:"_blank",children:"Navigate to Google"})}};var b,k,y;r.parameters={...r.parameters,docs:{...(b=r.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    children: "Click me",
    variant: "default",
    size: "default"
  }
}`,...(y=(k=r.parameters)==null?void 0:k.docs)==null?void 0:y.source}}};var f,j,D;a.parameters={...a.parameters,docs:{...(f=a.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    children: "Outline",
    variant: "outline"
  }
}`,...(D=(j=a.parameters)==null?void 0:j.docs)==null?void 0:D.source}}};var L,_,C;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    children: "Secondary",
    variant: "secondary"
  }
}`,...(C=(_=s.parameters)==null?void 0:_.docs)==null?void 0:C.source}}};var M,I,E;o.parameters={...o.parameters,docs:{...(M=o.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    children: "Ghost",
    variant: "ghost"
  }
}`,...(E=(I=o.parameters)==null?void 0:I.docs)==null?void 0:E.source}}};var O,N,A;n.parameters={...n.parameters,docs:{...(O=n.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    children: "Delete",
    variant: "destructive"
  }
}`,...(A=(N=n.parameters)==null?void 0:N.docs)==null?void 0:A.source}}};var G,T,w;t.parameters={...t.parameters,docs:{...(G=t.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    children: "Link button",
    variant: "link"
  }
}`,...(w=(T=t.parameters)==null?void 0:T.docs)==null?void 0:w.source}}};var P,R,B;i.parameters={...i.parameters,docs:{...(P=i.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    children: "Small",
    size: "sm"
  }
}`,...(B=(R=i.parameters)==null?void 0:R.docs)==null?void 0:B.source}}};var H,$,U;c.parameters={...c.parameters,docs:{...(H=c.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    children: "Large",
    size: "lg"
  }
}`,...(U=($=c.parameters)==null?void 0:$.docs)==null?void 0:U.source}}};var q,W,F;l.parameters={...l.parameters,docs:{...(q=l.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    children: "Extra small",
    size: "xs"
  }
}`,...(F=(W=l.parameters)==null?void 0:W.docs)==null?void 0:F.source}}};var V,J,K;d.parameters={...d.parameters,docs:{...(V=d.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    children: <>
        <Mail size={16} />
        Send email
      </>
  }
}`,...(K=(J=d.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};var Q,X,Y;m.parameters={...m.parameters,docs:{...(Q=m.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    children: <Plus size={16} />,
    size: "icon",
    "aria-label": "Add item"
  }
}`,...(Y=(X=m.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Z,ee,re;p.parameters={...p.parameters,docs:{...(Z=p.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    children: <Trash2 size={16} />,
    variant: "destructive",
    size: "icon",
    "aria-label": "Delete item"
  }
}`,...(re=(ee=p.parameters)==null?void 0:ee.docs)==null?void 0:re.source}}};var ae,se,oe;u.parameters={...u.parameters,docs:{...(ae=u.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  args: {
    children: "Disabled",
    disabled: true
  }
}`,...(oe=(se=u.parameters)==null?void 0:se.docs)==null?void 0:oe.source}}};var ne,te,ie;g.parameters={...g.parameters,docs:{...(ne=g.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  args: {
    asChild: true,
    variant: "default",
    children: <RouterLink to="https://google.com" target="_blank">
        Navigate to Google
      </RouterLink>
  }
}`,...(ie=(te=g.parameters)==null?void 0:te.docs)==null?void 0:ie.source}}};const Je=["Default","Outline","Secondary","Ghost","Destructive","Link","Small","Large","ExtraSmall","WithIcon","IconOnly","IconDestructive","Disabled","AsChildLink"];export{g as AsChildLink,r as Default,n as Destructive,u as Disabled,l as ExtraSmall,o as Ghost,p as IconDestructive,m as IconOnly,c as Large,t as Link,a as Outline,s as Secondary,i as Small,d as WithIcon,Je as __namedExportsOrder,Ve as default};
