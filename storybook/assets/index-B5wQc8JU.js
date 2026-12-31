var c=Object.defineProperty;var t=(o,e)=>c(o,"name",{value:e,configurable:!0});import{j as n}from"./jsx-runtime-CI4hjjks.js";import{B as m}from"./index-0JKWWUE9.js";import{c as i}from"./clsx-DBe7CcG5.js";import{f as u}from"./portalContainer-G--ASSoU.js";import{X as D}from"./x-Djq5NFJc.js";import{D as f,a as h,b as y,c as l,d as C,e as _,f as v,g as b}from"./index-CskyXfBl.js";const x="_dialogOverlay_1xif4_1",T="_dialogContent_1xif4_16",P="_dialogClose_1xif4_55",N="_dialogHeader_1xif4_66",R="_dialogFooter_1xif4_89",j="_dialogTitle_1xif4_102",O="_dialogDescription_1xif4_110",a={dialogOverlay:x,dialogContent:T,dialogClose:P,dialogHeader:N,dialogFooter:R,dialogTitle:j,dialogDescription:O};function A(o){return n.jsx(f,{"data-slot":"dialog",...o})}t(A,"Dialog");function I(o){return n.jsx(h,{"data-slot":"dialog-trigger",...o})}t(I,"DialogTrigger");function r(o){const e=u();return n.jsx(v,{"data-slot":"dialog-portal",container:e??void 0,...o})}t(r,"DialogPortal");function S(o){return n.jsx(l,{"data-slot":"dialog-close",...o})}t(S,"DialogClose");function s({className:o,...e}){return n.jsx(b,{"data-slot":"dialog-overlay",className:i(a.dialogOverlay,o),...e})}t(s,"DialogOverlay");function E({className:o,children:e,showCloseButton:p=!0,closeLabel:d="Fechar",...g}){return n.jsxs(r,{children:[n.jsx(s,{}),n.jsxs(y,{"data-slot":"dialog-content",className:i(a.dialogContent,o),...g,children:[e,p&&n.jsx(l,{"data-slot":"dialog-close",className:a.dialogClose,asChild:!0,children:n.jsx(m,{variant:"ghost",size:"icon","aria-label":d,children:n.jsx(D,{})})})]})]})}t(E,"DialogContent");function F({className:o,...e}){return n.jsx("div",{"data-slot":"dialog-header",className:i(a.dialogHeader,o),...e})}t(F,"DialogHeader");function X({className:o,...e}){return n.jsx("div",{"data-slot":"dialog-footer",className:i(a.dialogFooter,o),...e})}t(X,"DialogFooter");function J({className:o,...e}){return n.jsx(C,{"data-slot":"dialog-title",className:i(a.dialogTitle,o),...e})}t(J,"DialogTitle");function w({className:o,...e}){return n.jsx(_,{"data-slot":"dialog-description",className:i(a.dialogDescription,o),...e})}t(w,"DialogDescription");A.__docgenInfo={description:`Root component for the dialog system.

Provides context and accessibility bindings for modal behavior. Must wrap the \`DialogTrigger\` and \`DialogContent\`.

@component
@param {React.ComponentProps<typeof DialogPrimitive.Root>} props - Props passed to Radix's \`Dialog.Root\`.
@returns {JSX.Element}

@example
<Dialog open={open} onOpenChange={setOpen}>
  <DialogTrigger>Open</DialogTrigger>
  <DialogContent>Modal content</DialogContent>
</Dialog>`,methods:[],displayName:"Dialog"};S.__docgenInfo={description:`A close button or element that dismisses the dialog when clicked.

Often used in header or corner positions inside \`DialogContent\`.

@component
@param {React.ComponentProps<typeof DialogPrimitive.Close>} props - Close button props.
@returns {JSX.Element}`,methods:[],displayName:"DialogClose"};E.__docgenInfo={description:`The main dialog container that appears when open.

Includes optional close button and manages focus trapping, ARIA roles, and layout styling.

@component
@param {React.ComponentProps<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean;
  closeLabel?: string;
}} props
@param {boolean} [props.showCloseButton=true] - Whether to show the top-right close icon button.
@param {string} [props.closeLabel="Fechar"] - Accessible name of the close icon button.
@param {string} [props.className] - Optional additional class names.
@returns {JSX.Element}

@example
<DialogContent>
  <DialogHeader>
    <DialogTitle>Title</DialogTitle>
    <DialogDescription>Description</DialogDescription>
  </DialogHeader>
  <p>Body content here.</p>
  <DialogFooter>
    <button>Cancel</button>
    <button>Confirm</button>
  </DialogFooter>
</DialogContent>`,methods:[],displayName:"DialogContent",props:{showCloseButton:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},closeLabel:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"Fechar"',computed:!1}}}};w.__docgenInfo={description:`Accessible description element for the dialog.

Should provide supplemental guidance or context. Automatically linked via ARIA.

@component
@param {React.ComponentProps<typeof DialogPrimitive.Description>} props - Description props.
@returns {JSX.Element}`,methods:[],displayName:"DialogDescription"};X.__docgenInfo={description:`A layout container for footer content (e.g. buttons).

Typically placed at the bottom of \`DialogContent\`.

@component
@param {React.ComponentProps<"div">} props - Standard div props.
@returns {JSX.Element}`,methods:[],displayName:"DialogFooter"};F.__docgenInfo={description:`A layout container for dialog titles and descriptions.

Typically placed at the top of \`DialogContent\`.

@component
@param {React.ComponentProps<"div">} props - Standard div props.
@returns {JSX.Element}`,methods:[],displayName:"DialogHeader"};s.__docgenInfo={description:`The semi-transparent overlay behind the dialog content.

Adds backdrop styling and disables background interactions.

@component
@param {React.ComponentProps<typeof DialogPrimitive.Overlay>} props - Overlay props.
@returns {JSX.Element}`,methods:[],displayName:"DialogOverlay"};r.__docgenInfo={description:`Mounts the dialog content outside of the regular DOM hierarchy.

Useful for positioning and stacking modals correctly above the page content.

@component
@param {React.ComponentProps<typeof DialogPrimitive.Portal>} props - Portal props.
@returns {JSX.Element}`,methods:[],displayName:"DialogPortal"};J.__docgenInfo={description:`Accessible title element for the dialog.

Should describe the purpose of the dialog. Automatically linked via ARIA.

@component
@param {React.ComponentProps<typeof DialogPrimitive.Title>} props - Title props.
@returns {JSX.Element}`,methods:[],displayName:"DialogTitle"};I.__docgenInfo={description:`Element that triggers the dialog to open when interacted with (e.g. clicked).

@component
@param {React.ComponentProps<typeof DialogPrimitive.Trigger>} props - Trigger props.
@returns {JSX.Element}

@example
<DialogTrigger>
  <button>Open Dialog</button>
</DialogTrigger>`,methods:[],displayName:"DialogTrigger"};export{A as D,I as a,E as b,F as c,J as d,w as e,X as f,S as g};
