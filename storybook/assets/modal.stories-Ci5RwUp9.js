var q=Object.defineProperty;var o=(n,e)=>q(n,"name",{value:e,configurable:!0});import{j as t}from"./jsx-runtime-CI4hjjks.js";import{B as m}from"./index-0JKWWUE9.js";import{r as v}from"./index-BTKtewIM.js";import{c as N}from"./clsx-DBe7CcG5.js";import{D as S,b as A,c as E,d as w}from"./index-B5wQc8JU.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-BKa2ZyKm.js";import"./portalContainer-G--ASSoU.js";import"./index-DnXgWLmA.js";import"./index-CX8MsQtg.js";import"./index-zmhDRtRR.js";import"./index-Dpt15Cmv.js";import"./array-C4T5nVsL.js";import"./dom-D5clMmLg.js";import"./x-Djq5NFJc.js";import"./index-CskyXfBl.js";import"./index-CVxSsH6X.js";import"./index-DyE7fsaP.js";import"./index-7rdC2_fx.js";import"./index-Yi2WvacX.js";import"./index-CO05WqVn.js";import"./aria-hidden-CSB5n4lA.js";const L="_modal_1g812_3",R="_content_1g812_9",k="_buttons_1g812_19",p={modal:L,content:R,buttons:k},j=o(({children:n,setOpen:e,onOpenChange:l,title:d,className:s,closeLabel:D="Fechar"})=>{const[u]=v.useState(()=>typeof document>"u"?null:document.activeElement);return t.jsx(S,{open:!0,onOpenChange:o(i=>{e==null||e(i),l==null||l(i)},"onOpenChange"),children:t.jsxs(A,{className:N(p.modal,s),closeLabel:D,"aria-describedby":void 0,onCloseAutoFocus:o(i=>{i.preventDefault(),u==null||u.focus()},"onCloseAutoFocus"),children:[t.jsx(E,{children:t.jsx(w,{children:d})}),t.jsx("div",{className:p.content,children:n})]})})},"ModalContent"),_=o(({children:n,className:e})=>t.jsx("div",{className:N(p.buttons,e),children:n}),"ModalButtons");j.__docgenInfo={description:`A ready-made \`Dialog\`: title, close button and wider body in one component.
For anything more custom, compose the \`Dialog\` parts directly.

Render it only while open (e.g. \`{open && <ModalContent ... />}\`); closing calls
\`onOpenChange(false)\` and returns focus to the element that had it before.

@component
@param {ModalContentProps} props - Props for configuring the modal content.
@param {React.ReactNode} props.children - Content to render inside the modal body.
@param {(open: boolean) => void} [props.onOpenChange] - Called with \`false\` when the user closes it.
@param {React.Dispatch<React.SetStateAction<boolean>>} [props.setOpen] - Former name of \`onOpenChange\`; still works.
@param {string} props.title - Title text displayed in the modal header.
@param {string} [props.className] - Optional custom class name for the modal container.
@param {string} [props.closeLabel="Fechar"] - Accessible name of the close icon button.
@returns {JSX.Element} A modal structure with header, content area, and backdrop.

@example
<ModalContent title="Confirm Delete" onOpenChange={setOpen}>
  <p>Are you sure you want to delete this item?</p>
  <ModalButtons>
    <Button onClick={() => setOpen(false)}>Cancel</Button>
    <Button variant="destructive" onClick={handleDelete}>Delete</Button>
  </ModalButtons>
</ModalContent>`,methods:[],displayName:"ModalContent",props:{closeLabel:{defaultValue:{value:'"Fechar"',computed:!1},required:!1}}};_.__docgenInfo={description:`A layout component for rendering modal action buttons in a consistent style.

Typically used inside \`ModalContent\` to wrap primary and secondary actions.

@component
@param {ModalButtonsProps} props - Props for the button container.
@param {React.ReactNode} props.children - Buttons or other interactive elements.
@param {string} [props.className] - Optional additional class name(s).
@returns {JSX.Element} A styled container for modal buttons.

@example
<ModalButtons>
  <Button>Cancel</Button>
  <Button>Confirm</Button>
</ModalButtons>`,methods:[],displayName:"ModalButtons"};const T=o(({title:n="Título do Modal",content:e="Conteúdo do modal vai aqui.",hasButtons:l=!0})=>{const[d,s]=v.useState(!1);return t.jsxs("div",{style:{height:"200px"},children:[t.jsx(m,{onClick:o(()=>s(!0),"onClick"),children:"Abrir Modal"}),d&&t.jsxs(j,{title:n,onOpenChange:s,children:[t.jsx("div",{children:e}),l&&t.jsxs(_,{children:[t.jsx(m,{variant:"outline",onClick:o(()=>s(!1),"onClick"),children:"Cancelar"}),t.jsx(m,{onClick:o(()=>s(!1),"onClick"),children:"Confirmar"})]})]})]})},"ModalExample"),it={title:"Components/general/Modal",component:T,tags:["autodocs"],argTypes:{title:{control:"text",description:"Título exibido no topo do modal"},content:{control:"text",description:"Conteúdo exibido no corpo do modal"},hasButtons:{control:"boolean",description:"Se deve exibir botões de ação no modal"}}},a={args:{title:"Título do Modal",content:"Conteúdo do modal vai aqui.",hasButtons:!0}},r={args:{title:"Modal sem Botões",content:"Este modal não possui botões de ação.",hasButtons:!1}},c={args:{title:"Modal com Conteúdo Longo",content:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
    Nullam auctor, nisl eget ultricies ultrices, nisl nisl aliquet nisl, 
    eget ultricies nisl nisl eget nisl. Nullam auctor, nisl eget ultricies 
    ultrices, nisl nisl aliquet nisl, eget ultricies nisl nisl eget nisl.
    Nullam auctor, nisl eget ultricies ultrices, nisl nisl aliquet nisl, 
    eget ultricies nisl nisl eget nisl. Nullam auctor, nisl eget ultricies 
    ultrices, nisl nisl aliquet nisl, eget ultricies nisl nisl eget nisl.`,hasButtons:!0}};var g,h,f;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    title: "Título do Modal",
    content: "Conteúdo do modal vai aqui.",
    hasButtons: true
  }
}`,...(f=(h=a.parameters)==null?void 0:h.docs)==null?void 0:f.source}}};var C,b,x;r.parameters={...r.parameters,docs:{...(C=r.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    title: "Modal sem Botões",
    content: "Este modal não possui botões de ação.",
    hasButtons: false
  }
}`,...(x=(b=r.parameters)==null?void 0:b.docs)==null?void 0:x.source}}};var B,M,y;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    title: "Modal com Conteúdo Longo",
    content: \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
    Nullam auctor, nisl eget ultricies ultrices, nisl nisl aliquet nisl, 
    eget ultricies nisl nisl eget nisl. Nullam auctor, nisl eget ultricies 
    ultrices, nisl nisl aliquet nisl, eget ultricies nisl nisl eget nisl.
    Nullam auctor, nisl eget ultricies ultrices, nisl nisl aliquet nisl, 
    eget ultricies nisl nisl eget nisl. Nullam auctor, nisl eget ultricies 
    ultrices, nisl nisl aliquet nisl, eget ultricies nisl nisl eget nisl.\`,
    hasButtons: true
  }
}`,...(y=(M=c.parameters)==null?void 0:M.docs)==null?void 0:y.source}}};const at=["Default","WithoutButtons","LongContent"];export{a as Default,c as LongContent,r as WithoutButtons,at as __namedExportsOrder,it as default};
