var v=Object.defineProperty;var t=(o,s)=>v(o,"name",{value:s,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{r as T}from"./index-BTKtewIM.js";import{c as S}from"./clsx-DBe7CcG5.js";import{R as _,C as R,a as E}from"./index-Dy42sRO8.js";import{B as O}from"./index-DuU9YlST.js";import{C as D}from"./chevrons-up-down-DlBwhDFA.js";import"./index-DkaQ5Psy.js";import"./index-Dmcs-aFu.js";import"./index-DwpnCU7Y.js";import"./index-LmH21IaA.js";import"./index-Is_GtufT.js";import"./index-CyvmFZYu.js";import"./index-CX8MsQtg.js";import"./index-CRqn7NKM.js";import"./index-CRXplATn.js";import"./createLucideIcon-BG9rLDXY.js";const P="_collapsibleContent_yxvm6_1",w={collapsibleContent:P};function h(o){return e.jsx(_,{"data-slot":"collapsible",...o})}t(h,"Collapsible");function f(o){return e.jsx(R,{"data-slot":"collapsible-trigger",...o})}t(f,"CollapsibleTrigger");function y({className:o,...s}){return e.jsx(E,{"data-slot":"collapsible-content",className:S(w.collapsibleContent,o),...s})}t(y,"CollapsibleContent");h.__docgenInfo={description:`An interactive section that expands and collapses its content.

@component
@param {CollapsibleProps} props - Props of Radix \`Collapsible.Root\` (\`open\`, \`defaultOpen\`, \`onOpenChange\`, \`disabled\`).
@returns {JSX.Element} The collapsible root.

@example
<Collapsible>
  <CollapsibleTrigger asChild>
    <Button variant="ghost">Ver mais</Button>
  </CollapsibleTrigger>
  <CollapsibleContent>Conteúdo extra</CollapsibleContent>
</Collapsible>`,methods:[],displayName:"Collapsible"};y.__docgenInfo={description:`Content shown when open. Height animates on open/close.

@component
@param {CollapsibleContentProps} props - Props of Radix \`Collapsible.Content\`.
@param {string} [props.className] - Additional CSS class names.
@returns {JSX.Element} The collapsible content.

@example
<CollapsibleContent>
  <p>Mais informações</p>
</CollapsibleContent>`,methods:[],displayName:"CollapsibleContent"};f.__docgenInfo={description:`Toggles the collapsible open and closed.

@component
@param {CollapsibleTriggerProps} props - Props of Radix \`Collapsible.Trigger\` (supports \`asChild\`).
@returns {JSX.Element} The trigger.

@example
<CollapsibleTrigger>Detalhes</CollapsibleTrigger>`,methods:[],displayName:"CollapsibleTrigger"};const r={padding:"8px 16px",border:"1px solid var(--border)",borderRadius:"var(--radius-md)",fontFamily:"var(--font-mono)",fontSize:"var(--text-sm)"},I=t(({defaultOpen:o=!1,disabled:s=!1})=>{const[i,j]=T.useState(o);return e.jsxs(h,{open:i,onOpenChange:j,disabled:s,style:{display:"grid",gap:8,width:350},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:16,paddingInline:16},children:[e.jsx("strong",{style:{fontSize:"var(--text-sm)"},children:"@acme marcou 3 repositórios"}),e.jsx(f,{asChild:!0,children:e.jsx(O,{variant:"ghost",size:"icon","aria-label":i?"Recolher":"Expandir",children:e.jsx(D,{})})})]}),e.jsx("div",{style:r,children:"@radix-ui/primitives"}),e.jsx(y,{children:e.jsxs("div",{style:{display:"grid",gap:8},children:[e.jsx("div",{style:r,children:"@radix-ui/colors"}),e.jsx("div",{style:r,children:"@stitches/react"})]})})]})},"CollapsibleExample"),Q={title:"Components/general/Collapsible",component:I,tags:["autodocs"],argTypes:{defaultOpen:{control:"boolean",description:"Se começa aberto"},disabled:{control:"boolean",description:"Desabilita o gatilho (não abre nem fecha)"}}},n={args:{}},a={args:{defaultOpen:!0}},l={args:{disabled:!0}};var p,d,c;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {}
}`,...(c=(d=n.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var m,g,b;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...(b=(g=a.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};var C,u,x;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...(x=(u=l.parameters)==null?void 0:u.docs)==null?void 0:x.source}}};const W=["Default","Aberto","Desabilitado"];export{a as Aberto,n as Default,l as Desabilitado,W as __namedExportsOrder,Q as default};
