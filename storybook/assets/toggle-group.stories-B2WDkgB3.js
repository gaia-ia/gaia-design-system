var ce=Object.defineProperty;var g=(a,o)=>ce(a,"name",{value:o,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{R as p,r as Q}from"./index-BTKtewIM.js";import{c as X}from"./clsx-DBe7CcG5.js";import{T as de,t as me,B as Y,I as Z,U as ee}from"./underline-Bo1msdkK.js";import{c as ve}from"./index-Dmcs-aFu.js";import{P as _}from"./index-CyvmFZYu.js";import{c as ae,I as fe,R as Te}from"./index-DsvgNfhl.js";import{u as oe}from"./index-DwpnCU7Y.js";import{u as xe}from"./index-8tXnoqaU.js";import{T as Ge,a as Ie,b as he}from"./text-align-start-B6CD9wM8.js";import"./index-DkaQ5Psy.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-CX8MsQtg.js";import"./index-Is_GtufT.js";import"./index-CgpUccZ1.js";import"./index-CRXplATn.js";import"./index-LmH21IaA.js";import"./index-eiDu6-Zx.js";var c="ToggleGroup",[re,Ke]=ve(c,[ae]),te=ae(),C=p.forwardRef((a,o)=>{const{type:t,...r}=a;if(t==="single"){const l=r;return e.jsx(ye,{...l,ref:o})}if(t==="multiple"){const l=r;return e.jsx(be,{...l,ref:o})}throw new Error(`Missing prop \`type\` expected on \`${c}\``)});C.displayName=c;var[le,ne]=re(c),ye=p.forwardRef((a,o)=>{const{value:t,defaultValue:r,onValueChange:l=g(()=>{},"onValueChange"),...n}=a,[i,s]=oe({prop:t,defaultProp:r??"",onChange:l,caller:c});return e.jsx(le,{scope:a.__scopeToggleGroup,type:"single",value:p.useMemo(()=>i?[i]:[],[i]),onItemActivate:s,onItemDeactivate:p.useCallback(()=>s(""),[s]),children:e.jsx(se,{...n,ref:o})})}),be=p.forwardRef((a,o)=>{const{value:t,defaultValue:r,onValueChange:l=g(()=>{},"onValueChange"),...n}=a,[i,s]=oe({prop:t,defaultProp:r??[],onChange:l,caller:c}),d=p.useCallback(m=>s((v=[])=>[...v,m]),[s]),S=p.useCallback(m=>s((v=[])=>v.filter(ge=>ge!==m)),[s]);return e.jsx(le,{scope:a.__scopeToggleGroup,type:"multiple",value:i,onItemActivate:d,onItemDeactivate:S,children:e.jsx(se,{...n,ref:o})})});C.displayName=c;var[je,Se]=re(c),se=p.forwardRef((a,o)=>{const{__scopeToggleGroup:t,disabled:r=!1,rovingFocus:l=!0,orientation:n,dir:i,loop:s=!0,...d}=a,S=te(t),m=xe(i),v={role:"group",dir:m,...d};return e.jsx(je,{scope:t,rovingFocus:l,disabled:r,children:l?e.jsx(Te,{asChild:!0,...S,orientation:n,dir:m,loop:s,children:e.jsx(_.div,{...v,ref:o})}):e.jsx(_.div,{...v,ref:o})})}),j="ToggleGroupItem",ie=p.forwardRef((a,o)=>{const t=ne(j,a.__scopeToggleGroup),r=Se(j,a.__scopeToggleGroup),l=te(a.__scopeToggleGroup),n=t.value.includes(a.value),i=r.disabled||a.disabled,s={...a,pressed:n,disabled:i},d=p.useRef(null);return r.rovingFocus?e.jsx(fe,{asChild:!0,...l,focusable:!i,active:n,ref:d,children:e.jsx(P,{...s,ref:o})}):e.jsx(P,{...s,ref:o})});ie.displayName=j;var P=p.forwardRef((a,o)=>{const{__scopeToggleGroup:t,value:r,...l}=a,n=ne(j,t),i={role:"radio","aria-checked":a.pressed,"aria-pressed":void 0},s=n.type==="single"?i:void 0;return e.jsx(de,{...s,...l,ref:o,onPressedChange:g(d=>{d?n.onItemActivate(r):n.onItemDeactivate(r)},"onPressedChange")})}),Ce=C,_e=ie;const Pe="_toggleGroup_vxg4k_1",Ve="_item_vxg4k_15",ue={toggleGroup:Pe,item:Ve},pe=Q.createContext({size:"default",variant:"default",spacing:0});function f({className:a,variant:o="default",size:t="default",spacing:r=0,style:l,children:n,...i}){return e.jsx(Ce,{"data-slot":"toggle-group","data-variant":o,"data-size":t,"data-spacing":r,style:{"--toggle-group-gap":r,...l},className:X(ue.toggleGroup,a),...i,children:e.jsx(pe.Provider,{value:{variant:o,size:t,spacing:r},children:n})})}g(f,"ToggleGroup");function u({className:a,children:o,variant:t,size:r,...l}){const n=Q.useContext(pe),i=n.variant||t,s=n.size||r;return e.jsx(_e,{"data-slot":"toggle-group-item","data-variant":i,"data-size":s,"data-spacing":n.spacing,className:me({variant:i,size:s,className:X(ue.item,a)}),...l,children:o})}g(u,"ToggleGroupItem");f.__docgenInfo={description:`Conjunto de botões de alternância, baseado no Radix ToggleGroup.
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
</ToggleGroup>`,methods:[],displayName:"ToggleGroup",props:{variant:{required:!1,tsType:{name:"union",raw:"keyof typeof toggleVariantClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"outline"}]},description:"Variante aplicada a todos os itens.",defaultValue:{value:'"default"',computed:!1}},size:{required:!1,tsType:{name:"union",raw:"keyof typeof toggleSizeClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"sm"},{name:"literal",value:"lg"}]},description:"Tamanho aplicado a todos os itens.",defaultValue:{value:'"default"',computed:!1}},spacing:{required:!1,tsType:{name:"number"},description:"Espaço entre os itens, em passos de 0,25rem. `0` cola os itens.",defaultValue:{value:"0",computed:!1}}}};u.__docgenInfo={description:`Item de um \`ToggleGroup\`. Usa o visual do \`Toggle\`; quando o grupo tem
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
</ToggleGroupItem>`,methods:[],displayName:"ToggleGroupItem",props:{variant:{required:!1,tsType:{name:"union",raw:"keyof typeof toggleVariantClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"outline"}]},description:""},size:{required:!1,tsType:{name:"union",raw:"keyof typeof toggleSizeClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"sm"},{name:"literal",value:"lg"}]},description:""}}};const Qe={title:"Components/buttons/ToggleGroup",component:f,tags:["autodocs"],argTypes:{type:{options:["single","multiple"],control:{type:"radio"},description:"Seleção única (`single`) ou múltipla (`multiple`)"},variant:{options:["default","outline"],control:{type:"radio"},description:"Estilo visual dos itens"},size:{options:["default","sm","lg"],control:{type:"radio"},description:"Tamanho dos itens"},spacing:{control:{type:"number",min:0,max:4},description:"Espaço entre os itens em passos de 0,25rem; `0` deixa os itens colados"},disabled:{control:{type:"boolean"},description:"Desabilita todos os itens"}},render:g(a=>e.jsxs(f,{...a,children:[e.jsx(u,{value:"bold","aria-label":"Negrito",children:e.jsx(Y,{})}),e.jsx(u,{value:"italic","aria-label":"Itálico",children:e.jsx(Z,{})}),e.jsx(u,{value:"underline","aria-label":"Sublinhado",children:e.jsx(ee,{})})]}),"render")},T={args:{type:"multiple"}},x={args:{type:"multiple",variant:"outline",defaultValue:["bold"]}},G={args:{type:"single",variant:"outline",defaultValue:"left"},render:g(a=>e.jsxs(f,{...a,children:[e.jsx(u,{value:"left","aria-label":"Alinhar à esquerda",children:e.jsx(Ge,{})}),e.jsx(u,{value:"center","aria-label":"Centralizar",children:e.jsx(Ie,{})}),e.jsx(u,{value:"right","aria-label":"Alinhar à direita",children:e.jsx(he,{})})]}),"render")},I={args:{type:"multiple",variant:"outline",spacing:2}},h={args:{type:"single",variant:"outline",defaultValue:"mes"},render:g(a=>e.jsxs(f,{...a,children:[e.jsx(u,{value:"dia",children:"Dia"}),e.jsx(u,{value:"semana",children:"Semana"}),e.jsx(u,{value:"mes",children:"Mês"})]}),"render")},y={args:{type:"multiple",variant:"outline"},render:g(a=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:["sm","default","lg"].map(o=>e.jsxs(f,{...a,size:o,children:[e.jsx(u,{value:"bold","aria-label":"Negrito",children:e.jsx(Y,{})}),e.jsx(u,{value:"italic","aria-label":"Itálico",children:e.jsx(Z,{})}),e.jsx(u,{value:"underline","aria-label":"Sublinhado",children:e.jsx(ee,{})})]},o))}),"render")},b={args:{type:"multiple",variant:"outline",disabled:!0}};var V,R,z;T.parameters={...T.parameters,docs:{...(V=T.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    type: "multiple"
  }
}`,...(z=(R=T.parameters)==null?void 0:R.docs)==null?void 0:z.source}}};var A,E,N;x.parameters={...x.parameters,docs:{...(A=x.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    type: "multiple",
    variant: "outline",
    defaultValue: ["bold"]
  }
}`,...(N=(E=x.parameters)==null?void 0:E.docs)==null?void 0:N.source}}};var D,k,q;G.parameters={...G.parameters,docs:{...(D=G.parameters)==null?void 0:D.docs,source:{originalSource:`{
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
}`,...(q=(k=G.parameters)==null?void 0:k.docs)==null?void 0:q.source}}};var w,M,O;I.parameters={...I.parameters,docs:{...(w=I.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    type: "multiple",
    variant: "outline",
    spacing: 2
  }
}`,...(O=(M=I.parameters)==null?void 0:M.docs)==null?void 0:O.source}}};var B,F,U;h.parameters={...h.parameters,docs:{...(B=h.parameters)==null?void 0:B.docs,source:{originalSource:`{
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
}`,...(U=(F=h.parameters)==null?void 0:F.docs)==null?void 0:U.source}}};var W,$,L;y.parameters={...y.parameters,docs:{...(W=y.parameters)==null?void 0:W.docs,source:{originalSource:`{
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
}`,...(L=($=y.parameters)==null?void 0:$.docs)==null?void 0:L.source}}};var H,J,K;b.parameters={...b.parameters,docs:{...(H=b.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    type: "multiple",
    variant: "outline",
    disabled: true
  }
}`,...(K=(J=b.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};const Xe=["Default","Outline","Single","WithSpacing","WithText","Sizes","Disabled"];export{T as Default,b as Disabled,x as Outline,G as Single,y as Sizes,I as WithSpacing,h as WithText,Xe as __namedExportsOrder,Qe as default};
