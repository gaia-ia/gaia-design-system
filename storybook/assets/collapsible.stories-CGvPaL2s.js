var v=Object.defineProperty;var t=(o,s)=>v(o,"name",{value:s,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{B as T}from"./index-0JKWWUE9.js";import{c as S}from"./clsx-DBe7CcG5.js";import{C as _,a as E,b as O}from"./index-BlR43v22.js";import{r as D}from"./index-BTKtewIM.js";import{C as R}from"./chevrons-up-down-DlBwhDFA.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-BKa2ZyKm.js";import"./dom-D5clMmLg.js";import"./index-Dpt15Cmv.js";import"./index-CVxSsH6X.js";import"./index-7rdC2_fx.js";import"./index-DnXgWLmA.js";import"./index-CX8MsQtg.js";import"./index-CO05WqVn.js";import"./index-DyE7fsaP.js";const P="_collapsibleContent_yxvm6_1",w={collapsibleContent:P};function h(o){return e.jsx(_,{"data-slot":"collapsible",...o})}t(h,"Collapsible");function f(o){return e.jsx(E,{"data-slot":"collapsible-trigger",...o})}t(f,"CollapsibleTrigger");function y({className:o,...s}){return e.jsx(O,{"data-slot":"collapsible-content",className:S(w.collapsibleContent,o),...s})}t(y,"CollapsibleContent");h.__docgenInfo={description:`An interactive section that expands and collapses its content.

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
<CollapsibleTrigger>Detalhes</CollapsibleTrigger>`,methods:[],displayName:"CollapsibleTrigger"};const r={padding:"8px 16px",border:"1px solid var(--border)",borderRadius:"var(--radius-md)",fontFamily:"var(--font-mono)",fontSize:"var(--text-sm)"},I=t(({defaultOpen:o=!1,disabled:s=!1})=>{const[i,j]=D.useState(o);return e.jsxs(h,{open:i,onOpenChange:j,disabled:s,style:{display:"grid",gap:8,width:350},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:16,paddingInline:16},children:[e.jsx("strong",{style:{fontSize:"var(--text-sm)"},children:"@acme marcou 3 repositórios"}),e.jsx(f,{asChild:!0,children:e.jsx(T,{variant:"ghost",size:"icon","aria-label":i?"Recolher":"Expandir",children:e.jsx(R,{})})})]}),e.jsx("div",{style:r,children:"@radix-ui/primitives"}),e.jsx(y,{children:e.jsxs("div",{style:{display:"grid",gap:8},children:[e.jsx("div",{style:r,children:"@radix-ui/colors"}),e.jsx("div",{style:r,children:"@stitches/react"})]})})]})},"CollapsibleExample"),Q={title:"Components/general/Collapsible",component:I,tags:["autodocs"],argTypes:{defaultOpen:{control:"boolean",description:"Se começa aberto"},disabled:{control:"boolean",description:"Desabilita o gatilho (não abre nem fecha)"}}},a={args:{}},n={args:{defaultOpen:!0}},l={args:{disabled:!0}};var p,d,c;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {}
}`,...(c=(d=a.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var m,b,g;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...(g=(b=n.parameters)==null?void 0:b.docs)==null?void 0:g.source}}};var C,u,x;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...(x=(u=l.parameters)==null?void 0:u.docs)==null?void 0:x.source}}};const W=["Default","Aberto","Desabilitado"];export{n as Aberto,a as Default,l as Desabilitado,W as __namedExportsOrder,Q as default};
