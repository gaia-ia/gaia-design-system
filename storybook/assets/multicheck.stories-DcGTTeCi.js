var ce=Object.defineProperty;var s=(d,n)=>ce(d,"name",{value:n,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{r as u}from"./index-BTKtewIM.js";import{B as L}from"./index-Ccbg4xlF.js";import{C as ie,a as de,b as me,c as pe,d as ue,e as he}from"./index-D8-iy5su.js";import{P as be,a as ge,b as xe}from"./index-CultB4cF.js";import{B as Q}from"./index-DMcmHG7z.js";import{X as ve}from"./x-Djq5NFJc.js";import{C as fe}from"./chevrons-up-down-DlBwhDFA.js";import{C as we}from"./check-zsCJ3mx7.js";import{S as Se}from"./index-CfHHJJy4.js";import"./clsx-DBe7CcG5.js";import"./index-Is_GtufT.js";import"./index-Dmcs-aFu.js";import"./index-CRXplATn.js";import"./index-LmH21IaA.js";import"./index-DwpnCU7Y.js";import"./index-CyvmFZYu.js";import"./index-CX8MsQtg.js";import"./index-eiDu6-Zx.js";import"./index-Eixs7D3d.js";import"./index-CtjSdJy4.js";import"./index-BfzjeOFm.js";import"./index-EFiN3kUk.js";import"./index-DuU9YlST.js";import"./portalContainer-B83ki3VO.js";import"./index-CsIdF94y.js";import"./index-DkaQ5Psy.js";import"./index-DarWrmAx.js";import"./index-CRqn7NKM.js";import"./index-BbUaxElA.js";import"./search-FrTk6WGH.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-D1xg5J_r.js";import"./index-CSIfODfP.js";import"./index-B6ywGUSK.js";import"./index-Bfhmg5QY.js";const ke="_wrapper_m59jo_5",je="_label_m59jo_12",ye="_trigger_m59jo_19",_e="_srOnly_m59jo_53",Ce="_values_m59jo_65",Te="_placeholder_m59jo_76",Ve="_chevron_m59jo_80",Ie="_badge_m59jo_85",Pe="_badgeLabel_m59jo_92",Ne="_badgeRemoveBtn_m59jo_98",Le="_badgeToggle_m59jo_129",Oe="_badgeRemoveIcon_m59jo_135",Fe="_popoverContent_m59jo_140",Me="_itemLabel_m59jo_145",Re="_itemCheck_m59jo_151",a={wrapper:ke,label:je,trigger:ye,srOnly:_e,values:Ce,placeholder:Te,chevron:Ve,badge:Ie,badgeLabel:Pe,badgeRemoveBtn:Ne,badgeToggle:Le,badgeRemoveIcon:Oe,popoverContent:Fe,itemLabel:Me,itemCheck:Re},Y=s(({id:d,selectedValues:n,setSelectedValues:m,maxShownItems:S=8,maxSelectedItems:l,label:c,options:p,searchPlaceholder:Z="Search...",selectPlaceholder:y="Select option",showLessText:ee="Show Less",moreText:te="more",noOptionFoundText:oe="No option found"})=>{const[_,C]=u.useState(!1),[h,ae]=u.useState(!1),k=u.useId(),T=`${d}commbobox`,V=`${k}-label`,j=`${k}-summary`,I=`${k}-content`,se=s(t=>{m(o=>o.includes(t)?o.filter(r=>r!==t):l&&o.length>=l?o:[...o,t])},"toggleSelection"),ne=s(t=>{m(o=>o.filter(r=>r!==t))},"removeSelection"),P=h?n:n.slice(0,S),N=n.length-P.length,re=n.map(t=>{var o;return(o=p.find(r=>r.value===t))==null?void 0:o.label}).filter(Boolean).join(", "),le=s(t=>{t.target===t.currentTarget&&(t.key==="Enter"||t.key===" "||t.key==="ArrowDown")&&(t.preventDefault(),C(!0))},"handleTriggerKeyDown");return e.jsxs("div",{className:a.wrapper,children:[c&&e.jsx(Q,{id:V,htmlFor:T,as:"label",variant:"label",className:a.label,children:c}),e.jsxs(be,{open:_,onOpenChange:C,children:[e.jsx(ge,{asChild:!0,children:e.jsxs("div",{id:T,role:"combobox",tabIndex:0,"aria-haspopup":"listbox","aria-expanded":_,"aria-controls":I,"aria-labelledby":c?`${V} ${j}`:j,onKeyDown:le,"data-slot":"multicheck-trigger",className:a.trigger,children:[e.jsx("span",{id:j,className:a.srOnly,children:re||y}),e.jsx("div",{className:a.values,children:n.length>0?e.jsxs(e.Fragment,{children:[P.map(t=>{const o=p.find(r=>r.value===t);return o?e.jsxs(L,{className:a.badge,children:[e.jsx("span",{className:a.badgeLabel,children:o.label}),e.jsx("button",{type:"button",className:a.badgeRemoveBtn,"aria-label":`Remover ${o.label}`,onClick:s(r=>{r.stopPropagation(),ne(t)},"onClick"),children:e.jsx("div",{children:e.jsx(ve,{className:a.badgeRemoveIcon,"aria-hidden":"true"})})})]},t):null}),N>0||h?e.jsx(L,{variant:"outline",className:a.badge,asChild:!0,children:e.jsx("button",{type:"button",className:a.badgeToggle,"aria-expanded":h,onClick:s(t=>{t.stopPropagation(),ae(o=>!o)},"onClick"),children:h?ee:`+${N} ${te}`})}):null]}):e.jsx("span",{className:a.placeholder,"aria-hidden":"true",children:y})}),e.jsx(fe,{className:a.chevron,size:16,"aria-hidden":"true"})]})}),e.jsx(xe,{id:I,className:a.popoverContent,"data-combobox-popper":!0,onWheelCapture:s(t=>t.stopPropagation(),"onWheelCapture"),onTouchMoveCapture:s(t=>t.stopPropagation(),"onTouchMoveCapture"),children:e.jsxs(ie,{children:[e.jsx(de,{placeholder:Z}),e.jsxs(me,{children:[e.jsx(pe,{children:oe}),e.jsx(ue,{children:p.map(t=>{const o=n.includes(t.value);return e.jsxs(he,{value:t.value,keywords:[t.label],"aria-checked":o,onSelect:s(()=>se(t.value),"onSelect"),children:[e.jsx("span",{className:a.itemLabel,children:t.label}),o&&e.jsx(we,{size:16,className:a.itemCheck,"aria-hidden":"true"})]},t.value)})})]})]})})]})]})},"Multicheck");Y.__docgenInfo={description:`A searchable multi-select combobox component that lets users pick multiple options
and displays the current selections as removable badges.

Selections are controlled externally via \`selectedValues\` and \`setSelectedValues\`.
The dropdown is implemented with a \`Popover\`, and the searchable list is powered by
\`Command\` components.

The trigger shows up to \`maxShownItems\` selected badges. When there are more selected
values than can be shown, an additional badge appears that toggles an expanded view
(show all) / collapsed view (show fewer).

@component

@param {MulticheckProps} props - Props for the Multicheck component.
@param {string} props.id
Base identifier used to generate the combobox trigger element id (\`\${id}commbobox\`)
and link the optional label via \`htmlFor\`.

@param {string[]} props.selectedValues
Currently selected option values (controlled).

@param {React.Dispatch<React.SetStateAction<string[]>>} props.setSelectedValues
State setter used to update \`selectedValues\` (controlled).
Internally, the component uses a functional update to add/remove values.

@param {number} [props.maxShownItems=8]
Maximum number of selected badges shown when the selection display is collapsed.

@param {string} [props.label]
Optional label text rendered above the combobox. When provided, it is linked to the
trigger element via \`htmlFor\`.

@param {{ value: string; label: string }[]} props.options
Available options to select from. \`value\` is stored in \`selectedValues\` and \`label\`
is displayed in the list and badges.

@param {string} [props.searchPlaceholder="Search..."]
Placeholder text for the search input inside the dropdown.

@param {string} [props.selectPlaceholder="Select option"]
Placeholder text shown in the trigger when there are no selections.

@param {string} [props.showLessText="Show Less"]
Text shown on the toggle badge when expanded (used to collapse back).

@param {string} [props.moreText="more"]
Suffix text used in the collapsed toggle badge (e.g., \`+3 more\`).

@param {string} [props.noOptionFoundText="No option found"]
Text shown when the search yields no results.

@param {number} [props.maxSelectedItems=8]
Maximum number of selected items shown in the badge list.

@returns {JSX.Element} A multi-select combobox with searchable options and removable badges.

@example
// Basic usage with controlled state
import { useState } from "react";

const options = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "svelte", label: "Svelte" },
];

export function Example() {
  const [selectedValues, setSelectedValues] = useState<string[]>(["react"]);

  return (
    <Multicheck
      id="frameworks"
      label="Frameworks"
      options={options}
      selectedValues={selectedValues}
      setSelectedValues={setSelectedValues}
      maxSelectedItems={2}
    />
  );
}

@example
// Customizing placeholders and the "more" badge text
export function ExampleCustomText() {
  const [selectedValues, setSelectedValues] = useState<string[]>([]);

  return (
    <Multicheck
      id="tags"
      options={[
        { value: "design", label: "Design" },
        { value: "frontend", label: "Frontend" },
        { value: "backend", label: "Backend" },
      ]}
      selectedValues={selectedValues}
      setSelectedValues={setSelectedValues}
      selectPlaceholder="Select tags"
      searchPlaceholder="Type to search..."
      moreText="selected"
      showLessText="Collapse"
      noOptionFoundText="Nothing matches your search"
      maxShownItems={2}
    />
  );
}

@remarks
- This component is **controlled**: it does not own the selected values state.
- Clicking the remove icon on a badge stops event propagation so it won’t toggle the popover.
- The trigger uses \`role="combobox"\` and \`aria-expanded\` to reflect the popover state.
  It is focusable and opens with Enter, Space or ArrowDown; its accessible name
  combines the label with the current selection.
- Badge remove and expand/collapse controls are real buttons reachable by keyboard.`,methods:[],displayName:"Multicheck",props:{maxShownItems:{defaultValue:{value:"8",computed:!1},required:!1},searchPlaceholder:{defaultValue:{value:'"Search..."',computed:!1},required:!1},selectPlaceholder:{defaultValue:{value:'"Select option"',computed:!1},required:!1},showLessText:{defaultValue:{value:'"Show Less"',computed:!1},required:!1},moreText:{defaultValue:{value:'"more"',computed:!1},required:!1},noOptionFoundText:{defaultValue:{value:'"No option found"',computed:!1},required:!1}}};const i=[{value:"react",label:"React"},{value:"vue",label:"Vue"},{value:"angular",label:"Angular"},{value:"svelte",label:"Svelte"},{value:"nextjs",label:"Next.js"},{value:"nuxt",label:"Nuxt"},{value:"remix",label:"Remix"},{value:"astro",label:"Astro"}],De=s((d,n)=>{const[m,S]=u.useState(n.args.selectedValues||[]),[l,c]=u.useState(!1);return e.jsxs("div",{style:{backgroundColor:"var(--muted)",padding:"1rem",display:"flex",flexDirection:"column",gap:"1rem",alignItems:"flex-end"},children:[e.jsx(d,{args:{...n.args,selectedValues:m,setSelectedValues:S,show:l,setShow:c}}),e.jsx("div",{style:{width:"100%"},children:e.jsxs(Q,{variant:"label",as:"label",htmlFor:"selected-values",onClick:s(()=>c(p=>!p),"onClick"),style:{cursor:"pointer",display:"flex",alignItems:"center",gap:"0.5rem"},children:[e.jsx(Se,{id:"selected-values",checked:l,onCheckedChange:s(()=>c(!l),"onCheckedChange")}),"Show selected values"]})}),l&&e.jsx("div",{style:{backgroundColor:"var(--card)",borderRadius:"var(--radius-md)",padding:"1rem",width:"100%"},children:e.jsx("pre",{children:JSON.stringify(m,null,2)})})]})},"MulticheckDecorator"),St={title:"Components/inputs/Multicheck",component:Y,tags:["autodocs"],decorators:[De],argTypes:{id:{control:{type:"text"},description:"ID base usado para gerar o id do elemento trigger"},label:{control:{type:"text"},description:"Texto do label exibido acima do combobox"},options:{control:{type:"object"},description:"Lista de opções disponíveis para seleção"},selectedValues:{control:{type:"object"},description:"Valores atualmente selecionados (controlado)"},setSelectedValues:{description:"Função para atualizar os valores selecionados"},maxShownItems:{control:{type:"number"},description:"Número máximo de badges exibidos antes de mostrar o botão '+N more'"},maxSelectedItems:{control:{type:"number"},description:"Número máximo de itens que podem ser selecionados"},searchPlaceholder:{control:{type:"text"},description:"Placeholder do campo de busca dentro do dropdown"},selectPlaceholder:{control:{type:"text"},description:"Placeholder exibido no trigger quando não há seleções"},showLessText:{control:{type:"text"},description:"Texto do badge para colapsar a lista expandida"},moreText:{control:{type:"text"},description:'Sufixo do badge colapsado (ex: "+3 more")'},noOptionFoundText:{control:{type:"text"},description:"Texto exibido quando a busca não retorna resultados"}}},b={args:{id:"multicheck-default",options:i,selectedValues:[]}},g={args:{id:"multicheck-label",label:"Frameworks",options:i,selectedValues:[]}},x={args:{id:"multicheck-preselected",label:"Frameworks",options:i,selectedValues:["react","vue","svelte"]}},v={args:{id:"multicheck-max-selected",label:"Selecione até 3 frameworks",options:i,selectedValues:[],maxSelectedItems:3}},f={args:{id:"multicheck-max-shown",label:"Frameworks",options:i,selectedValues:["react","vue","angular","svelte","nextjs"],maxShownItems:2}},w={args:{id:"multicheck-custom",label:"Tags",options:i,selectedValues:[],selectPlaceholder:"Selecione as tags",searchPlaceholder:"Digite para buscar...",moreText:"selecionados",showLessText:"Mostrar menos",noOptionFoundText:"Nenhuma opção encontrada"}};var O,F,M;b.parameters={...b.parameters,docs:{...(O=b.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    id: "multicheck-default",
    options: frameworkOptions,
    selectedValues: []
  }
}`,...(M=(F=b.parameters)==null?void 0:F.docs)==null?void 0:M.source}}};var R,D,B;g.parameters={...g.parameters,docs:{...(R=g.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    id: "multicheck-label",
    label: "Frameworks",
    options: frameworkOptions,
    selectedValues: []
  }
}`,...(B=(D=g.parameters)==null?void 0:D.docs)==null?void 0:B.source}}};var W,E,$;x.parameters={...x.parameters,docs:{...(W=x.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    id: "multicheck-preselected",
    label: "Frameworks",
    options: frameworkOptions,
    selectedValues: ["react", "vue", "svelte"]
  }
}`,...($=(E=x.parameters)==null?void 0:E.docs)==null?void 0:$.source}}};var q,A,z;v.parameters={...v.parameters,docs:{...(q=v.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    id: "multicheck-max-selected",
    label: "Selecione até 3 frameworks",
    options: frameworkOptions,
    selectedValues: [],
    maxSelectedItems: 3
  }
}`,...(z=(A=v.parameters)==null?void 0:A.docs)==null?void 0:z.source}}};var J,K,X;f.parameters={...f.parameters,docs:{...(J=f.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    id: "multicheck-max-shown",
    label: "Frameworks",
    options: frameworkOptions,
    selectedValues: ["react", "vue", "angular", "svelte", "nextjs"],
    maxShownItems: 2
  }
}`,...(X=(K=f.parameters)==null?void 0:K.docs)==null?void 0:X.source}}};var G,U,H;w.parameters={...w.parameters,docs:{...(G=w.parameters)==null?void 0:G.docs,source:{originalSource:`{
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
}`,...(H=(U=w.parameters)==null?void 0:U.docs)==null?void 0:H.source}}};const kt=["Default","WithLabel","WithPreselectedValues","WithMaxSelectedItems","WithMaxShownItems","CustomPlaceholders"];export{w as CustomPlaceholders,b as Default,g as WithLabel,v as WithMaxSelectedItems,f as WithMaxShownItems,x as WithPreselectedValues,kt as __namedExportsOrder,St as default};
