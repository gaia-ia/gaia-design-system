var Se=Object.defineProperty;var s=(c,i)=>Se(c,"name",{value:i,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{r as h}from"./index-BTKtewIM.js";import{B as z}from"./index-DQGgRdfZ.js";import{C as Ce,a as Ne,b as Ve,c as Ie,d as Te,e as qe}from"./index-DYg2dnSx.js";import{P as Oe,c as Pe,a as Me,b as Le}from"./index-Dq9b95qZ.js";import{B as y}from"./index-DMcmHG7z.js";import{c as Fe}from"./clsx-DBe7CcG5.js";import{X as Re}from"./x-Djq5NFJc.js";import{C as Be}from"./chevrons-up-down-DlBwhDFA.js";import{C as De}from"./check-zsCJ3mx7.js";import{S as $e}from"./index-D8jScFSB.js";import"./index-BKa2ZyKm.js";import"./index-CskyXfBl.js";import"./dom-D5clMmLg.js";import"./index-Dpt15Cmv.js";import"./index-CVxSsH6X.js";import"./index-DyE7fsaP.js";import"./index-7rdC2_fx.js";import"./index-Yi2WvacX.js";import"./index-DnXgWLmA.js";import"./index-CX8MsQtg.js";import"./index-zmhDRtRR.js";import"./portalContainer-G--ASSoU.js";import"./array-C4T5nVsL.js";import"./index-CO05WqVn.js";import"./aria-hidden-CSB5n4lA.js";import"./normalizeText-t26wn_ll.js";import"./index-B5wQc8JU.js";import"./index-0JKWWUE9.js";import"./createLucideIcon-BG9rLDXY.js";import"./search-FrTk6WGH.js";import"./index-wC-Dxl94.js";import"./index-DSo5zP-6.js";import"./index-cIs0y0zf.js";import"./index-ibVdZgMs.js";import"./use-fieldset-disabled-jateXM4L.js";import"./use-sync-after-form-reset-CVV6CA9P.js";import"./index-Dnsu9ash.js";const We="_wrapper_15gwp_5",Ee="_label_15gwp_12",Ae="_required_15gwp_18",ze="_field_15gwp_24",Xe="_trigger_15gwp_47",Ge="_srOnly_15gwp_81",Je="_values_15gwp_94",Ke="_placeholder_15gwp_110",Ue="_chevron_15gwp_114",He="_badge_15gwp_121",Qe="_badgeLabel_15gwp_130",Ye="_badgeRemoveBtn_15gwp_136",Ze="_badgeToggle_15gwp_169",ea="_badgeRemoveIcon_15gwp_175",aa="_popoverContent_15gwp_180",oa="_itemLabel_15gwp_185",sa="_itemCheck_15gwp_191",ra="_limit_15gwp_195",ta="_hint_15gwp_205",la="_error_15gwp_209",o={wrapper:We,label:Ee,required:Ae,field:ze,trigger:Xe,srOnly:Ge,values:Je,placeholder:Ke,chevron:Ue,badge:He,badgeLabel:Qe,badgeRemoveBtn:Ye,badgeToggle:Ze,badgeRemoveIcon:ea,popoverContent:aa,itemLabel:oa,itemCheck:sa,limit:ra,hint:ta,error:la},pe=s(({id:c,value:i,onValueChange:d,selectedValues:S,setSelectedValues:l,maxShownItems:m=8,maxSelectedItems:p,label:C,error:g,hint:N,required:O=!1,disabled:P=!1,options:V,searchPlaceholder:ue="Buscar…",selectPlaceholder:M="Selecione opções",showLessText:he="Mostrar menos",moreText:ge="mais",noOptionFoundText:be="Nenhuma opção encontrada",maxReachedText:xe=`Máximo de ${p}`,removeLabel:ve="Remover",className:fe})=>{const[we,L]=h.useState(!1),[b,_e]=h.useState(!1),u=h.useId(),F=`${u}-label`,I=`${u}-summary`,R=`${u}-content`,B=N?`${u}-hint`:void 0,D=g?`${u}-error`:void 0,ke=[D,B].filter(Boolean).join(" ")||void 0,t=i??S??[],T=p!==void 0&&t.length>=p,$=s(a=>{l==null||l(a),d==null||d(a)},"commit"),W=s(a=>$(t.filter(r=>r!==a)),"removeSelection"),je=s(a=>{t.includes(a)?W(a):T||$([...t,a])},"toggleSelection"),E=b?t:t.slice(0,m),A=t.length-E.length,ye=t.map(a=>{var r;return(r=V.find(q=>q.value===a))==null?void 0:r.label}).filter(Boolean).join(", ");return e.jsxs("div",{className:Fe(o.wrapper,fe),children:[C&&e.jsxs(y,{id:F,htmlFor:c,as:"label",variant:"label",className:o.label,children:[C,O&&e.jsx("span",{className:o.required,"aria-hidden":"true",children:"*"})]}),e.jsxs(Oe,{open:we,onOpenChange:L,children:[e.jsx(Pe,{asChild:!0,children:e.jsxs("div",{className:o.field,"data-slot":"multicheck",children:[e.jsx(Me,{id:c,role:"combobox",disabled:P,"aria-haspopup":"listbox","aria-controls":R,"aria-labelledby":C?`${F} ${I}`:I,"aria-describedby":ke,"aria-required":O||void 0,"aria-invalid":!!g||void 0,onKeyDown:s(a=>{a.key==="ArrowDown"&&(a.preventDefault(),L(!0))},"onKeyDown"),"data-slot":"multicheck-trigger",className:o.trigger,children:e.jsx("span",{id:I,className:o.srOnly,children:ye||M})}),e.jsxs("div",{className:o.values,children:[t.length===0&&e.jsx("span",{className:o.placeholder,"aria-hidden":"true",children:M}),E.map(a=>{const r=V.find(q=>q.value===a);return r?e.jsxs(z,{className:o.badge,children:[e.jsx("span",{className:o.badgeLabel,"aria-hidden":"true",children:r.label}),!P&&e.jsx("button",{type:"button",className:o.badgeRemoveBtn,"aria-label":`${ve} ${r.label}`,onClick:s(()=>W(a),"onClick"),children:e.jsx(Re,{className:o.badgeRemoveIcon,"aria-hidden":"true"})})]},a):null}),(A>0||b)&&e.jsx(z,{variant:"outline",className:o.badge,asChild:!0,children:e.jsx("button",{type:"button",className:o.badgeToggle,"aria-expanded":b,onClick:s(()=>_e(a=>!a),"onClick"),children:b?he:`+${A} ${ge}`})})]}),e.jsx(Be,{className:o.chevron,size:16,"aria-hidden":"true"})]})}),e.jsx(Le,{id:R,className:o.popoverContent,"data-combobox-popper":!0,onWheelCapture:s(a=>a.stopPropagation(),"onWheelCapture"),onTouchMoveCapture:s(a=>a.stopPropagation(),"onTouchMoveCapture"),children:e.jsxs(Ce,{children:[e.jsx(Ne,{placeholder:ue}),e.jsxs(Ve,{children:[e.jsx(Ie,{children:be}),e.jsx(Te,{children:V.map(a=>{const r=t.includes(a.value);return e.jsxs(qe,{value:a.value,keywords:[a.label],disabled:T&&!r,"aria-checked":r,onSelect:s(()=>je(a.value),"onSelect"),children:[e.jsx("span",{className:o.itemLabel,children:a.label}),r&&e.jsx(De,{size:16,className:o.itemCheck,"aria-hidden":"true"})]},a.value)})})]}),e.jsx("div",{role:"status",className:o.limit,children:T&&xe})]})})]}),N&&e.jsx(y,{id:B,variant:"caption",className:o.hint,children:N}),g&&e.jsx(y,{id:D,variant:"caption",className:o.error,role:"alert",children:g})]})},"Multicheck");pe.__docgenInfo={description:`Campo de seleção múltipla com busca. O que foi escolhido aparece como
etiquetas removíveis dentro do campo.

O campo é um botão que abre a lista; os X das etiquetas ficam ao lado dele, e
não dentro, para cada um ser um controle próprio no teclado e no leitor de
tela.

@component
@param {MulticheckProps} props - Ver \`MulticheckProps\`.
@returns {React.ReactElement} O campo com a lista.

@example
const [times, setTimes] = useState<string[]>([]);

<Multicheck
  id="times"
  label="Times"
  options={[
    { value: "design", label: "Design" },
    { value: "suporte", label: "Suporte" },
  ]}
  value={times}
  onValueChange={setTimes}
  maxSelectedItems={3}
/>`,methods:[],displayName:"Multicheck",props:{maxShownItems:{defaultValue:{value:"8",computed:!1},required:!1},required:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},searchPlaceholder:{defaultValue:{value:'"Buscar…"',computed:!1},required:!1},selectPlaceholder:{defaultValue:{value:'"Selecione opções"',computed:!1},required:!1},showLessText:{defaultValue:{value:'"Mostrar menos"',computed:!1},required:!1},moreText:{defaultValue:{value:'"mais"',computed:!1},required:!1},noOptionFoundText:{defaultValue:{value:'"Nenhuma opção encontrada"',computed:!1},required:!1},removeLabel:{defaultValue:{value:'"Remover"',computed:!1},required:!1}}};const n=[{value:"react",label:"React"},{value:"vue",label:"Vue"},{value:"angular",label:"Angular"},{value:"svelte",label:"Svelte"},{value:"nextjs",label:"Next.js"},{value:"nuxt",label:"Nuxt"},{value:"remix",label:"Remix"},{value:"astro",label:"Astro"}],na=s((c,i)=>{const[d,S]=h.useState(i.args.selectedValues||[]),[l,m]=h.useState(!1);return e.jsxs("div",{style:{backgroundColor:"var(--muted)",padding:"1rem",display:"flex",flexDirection:"column",gap:"1rem",alignItems:"flex-end"},children:[e.jsx(c,{args:{...i.args,selectedValues:d,setSelectedValues:S,show:l,setShow:m}}),e.jsx("div",{style:{width:"100%"},children:e.jsxs(y,{variant:"label",as:"label",htmlFor:"selected-values",onClick:s(()=>m(p=>!p),"onClick"),style:{cursor:"pointer",display:"flex",alignItems:"center",gap:"0.5rem"},children:[e.jsx($e,{id:"selected-values",checked:l,onCheckedChange:s(()=>m(!l),"onCheckedChange")}),"Show selected values"]})}),l&&e.jsx("div",{style:{backgroundColor:"var(--card)",borderRadius:"var(--radius-md)",padding:"1rem",width:"100%"},children:e.jsx("pre",{children:JSON.stringify(d,null,2)})})]})},"MulticheckDecorator"),Ja={title:"Components/inputs/Multicheck",component:pe,tags:["autodocs"],decorators:[na],argTypes:{id:{control:{type:"text"},description:"ID base usado para gerar o id do elemento trigger"},label:{control:{type:"text"},description:"Texto do label exibido acima do combobox"},options:{control:{type:"object"},description:"Lista de opções disponíveis para seleção"},selectedValues:{control:{type:"object"},description:"Valores atualmente selecionados (controlado)"},setSelectedValues:{description:"Função para atualizar os valores selecionados"},maxShownItems:{control:{type:"number"},description:"Número máximo de badges exibidos antes de mostrar o botão '+N mais'"},maxSelectedItems:{control:{type:"number"},description:"Número máximo de itens. Ao chegar nele, as outras opções ficam desabilitadas"},value:{control:{type:"object"},description:"Valores selecionados (nome novo de `selectedValues`)"},onValueChange:{description:"Chamado com a lista nova (nome novo de `setSelectedValues`)"},hint:{control:{type:"text"},description:"Texto de ajuda abaixo do campo"},error:{control:{type:"text"},description:"Mensagem de erro abaixo do campo"},required:{control:{type:"boolean"},description:"Marca o campo como obrigatório"},disabled:{control:{type:"boolean"},description:"Desliga o campo"},searchPlaceholder:{control:{type:"text"},description:"Placeholder do campo de busca dentro do dropdown"},selectPlaceholder:{control:{type:"text"},description:"Placeholder exibido no trigger quando não há seleções"},showLessText:{control:{type:"text"},description:"Texto do badge para colapsar a lista expandida"},moreText:{control:{type:"text"},description:'Sufixo do badge colapsado (ex: "+3 mais")'},noOptionFoundText:{control:{type:"text"},description:"Texto exibido quando a busca não retorna resultados"}}},x={args:{id:"multicheck-default",options:n,selectedValues:[]}},v={args:{id:"multicheck-label",label:"Frameworks",options:n,selectedValues:[]}},f={args:{id:"multicheck-preselected",label:"Frameworks",options:n,selectedValues:["react","vue","svelte"]}},w={args:{id:"multicheck-max-selected",label:"Selecione até 3 frameworks",options:n,selectedValues:[],maxSelectedItems:3}},_={args:{id:"multicheck-error",label:"Frameworks",options:n,selectedValues:[],required:!0,error:"Escolha pelo menos um"}},k={args:{id:"multicheck-max-shown",label:"Frameworks",options:n,selectedValues:["react","vue","angular","svelte","nextjs"],maxShownItems:2}},j={args:{id:"multicheck-custom",label:"Tags",options:n,selectedValues:[],selectPlaceholder:"Selecione as tags",searchPlaceholder:"Digite para buscar...",moreText:"selecionados",showLessText:"Mostrar menos",noOptionFoundText:"Nenhuma opção encontrada"}};var X,G,J;x.parameters={...x.parameters,docs:{...(X=x.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    id: "multicheck-default",
    options: frameworkOptions,
    selectedValues: []
  }
}`,...(J=(G=x.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var K,U,H;v.parameters={...v.parameters,docs:{...(K=v.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    id: "multicheck-label",
    label: "Frameworks",
    options: frameworkOptions,
    selectedValues: []
  }
}`,...(H=(U=v.parameters)==null?void 0:U.docs)==null?void 0:H.source}}};var Q,Y,Z;f.parameters={...f.parameters,docs:{...(Q=f.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    id: "multicheck-preselected",
    label: "Frameworks",
    options: frameworkOptions,
    selectedValues: ["react", "vue", "svelte"]
  }
}`,...(Z=(Y=f.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var ee,ae,oe;w.parameters={...w.parameters,docs:{...(ee=w.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  args: {
    id: "multicheck-max-selected",
    label: "Selecione até 3 frameworks",
    options: frameworkOptions,
    selectedValues: [],
    maxSelectedItems: 3
  }
}`,...(oe=(ae=w.parameters)==null?void 0:ae.docs)==null?void 0:oe.source}}};var se,re,te;_.parameters={..._.parameters,docs:{...(se=_.parameters)==null?void 0:se.docs,source:{originalSource:`{
  args: {
    id: "multicheck-error",
    label: "Frameworks",
    options: frameworkOptions,
    selectedValues: [],
    required: true,
    error: "Escolha pelo menos um"
  }
}`,...(te=(re=_.parameters)==null?void 0:re.docs)==null?void 0:te.source}}};var le,ne,ce;k.parameters={...k.parameters,docs:{...(le=k.parameters)==null?void 0:le.docs,source:{originalSource:`{
  args: {
    id: "multicheck-max-shown",
    label: "Frameworks",
    options: frameworkOptions,
    selectedValues: ["react", "vue", "angular", "svelte", "nextjs"],
    maxShownItems: 2
  }
}`,...(ce=(ne=k.parameters)==null?void 0:ne.docs)==null?void 0:ce.source}}};var ie,de,me;j.parameters={...j.parameters,docs:{...(ie=j.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  args: {
    id: "multicheck-custom",
    label: "Tags",
    options: frameworkOptions,
    selectedValues: [],
    selectPlaceholder: "Selecione as tags",
    searchPlaceholder: "Digite para buscar...",
    moreText: "selecionados",
    showLessText: "Mostrar menos",
    noOptionFoundText: "Nenhuma opção encontrada"
  }
}`,...(me=(de=j.parameters)==null?void 0:de.docs)==null?void 0:me.source}}};const Ka=["Default","WithLabel","WithPreselectedValues","WithMaxSelectedItems","WithError","WithMaxShownItems","CustomPlaceholders"];export{j as CustomPlaceholders,x as Default,_ as WithError,v as WithLabel,w as WithMaxSelectedItems,k as WithMaxShownItems,f as WithPreselectedValues,Ka as __namedExportsOrder,Ja as default};
