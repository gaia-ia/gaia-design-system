var R=Object.defineProperty;var p=(a,s)=>R(a,"name",{value:s,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{T as _,t as q,B as o,I as D,U as V}from"./constants-C-533_Dv.js";import{c as O}from"./createLucideIcon-BG9rLDXY.js";import"./index-BTKtewIM.js";import"./index-7rdC2_fx.js";import"./index-Dpt15Cmv.js";import"./index-DnXgWLmA.js";import"./index-CX8MsQtg.js";import"./index-BKa2ZyKm.js";import"./dom-D5clMmLg.js";import"./clsx-DBe7CcG5.js";/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F=[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z",key:"1fy3hk"}]],U=O("bookmark",F);function r({className:a,variant:s="default",size:g="default",...E}){return e.jsx(_,{"data-slot":"toggle","data-variant":s,"data-size":g,className:q({variant:s,size:g,className:a}),...E})}p(r,"Toggle");r.__docgenInfo={description:`Botão de dois estados (ligado/desligado), baseado no Radix Toggle.
Segue a API do \`Toggle\` do shadcn/ui.

@component
@param {ToggleProps} props - Props do Radix \`Toggle.Root\` e as variantes.
@param {"default" | "outline"} [props.variant="default"] - Estilo visual.
@param {"default" | "sm" | "lg"} [props.size="default"] - Tamanho.
@param {boolean} [props.pressed] - Estado controlado.
@param {boolean} [props.defaultPressed] - Estado inicial (não controlado).
@param {(pressed: boolean) => void} [props.onPressedChange] - Chamado ao alternar.
@param {string} [props.className] - Classes adicionais.
@returns {React.ReactElement} O botão de alternância.

@example
<Toggle aria-label="Negrito" variant="outline">
  <BoldIcon />
</Toggle>`,methods:[],displayName:"Toggle",props:{variant:{required:!1,tsType:{name:"union",raw:"keyof typeof toggleVariantClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"outline"}]},description:"",defaultValue:{value:'"default"',computed:!1}},size:{required:!1,tsType:{name:"union",raw:"keyof typeof toggleSizeClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"sm"},{name:"literal",value:"lg"}]},description:"",defaultValue:{value:'"default"',computed:!1}}}};const Y={title:"Components/buttons/Toggle",component:r,tags:["autodocs"],argTypes:{variant:{options:["default","outline"],control:{type:"radio"},description:"Estilo visual do botão"},size:{options:["default","sm","lg"],control:{type:"radio"},description:"Tamanho do botão"},pressed:{control:{type:"boolean"},description:"Estado ligado (controlado)"},defaultPressed:{control:{type:"boolean"},description:"Estado inicial ligado (não controlado)"},disabled:{control:{type:"boolean"},description:"Desabilita o botão"},onPressedChange:{action:"pressedChange",description:"Chamado quando o estado muda"}}},n={args:{"aria-label":"Negrito",children:e.jsx(o,{})}},t={args:{variant:"outline","aria-label":"Itálico",children:e.jsx(D,{})}},l={args:{"aria-label":"Salvar nos favoritos",children:e.jsxs(e.Fragment,{children:[e.jsx(U,{}),"Favorito"]})}},i={args:{defaultPressed:!0,"aria-label":"Sublinhado",children:e.jsx(V,{})}},d={render:p(a=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsx(r,{...a,size:"sm","aria-label":"Negrito pequeno",children:e.jsx(o,{})}),e.jsx(r,{...a,size:"default","aria-label":"Negrito padrão",children:e.jsx(o,{})}),e.jsx(r,{...a,size:"lg","aria-label":"Negrito grande",children:e.jsx(o,{})})]}),"render"),args:{variant:"outline"}},c={args:{disabled:!0,"aria-label":"Negrito",children:e.jsx(o,{})}};var u,m,f;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    "aria-label": "Negrito",
    children: <BoldIcon />
  }
}`,...(f=(m=n.parameters)==null?void 0:m.docs)==null?void 0:f.source}}};var b,h,v;t.parameters={...t.parameters,docs:{...(b=t.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    variant: "outline",
    "aria-label": "Itálico",
    children: <ItalicIcon />
  }
}`,...(v=(h=t.parameters)==null?void 0:h.docs)==null?void 0:v.source}}};var x,T,y;l.parameters={...l.parameters,docs:{...(x=l.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    "aria-label": "Salvar nos favoritos",
    children: <>
        <BookmarkIcon />
        Favorito
      </>
  }
}`,...(y=(T=l.parameters)==null?void 0:T.docs)==null?void 0:y.source}}};var I,j,N;i.parameters={...i.parameters,docs:{...(I=i.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    defaultPressed: true,
    "aria-label": "Sublinhado",
    children: <UnderlineIcon />
  }
}`,...(N=(j=i.parameters)==null?void 0:j.docs)==null?void 0:N.source}}};var S,z,B;d.parameters={...d.parameters,docs:{...(S=d.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: args => <div style={{
    display: "flex",
    alignItems: "center",
    gap: 8
  }}>
      <Toggle {...args} size="sm" aria-label="Negrito pequeno">
        <BoldIcon />
      </Toggle>
      <Toggle {...args} size="default" aria-label="Negrito padrão">
        <BoldIcon />
      </Toggle>
      <Toggle {...args} size="lg" aria-label="Negrito grande">
        <BoldIcon />
      </Toggle>
    </div>,
  args: {
    variant: "outline"
  }
}`,...(B=(z=d.parameters)==null?void 0:z.docs)==null?void 0:B.source}}};var P,k,C;c.parameters={...c.parameters,docs:{...(P=c.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    disabled: true,
    "aria-label": "Negrito",
    children: <BoldIcon />
  }
}`,...(C=(k=c.parameters)==null?void 0:k.docs)==null?void 0:C.source}}};const Z=["Default","Outline","WithText","Pressed","Sizes","Disabled"];export{n as Default,c as Disabled,t as Outline,i as Pressed,d as Sizes,l as WithText,Z as __namedExportsOrder,Y as default};
