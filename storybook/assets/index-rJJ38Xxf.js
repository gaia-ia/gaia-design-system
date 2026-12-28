var h=Object.defineProperty;var o=(e,t)=>h(e,"name",{value:t,configurable:!0});import{j as n}from"./jsx-runtime-CI4hjjks.js";import{B as d}from"./index-DuU9YlST.js";import{c as a}from"./clsx-DBe7CcG5.js";import{u as m}from"./portalContainer-B83ki3VO.js";import{X as u}from"./x-Djq5NFJc.js";import{R as f,C as g,a as r,b as S,T as _,D as y,P as v,O as C}from"./index-CsIdF94y.js";const b="_overlay_1p7cf_2",T="_content_1p7cf_18",x="_closeButton_1p7cf_95",P="_header_1p7cf_101",j="_footer_1p7cf_108",R="_title_1p7cf_116",N="_description_1p7cf_124",s={overlay:b,content:T,closeButton:x,header:P,footer:j,title:R,description:N};function A(e){return n.jsx(f,{"data-slot":"sheet",...e})}o(A,"Sheet");function I(e){return n.jsx(_,{"data-slot":"sheet-trigger",...e})}o(I,"SheetTrigger");function E(e){return n.jsx(r,{"data-slot":"sheet-close",...e})}o(E,"SheetClose");function D(e){const t=m();return n.jsx(v,{"data-slot":"sheet-portal",container:t??void 0,...e})}o(D,"SheetPortal");function X({className:e,...t}){return n.jsx(C,{"data-slot":"sheet-overlay",className:a(s.overlay,e),...t})}o(X,"SheetOverlay");function w({className:e,children:t,side:i="right",showCloseButton:l=!0,closeLabel:p="Fechar",...c}){return n.jsxs(D,{children:[n.jsx(X,{}),n.jsxs(g,{"data-slot":"sheet-content","data-side":i,className:a(s.content,e),...c,children:[t,l&&n.jsx(r,{"data-slot":"sheet-close",className:s.closeButton,asChild:!0,children:n.jsx(d,{variant:"ghost",size:"icon-sm","aria-label":p,children:n.jsx(u,{})})})]})]})}o(w,"SheetContent");function B({className:e,...t}){return n.jsx("div",{"data-slot":"sheet-header",className:a(s.header,e),...t})}o(B,"SheetHeader");function J({className:e,...t}){return n.jsx("div",{"data-slot":"sheet-footer",className:a(s.footer,e),...t})}o(J,"SheetFooter");function O({className:e,...t}){return n.jsx(S,{"data-slot":"sheet-title",className:a(s.title,e),...t})}o(O,"SheetTitle");function F({className:e,...t}){return n.jsx(y,{"data-slot":"sheet-description",className:a(s.description,e),...t})}o(F,"SheetDescription");A.__docgenInfo={description:`Root component for the sheet system.

Provides context and accessibility bindings for slide-in panel behavior.
Must wrap \`SheetTrigger\` and \`SheetContent\`.

@component
@param {React.ComponentProps<typeof SheetPrimitive.Root>} props - Props passed to Radix's \`Dialog.Root\`.
@returns {JSX.Element}

@example
<Sheet open={open} onOpenChange={setOpen}>
  <SheetTrigger>Open</SheetTrigger>
  <SheetContent>Sheet content</SheetContent>
</Sheet>`,methods:[],displayName:"Sheet"};E.__docgenInfo={description:`A close button or element that dismisses the sheet when clicked.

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
@returns {JSX.Element}`,methods:[],displayName:"SheetTitle"};I.__docgenInfo={description:`Element that triggers the sheet to open when interacted with.

@component
@param {React.ComponentProps<typeof SheetPrimitive.Trigger>} props - Trigger props.
@returns {JSX.Element}

@example
<SheetTrigger>
  <button>Open Sheet</button>
</SheetTrigger>`,methods:[],displayName:"SheetTrigger"};export{A as S,I as a,w as b,B as c,O as d,F as e,J as f,E as g};
