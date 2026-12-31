var h=Object.defineProperty;var o=(e,t)=>h(e,"name",{value:t,configurable:!0});import{j as n}from"./jsx-runtime-CI4hjjks.js";import{B as d}from"./index-0JKWWUE9.js";import{c as a}from"./clsx-DBe7CcG5.js";import{f as m}from"./portalContainer-G--ASSoU.js";import{X as u}from"./x-Djq5NFJc.js";import{D as f,b as g,c as r,d as S,a as _,e as b,f as y,g as v}from"./index-CskyXfBl.js";const C="_overlay_djb7h_2",j="_content_djb7h_18",x="_closeButton_djb7h_95",T="_header_djb7h_101",D="_footer_djb7h_112",P="_title_djb7h_120",N="_description_djb7h_128",s={overlay:C,content:j,closeButton:x,header:T,footer:D,title:P,description:N};function A(e){return n.jsx(f,{"data-slot":"sheet",...e})}o(A,"Sheet");function R(e){return n.jsx(_,{"data-slot":"sheet-trigger",...e})}o(R,"SheetTrigger");function I(e){return n.jsx(r,{"data-slot":"sheet-close",...e})}o(I,"SheetClose");function E(e){const t=m();return n.jsx(y,{"data-slot":"sheet-portal",container:t??void 0,...e})}o(E,"SheetPortal");function X({className:e,...t}){return n.jsx(v,{"data-slot":"sheet-overlay",className:a(s.overlay,e),...t})}o(X,"SheetOverlay");function w({className:e,children:t,side:i="right",showCloseButton:l=!0,closeLabel:p="Fechar",...c}){return n.jsxs(E,{children:[n.jsx(X,{}),n.jsxs(g,{"data-slot":"sheet-content","data-side":i,className:a(s.content,e),...c,children:[t,l&&n.jsx(r,{"data-slot":"sheet-close",className:s.closeButton,asChild:!0,children:n.jsx(d,{variant:"ghost",size:"icon-sm","aria-label":p,children:n.jsx(u,{})})})]})]})}o(w,"SheetContent");function B({className:e,...t}){return n.jsx("div",{"data-slot":"sheet-header",className:a(s.header,e),...t})}o(B,"SheetHeader");function J({className:e,...t}){return n.jsx("div",{"data-slot":"sheet-footer",className:a(s.footer,e),...t})}o(J,"SheetFooter");function O({className:e,...t}){return n.jsx(S,{"data-slot":"sheet-title",className:a(s.title,e),...t})}o(O,"SheetTitle");function F({className:e,...t}){return n.jsx(b,{"data-slot":"sheet-description",className:a(s.description,e),...t})}o(F,"SheetDescription");A.__docgenInfo={description:`Root component for the sheet system.

Provides context and accessibility bindings for slide-in panel behavior.
Must wrap \`SheetTrigger\` and \`SheetContent\`.

@component
@param {React.ComponentProps<typeof SheetPrimitive.Root>} props - Props passed to Radix's \`Dialog.Root\`.
@returns {JSX.Element}

@example
<Sheet open={open} onOpenChange={setOpen}>
  <SheetTrigger>Open</SheetTrigger>
  <SheetContent>Sheet content</SheetContent>
</Sheet>`,methods:[],displayName:"Sheet"};I.__docgenInfo={description:`A close button or element that dismisses the sheet when clicked.

@component
@param {React.ComponentProps<typeof SheetPrimitive.Close>} props - Close button props.
@returns {JSX.Element}`,methods:[],displayName:"SheetClose"};w.__docgenInfo={description:`The main sheet panel that slides in from a screen edge.

Includes an optional close button and manages focus trapping and ARIA roles.

@component
@param {SheetContentProps} props
@param {"top" | "right" | "bottom" | "left"} [props.side="right"] - Edge the sheet slides in from.
@param {boolean} [props.showCloseButton=true] - Whether to show the top-right close icon button.
@param {string} [props.closeLabel="Fechar"] - Accessible name of the close icon button.
@param {string} [props.className] - Optional additional class names.
@returns {JSX.Element}

@example
<SheetContent side="left">
  <SheetHeader>
    <SheetTitle>Title</SheetTitle>
  </SheetHeader>
</SheetContent>`,methods:[],displayName:"SheetContent",props:{side:{required:!1,tsType:{name:"union",raw:'"top" | "right" | "bottom" | "left"',elements:[{name:"literal",value:'"top"'},{name:"literal",value:'"right"'},{name:"literal",value:'"bottom"'},{name:"literal",value:'"left"'}]},description:'Which edge the sheet slides in from. Defaults to `"right"`.',defaultValue:{value:'"right"',computed:!1}},showCloseButton:{required:!1,tsType:{name:"boolean"},description:"Whether to render the top-right close icon button. Defaults to `true`.",defaultValue:{value:"true",computed:!1}},closeLabel:{required:!1,tsType:{name:"string"},description:'Accessible name of the close icon button. Defaults to `"Fechar"`.',defaultValue:{value:'"Fechar"',computed:!1}}}};F.__docgenInfo={description:`Accessible description element for the sheet.

Automatically linked to the sheet via ARIA.

@component
@param {React.ComponentProps<typeof SheetPrimitive.Description>} props - Description props.
@returns {JSX.Element}`,methods:[],displayName:"SheetDescription"};J.__docgenInfo={description:`A layout container for footer content (e.g. action buttons).

Typically placed at the bottom of \`SheetContent\`.

@component
@param {React.ComponentProps<"div">} props - Standard div props.
@returns {JSX.Element}`,methods:[],displayName:"SheetFooter"};B.__docgenInfo={description:`A layout container for the sheet title and description.

Typically placed at the top of \`SheetContent\`.

@component
@param {React.ComponentProps<"div">} props - Standard div props.
@returns {JSX.Element}`,methods:[],displayName:"SheetHeader"};O.__docgenInfo={description:`Accessible title element for the sheet.

Automatically linked to the sheet via ARIA.

@component
@param {React.ComponentProps<typeof SheetPrimitive.Title>} props - Title props.
@returns {JSX.Element}`,methods:[],displayName:"SheetTitle"};R.__docgenInfo={description:`Element that triggers the sheet to open when interacted with.

@component
@param {React.ComponentProps<typeof SheetPrimitive.Trigger>} props - Trigger props.
@returns {JSX.Element}

@example
<SheetTrigger>
  <button>Open Sheet</button>
</SheetTrigger>`,methods:[],displayName:"SheetTrigger"};export{A as S,R as a,w as b,B as c,O as d,F as e,J as f,I as g};
