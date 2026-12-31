var xe=Object.defineProperty;var z=(v,x)=>xe(v,"name",{value:x,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{B as ze}from"./index-0JKWWUE9.js";import{M as pe}from"./mail-wPEcwW-q.js";import{P as ue}from"./plus-BMaMLS0j.js";import{T as ge}from"./trash-2-DbIaYDLE.js";import{L as be}from"./chunk-D4RADZKF-Be_V-Zj3.js";import{c as S}from"./createLucideIcon-BG9rLDXY.js";import{U as ke}from"./upload-Dd-DACDw.js";import{S as ye}from"./settings-Bh2WUbD1.js";import{S as fe}from"./search-FrTk6WGH.js";import"./index-BTKtewIM.js";import"./clsx-DBe7CcG5.js";import"./index-BKa2ZyKm.js";import"./index-BD1fnYAf.js";/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const je=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Le=S("download",je);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const De=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],_e=S("heart",De);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Me=[["path",{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",key:"1m0v6g"}],["path",{d:"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",key:"ohrbg2"}]],Ce=S("square-pen",Me);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ie=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Ee=S("star",Ie),Oe="_panel_1ohck_6",Ne={panel:Oe},he={none:null,Mail:e.jsx(pe,{size:16}),Plus:e.jsx(ue,{size:16}),Trash2:e.jsx(ge,{size:16}),Heart:e.jsx(_e,{size:16}),Star:e.jsx(Ee,{size:16}),Search:e.jsx(fe,{size:16}),Settings:e.jsx(ye,{size:16}),Download:e.jsx(Le,{size:16}),Upload:e.jsx(ke,{size:16}),Edit:e.jsx(Ce,{size:16})},Ae=z((v,x)=>{const{icon:Se,...b}=x.args,ve=he[Se]??null??b.children;return e.jsx("div",{className:Ne.panel,children:e.jsx(v,{args:{...b,children:ve,onClick:z(()=>window.alert("Clicked!"),"onClick")}})})},"ButtonDecorator"),Xe={title:"Components/buttons/Button",component:ze,tags:["autodocs"],decorators:[Ae],argTypes:{loading:{control:{type:"boolean"},description:"Mostra um Spinner no lugar do texto e ignora cliques"},variant:{options:["default","outline","secondary","ghost","destructive","link"],control:{type:"radio"},description:"Estilo visual do botão"},size:{options:["default","xs","sm","lg","icon","icon-xs","icon-sm","icon-lg"],control:{type:"radio"},description:"Tamanho do botão"},children:{control:{type:"text"},description:"Conteúdo do botão"},asChild:{control:{type:"boolean"},description:"Renderiza o elemento filho como root usando Radix Slot"},disabled:{control:{type:"boolean"},description:"Desabilita o botão"},icon:{options:Object.keys(he),control:{type:"select"},description:"Ícone exibido ao lado do texto"}}},r={args:{children:"Click me",variant:"default",size:"default"}},a={args:{children:"Outline",variant:"outline"}},s={args:{children:"Secondary",variant:"secondary"}},o={args:{children:"Ghost",variant:"ghost"}},n={args:{children:"Delete",variant:"destructive"}},t={args:{children:"Link button",variant:"link"}},i={args:{children:"Small",size:"sm"}},c={args:{children:"Large",size:"lg"}},l={args:{children:"Extra small",size:"xs"}},d={args:{children:e.jsxs(e.Fragment,{children:[e.jsx(pe,{size:16}),"Send email"]})}},m={args:{children:e.jsx(ue,{size:16}),size:"icon","aria-label":"Add item"}},p={args:{children:e.jsx(ge,{size:16}),variant:"destructive",size:"icon","aria-label":"Delete item"}},u={args:{children:"Disabled",disabled:!0}},g={args:{asChild:!0,variant:"default",children:e.jsx(be,{to:"https://google.com",target:"_blank",children:"Navigate to Google"})}},h={args:{children:"Salvar",loading:!0}};var k,y,f;r.parameters={...r.parameters,docs:{...(k=r.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    children: "Click me",
    variant: "default",
    size: "default"
  }
}`,...(f=(y=r.parameters)==null?void 0:y.docs)==null?void 0:f.source}}};var j,L,D;a.parameters={...a.parameters,docs:{...(j=a.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    children: "Outline",
    variant: "outline"
  }
}`,...(D=(L=a.parameters)==null?void 0:L.docs)==null?void 0:D.source}}};var _,M,C;s.parameters={...s.parameters,docs:{...(_=s.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    children: "Secondary",
    variant: "secondary"
  }
}`,...(C=(M=s.parameters)==null?void 0:M.docs)==null?void 0:C.source}}};var I,E,O;o.parameters={...o.parameters,docs:{...(I=o.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    children: "Ghost",
    variant: "ghost"
  }
}`,...(O=(E=o.parameters)==null?void 0:E.docs)==null?void 0:O.source}}};var N,A,G;n.parameters={...n.parameters,docs:{...(N=n.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    children: "Delete",
    variant: "destructive"
  }
}`,...(G=(A=n.parameters)==null?void 0:A.docs)==null?void 0:G.source}}};var T,w,P;t.parameters={...t.parameters,docs:{...(T=t.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    children: "Link button",
    variant: "link"
  }
}`,...(P=(w=t.parameters)==null?void 0:w.docs)==null?void 0:P.source}}};var R,B,H;i.parameters={...i.parameters,docs:{...(R=i.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    children: "Small",
    size: "sm"
  }
}`,...(H=(B=i.parameters)==null?void 0:B.docs)==null?void 0:H.source}}};var $,q,U;c.parameters={...c.parameters,docs:{...($=c.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    children: "Large",
    size: "lg"
  }
}`,...(U=(q=c.parameters)==null?void 0:q.docs)==null?void 0:U.source}}};var W,F,V;l.parameters={...l.parameters,docs:{...(W=l.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    children: "Extra small",
    size: "xs"
  }
}`,...(V=(F=l.parameters)==null?void 0:F.docs)==null?void 0:V.source}}};var J,K,Q;d.parameters={...d.parameters,docs:{...(J=d.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    children: <>
        <Mail size={16} />
        Send email
      </>
  }
}`,...(Q=(K=d.parameters)==null?void 0:K.docs)==null?void 0:Q.source}}};var X,Y,Z;m.parameters={...m.parameters,docs:{...(X=m.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    children: <Plus size={16} />,
    size: "icon",
    "aria-label": "Add item"
  }
}`,...(Z=(Y=m.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var ee,re,ae;p.parameters={...p.parameters,docs:{...(ee=p.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  args: {
    children: <Trash2 size={16} />,
    variant: "destructive",
    size: "icon",
    "aria-label": "Delete item"
  }
}`,...(ae=(re=p.parameters)==null?void 0:re.docs)==null?void 0:ae.source}}};var se,oe,ne;u.parameters={...u.parameters,docs:{...(se=u.parameters)==null?void 0:se.docs,source:{originalSource:`{
  args: {
    children: "Disabled",
    disabled: true
  }
}`,...(ne=(oe=u.parameters)==null?void 0:oe.docs)==null?void 0:ne.source}}};var te,ie,ce;g.parameters={...g.parameters,docs:{...(te=g.parameters)==null?void 0:te.docs,source:{originalSource:`{
  args: {
    asChild: true,
    variant: "default",
    children: <RouterLink to="https://google.com" target="_blank">
        Navigate to Google
      </RouterLink>
  }
}`,...(ce=(ie=g.parameters)==null?void 0:ie.docs)==null?void 0:ce.source}}};var le,de,me;h.parameters={...h.parameters,docs:{...(le=h.parameters)==null?void 0:le.docs,source:{originalSource:`{
  args: {
    children: "Salvar",
    loading: true
  }
}`,...(me=(de=h.parameters)==null?void 0:de.docs)==null?void 0:me.source}}};const Ye=["Default","Outline","Secondary","Ghost","Destructive","Link","Small","Large","ExtraSmall","WithIcon","IconOnly","IconDestructive","Disabled","AsChildLink","Loading"];export{g as AsChildLink,r as Default,n as Destructive,u as Disabled,l as ExtraSmall,o as Ghost,p as IconDestructive,m as IconOnly,c as Large,t as Link,h as Loading,a as Outline,s as Secondary,i as Small,d as WithIcon,Ye as __namedExportsOrder,Xe as default};
