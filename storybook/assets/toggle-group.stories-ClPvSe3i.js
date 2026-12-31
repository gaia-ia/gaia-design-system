var ce=Object.defineProperty;var p=(a,o)=>ce(a,"name",{value:o,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{r as g}from"./index-BTKtewIM.js";import{c as Y}from"./clsx-DBe7CcG5.js";import{T as me,t as de,B as Z,I as ee,U as oe}from"./constants-C-533_Dv.js";import{c as ve}from"./index-CVxSsH6X.js";import{P as V}from"./index-DnXgWLmA.js";import{c as ae,a as fe,R as Te}from"./index-rGLrgXZg.js";import{u as re}from"./index-7rdC2_fx.js";import{u as Ge}from"./index-BbBQQHoS.js";import{T as xe,a as Ie,b as he}from"./text-align-start-B6CD9wM8.js";import"./dom-D5clMmLg.js";import"./index-Dpt15Cmv.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-CX8MsQtg.js";import"./index-BKa2ZyKm.js";import"./array-C4T5nVsL.js";import"./index-Bnli3EYL.js";import"./index-DyE7fsaP.js";import"./index-zmhDRtRR.js";import"./index-Dnsu9ash.js";var be=Object.defineProperty,m=p((a,o)=>be(a,"name",{value:o,configurable:!0}),"__name"),G="ToggleGroup",x={Single:"single",Multiple:"multiple"},[te,Ye]=ve(G,[ae]),le=ae(),ye=g.forwardRef(m(p(function(o,t){const{type:l,...n}=o;if(l===x.Single){const r=n;return e.jsx(je,{role:"radiogroup",...r,ref:t})}if(l===x.Multiple){const r=n;return e.jsx(Se,{role:"toolbar",...r,ref:t})}throw new Error(`Missing prop \`type\` expected on \`${G}\``)},"ToggleGroup2"),"ToggleGroup")),[ne,se]=te(G),je=g.forwardRef(m(p(function(o,t){const{value:l,defaultValue:n,onValueChange:r=m(()=>{},"onValueChange"),...s}=o,[i,u]=re({prop:l,defaultProp:n??"",onChange:r,caller:G});return e.jsx(ne,{scope:o.__scopeToggleGroup,type:x.Single,value:g.useMemo(()=>i?[i]:[],[i]),onItemActivate:u,onItemDeactivate:g.useCallback(()=>u(""),[u]),children:e.jsx(ie,{...s,ref:t})})},"ToggleGroupImplSingle2"),"ToggleGroupImplSingle")),Se=g.forwardRef(m(p(function(o,t){const{value:l,defaultValue:n,onValueChange:r=m(()=>{},"onValueChange"),...s}=o,[i,u]=re({prop:l,defaultProp:n??[],onChange:r,caller:G}),d=g.useCallback(v=>u((f=[])=>[...f,v]),[u]),_=g.useCallback(v=>u((f=[])=>f.filter(ge=>ge!==v)),[u]);return e.jsx(ne,{scope:o.__scopeToggleGroup,type:x.Multiple,value:i,onItemActivate:d,onItemDeactivate:_,children:e.jsx(ie,{...s,ref:t})})},"ToggleGroupImplMultiple2"),"ToggleGroupImplMultiple")),[Ce,_e]=te(G),ie=g.forwardRef(m(p(function(o,t){const{__scopeToggleGroup:l,disabled:n=!1,rovingFocus:r=!0,orientation:s,dir:i,loop:u=!0,...d}=o,_=le(l),v=Ge(i),f={dir:v,...d};return e.jsx(Ce,{scope:l,rovingFocus:r,disabled:n,children:r?e.jsx(fe,{asChild:!0,..._,orientation:s,dir:v,loop:u,children:e.jsx(V.div,{...f,ref:t})}):e.jsx(V.div,{...f,ref:t})})},"ToggleGroupImpl2"),"ToggleGroupImpl")),P="ToggleGroupItem",Pe=g.forwardRef(m(p(function(o,t){const l=se(P,o.__scopeToggleGroup),n=_e(P,o.__scopeToggleGroup),r=le(o.__scopeToggleGroup),s=l.value.includes(o.value),i=n.disabled||o.disabled,u={...o,pressed:s,disabled:i},d=g.useRef(null);return n.rovingFocus?e.jsx(Te,{asChild:!0,...r,focusable:!i,active:s,ref:d,children:e.jsx(z,{...u,ref:t})}):e.jsx(z,{...u,ref:t})},"ToggleGroupItem2"),"ToggleGroupItem")),z=g.forwardRef(m(p(function(o,t){const{__scopeToggleGroup:l,value:n,...r}=o,s=se(P,l),i={role:"radio","aria-checked":o.pressed,"aria-pressed":void 0},u=s.type===x.Single?i:void 0;return e.jsx(me,{...u,...r,ref:t,onPressedChange:p(d=>{d?s.onItemActivate(n):s.onItemDeactivate(n)},"onPressedChange")})},"ToggleGroupItemImpl2"),"ToggleGroupItemImpl"));const Ve="_toggleGroup_1g910_1",ze="_item_1g910_15",ue={toggleGroup:Ve,item:ze},pe=g.createContext({size:"default",variant:"default",spacing:0});function T({className:a,variant:o="default",size:t="default",spacing:l=0,style:n,children:r,...s}){return e.jsx(ye,{"data-slot":"toggle-group","data-variant":o,"data-size":t,"data-spacing":l,style:{"--toggle-group-gap":l,...n},className:Y(ue.toggleGroup,a),...s,children:e.jsx(pe.Provider,{value:{variant:o,size:t,spacing:l},children:r})})}p(T,"ToggleGroup");function c({className:a,children:o,variant:t,size:l,...n}){const r=g.useContext(pe),s=t||r.variant,i=l||r.size;return e.jsx(Pe,{"data-slot":"toggle-group-item","data-variant":s,"data-size":i,"data-spacing":r.spacing,className:de({variant:s,size:i,className:Y(ue.item,a)}),...n,children:o})}p(c,"ToggleGroupItem");T.__docgenInfo={description:`Conjunto de botões de alternância, baseado no Radix ToggleGroup.
Os itens herdam \`variant\` e \`size\` do grupo. Segue a API do shadcn/ui.

@component
@param {ToggleGroupProps} props - Props do Radix \`ToggleGroup.Root\` e as variantes.
@param {"single" | "multiple"} props.type - Seleção única ou múltipla.
@param {"default" | "outline"} [props.variant="default"] - Estilo dos itens.
@param {"default" | "sm" | "lg"} [props.size="default"] - Tamanho dos itens.
@param {number} [props.spacing=0] - Espaço entre itens (passos de 0,25rem); \`0\` cola os itens.
@param {string} [props.className] - Classes adicionais.
@returns {React.ReactElement} O grupo de alternância.

@example
<ToggleGroup type="single" variant="outline" defaultValue="left">
  <ToggleGroupItem value="left" aria-label="Esquerda"><AlignLeftIcon /></ToggleGroupItem>
  <ToggleGroupItem value="center" aria-label="Centro"><AlignCenterIcon /></ToggleGroupItem>
</ToggleGroup>`,methods:[],displayName:"ToggleGroup",props:{variant:{required:!1,tsType:{name:"union",raw:"keyof typeof toggleVariantClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"outline"}]},description:"Variante aplicada a todos os itens.",defaultValue:{value:'"default"',computed:!1}},size:{required:!1,tsType:{name:"union",raw:"keyof typeof toggleSizeClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"sm"},{name:"literal",value:"lg"}]},description:"Tamanho aplicado a todos os itens.",defaultValue:{value:'"default"',computed:!1}},spacing:{required:!1,tsType:{name:"number"},description:"Espaço entre os itens, em passos de 0,25rem. `0` cola os itens.",defaultValue:{value:"0",computed:!1}}}};c.__docgenInfo={description:`Item de um \`ToggleGroup\`. Usa o visual do \`Toggle\`; quando o grupo tem
\`spacing={0}\`, os itens ficam colados e só as pontas são arredondadas.

@component
@param {ToggleGroupItemProps} props - Props do Radix \`ToggleGroup.Item\`.
@param {string} props.value - Valor do item.
@param {"default" | "outline"} [props.variant] - Sobrescreve a variante do grupo.
@param {"default" | "sm" | "lg"} [props.size] - Sobrescreve o tamanho do grupo.
@param {string} [props.className] - Classes adicionais.
@returns {React.ReactElement} O item do grupo.

@example
<ToggleGroupItem value="bold" aria-label="Negrito">
  <BoldIcon />
</ToggleGroupItem>`,methods:[],displayName:"ToggleGroupItem",props:{variant:{required:!1,tsType:{name:"union",raw:"keyof typeof toggleVariantClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"outline"}]},description:""},size:{required:!1,tsType:{name:"union",raw:"keyof typeof toggleSizeClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"sm"},{name:"literal",value:"lg"}]},description:""}}};const Ze={title:"Components/buttons/ToggleGroup",component:T,tags:["autodocs"],argTypes:{type:{options:["single","multiple"],control:{type:"radio"},description:"Seleção única (`single`) ou múltipla (`multiple`)"},variant:{options:["default","outline"],control:{type:"radio"},description:"Estilo visual dos itens"},size:{options:["default","sm","lg"],control:{type:"radio"},description:"Tamanho dos itens"},spacing:{control:{type:"number",min:0,max:4},description:"Espaço entre os itens em passos de 0,25rem; `0` deixa os itens colados"},disabled:{control:{type:"boolean"},description:"Desabilita todos os itens"}},render:p(a=>e.jsxs(T,{...a,children:[e.jsx(c,{value:"bold","aria-label":"Negrito",children:e.jsx(Z,{})}),e.jsx(c,{value:"italic","aria-label":"Itálico",children:e.jsx(ee,{})}),e.jsx(c,{value:"underline","aria-label":"Sublinhado",children:e.jsx(oe,{})})]}),"render")},I={args:{type:"multiple"}},h={args:{type:"multiple",variant:"outline",defaultValue:["bold"]}},b={args:{type:"single",variant:"outline",defaultValue:"left"},render:p(a=>e.jsxs(T,{...a,children:[e.jsx(c,{value:"left","aria-label":"Alinhar à esquerda",children:e.jsx(xe,{})}),e.jsx(c,{value:"center","aria-label":"Centralizar",children:e.jsx(Ie,{})}),e.jsx(c,{value:"right","aria-label":"Alinhar à direita",children:e.jsx(he,{})})]}),"render")},y={args:{type:"multiple",variant:"outline",spacing:2}},j={args:{type:"single",variant:"outline",defaultValue:"mes"},render:p(a=>e.jsxs(T,{...a,children:[e.jsx(c,{value:"dia",children:"Dia"}),e.jsx(c,{value:"semana",children:"Semana"}),e.jsx(c,{value:"mes",children:"Mês"})]}),"render")},S={args:{type:"multiple",variant:"outline"},render:p(a=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:["sm","default","lg"].map(o=>e.jsxs(T,{...a,size:o,children:[e.jsx(c,{value:"bold","aria-label":"Negrito",children:e.jsx(Z,{})}),e.jsx(c,{value:"italic","aria-label":"Itálico",children:e.jsx(ee,{})}),e.jsx(c,{value:"underline","aria-label":"Sublinhado",children:e.jsx(oe,{})})]},o))}),"render")},C={args:{type:"multiple",variant:"outline",disabled:!0}};var R,A,E;I.parameters={...I.parameters,docs:{...(R=I.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    type: "multiple"
  }
}`,...(E=(A=I.parameters)==null?void 0:A.docs)==null?void 0:E.source}}};var D,M,N;h.parameters={...h.parameters,docs:{...(D=h.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    type: "multiple",
    variant: "outline",
    defaultValue: ["bold"]
  }
}`,...(N=(M=h.parameters)==null?void 0:M.docs)==null?void 0:N.source}}};var k,q,w;b.parameters={...b.parameters,docs:{...(k=b.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    type: "single",
    variant: "outline",
    defaultValue: "left"
  },
  render: args => <ToggleGroup {...args}>
      <ToggleGroupItem value="left" aria-label="Alinhar à esquerda">
        <AlignLeftIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Centralizar">
        <AlignCenterIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Alinhar à direita">
        <AlignRightIcon />
      </ToggleGroupItem>
    </ToggleGroup>
}`,...(w=(q=b.parameters)==null?void 0:q.docs)==null?void 0:w.source}}};var O,F,B;y.parameters={...y.parameters,docs:{...(O=y.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    type: "multiple",
    variant: "outline",
    spacing: 2
  }
}`,...(B=(F=y.parameters)==null?void 0:F.docs)==null?void 0:B.source}}};var U,W,$;j.parameters={...j.parameters,docs:{...(U=j.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    type: "single",
    variant: "outline",
    defaultValue: "mes"
  },
  render: args => <ToggleGroup {...args}>
      <ToggleGroupItem value="dia">Dia</ToggleGroupItem>
      <ToggleGroupItem value="semana">Semana</ToggleGroupItem>
      <ToggleGroupItem value="mes">Mês</ToggleGroupItem>
    </ToggleGroup>
}`,...($=(W=j.parameters)==null?void 0:W.docs)==null?void 0:$.source}}};var L,H,J;S.parameters={...S.parameters,docs:{...(L=S.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    type: "multiple",
    variant: "outline"
  },
  render: args => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 12
  }}>
      {(["sm", "default", "lg"] as const).map(size => <ToggleGroup key={size} {...args} size={size}>
          <ToggleGroupItem value="bold" aria-label="Negrito">
            <BoldIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Itálico">
            <ItalicIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Sublinhado">
            <UnderlineIcon />
          </ToggleGroupItem>
        </ToggleGroup>)}
    </div>
}`,...(J=(H=S.parameters)==null?void 0:H.docs)==null?void 0:J.source}}};var K,Q,X;C.parameters={...C.parameters,docs:{...(K=C.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    type: "multiple",
    variant: "outline",
    disabled: true
  }
}`,...(X=(Q=C.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};const eo=["Default","Outline","Single","WithSpacing","WithText","Sizes","Disabled"];export{I as Default,C as Disabled,h as Outline,b as Single,S as Sizes,y as WithSpacing,j as WithText,eo as __namedExportsOrder,Ze as default};
