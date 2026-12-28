var $=Object.defineProperty;var l=(e,n)=>$(e,"name",{value:n,configurable:!0});import{j as s}from"./jsx-runtime-CI4hjjks.js";import{c as L}from"./clsx-DBe7CcG5.js";import{u as G}from"./portalContainer-B83ki3VO.js";import{r as c}from"./index-BTKtewIM.js";import{c as P}from"./index-DkaQ5Psy.js";import{u as A,c as H}from"./index-Is_GtufT.js";import{c as J}from"./index-Dmcs-aFu.js";import{D as V}from"./index-DarWrmAx.js";import{u as X}from"./index-BbUaxElA.js";import{h as q,R as B,F as K}from"./index-CtjSdJy4.js";import{u as U}from"./index-CRXplATn.js";import{c as O,R as W,A as b,C as Z,a as z}from"./index-D1xg5J_r.js";import{P as Q}from"./index-BfzjeOFm.js";import{P as w}from"./index-CRqn7NKM.js";import{P as y}from"./index-CyvmFZYu.js";import{u as Y}from"./index-DwpnCU7Y.js";var x="Popover",[E,Me]=J(x,[O]),g=O(),[ee,f]=E(x),T=l(e=>{const{__scopePopover:n,children:t,open:a,defaultOpen:o,onOpenChange:r,modal:p=!1}=e,i=g(n),u=c.useRef(null),[d,h]=c.useState(!1),[C,v]=Y({prop:a,defaultProp:o??!1,onChange:r,caller:x});return s.jsx(W,{...i,children:s.jsx(ee,{scope:n,contentId:U(),triggerRef:u,open:C,onOpenChange:v,onOpenToggle:c.useCallback(()=>v(R=>!R),[v]),hasCustomAnchor:d,onCustomAnchorAdd:c.useCallback(()=>h(!0),[]),onCustomAnchorRemove:c.useCallback(()=>h(!1),[]),modal:p,children:t})})},"Popover$1");T.displayName=x;var j="PopoverAnchor",oe=c.forwardRef((e,n)=>{const{__scopePopover:t,...a}=e,o=f(j,t),r=g(t),{onCustomAnchorAdd:p,onCustomAnchorRemove:i}=o;return c.useEffect(()=>(p(),()=>i()),[p,i]),s.jsx(b,{...r,...a,ref:n})});oe.displayName=j;var N="PopoverTrigger",S=c.forwardRef((e,n)=>{const{__scopePopover:t,...a}=e,o=f(N,t),r=g(t),p=A(n,o.triggerRef),i=s.jsx(y.button,{type:"button","aria-haspopup":"dialog","aria-expanded":o.open,"aria-controls":o.contentId,"data-state":k(o.open),...a,ref:p,onClick:P(e.onClick,o.onOpenToggle)});return o.hasCustomAnchor?i:s.jsx(b,{asChild:!0,...r,children:i})});S.displayName=N;var _="PopoverPortal",[te,re]=E(_,{forceMount:void 0}),F=l(e=>{const{__scopePopover:n,forceMount:t,children:a,container:o}=e,r=f(_,n);return s.jsx(te,{scope:n,forceMount:t,children:s.jsx(w,{present:t||r.open,children:s.jsx(Q,{asChild:!0,container:o,children:a})})})},"PopoverPortal");F.displayName=_;var m="PopoverContent",I=c.forwardRef((e,n)=>{const t=re(m,e.__scopePopover),{forceMount:a=t.forceMount,...o}=e,r=f(m,e.__scopePopover);return s.jsx(w,{present:a||r.open,children:r.modal?s.jsx(ae,{...o,ref:n}):s.jsx(se,{...o,ref:n})})});I.displayName=m;var ne=H("PopoverContent.RemoveScroll"),ae=c.forwardRef((e,n)=>{const t=f(m,e.__scopePopover),a=c.useRef(null),o=A(n,a),r=c.useRef(!1);return c.useEffect(()=>{const p=a.current;if(p)return q(p)},[]),s.jsx(B,{as:ne,allowPinchZoom:!0,children:s.jsx(D,{...e,ref:o,trapFocus:t.open,disableOutsidePointerEvents:!0,onCloseAutoFocus:P(e.onCloseAutoFocus,p=>{var i;p.preventDefault(),r.current||(i=t.triggerRef.current)==null||i.focus()}),onPointerDownOutside:P(e.onPointerDownOutside,p=>{const i=p.detail.originalEvent,u=i.button===0&&i.ctrlKey===!0,d=i.button===2||u;r.current=d},{checkForDefaultPrevented:!1}),onFocusOutside:P(e.onFocusOutside,p=>p.preventDefault(),{checkForDefaultPrevented:!1})})})}),se=c.forwardRef((e,n)=>{const t=f(m,e.__scopePopover),a=c.useRef(!1),o=c.useRef(!1);return s.jsx(D,{...e,ref:n,trapFocus:!1,disableOutsidePointerEvents:!1,onCloseAutoFocus:l(r=>{var p,i;(p=e.onCloseAutoFocus)==null||p.call(e,r),r.defaultPrevented||(a.current||(i=t.triggerRef.current)==null||i.focus(),r.preventDefault()),a.current=!1,o.current=!1},"onCloseAutoFocus"),onInteractOutside:l(r=>{var u,d;(u=e.onInteractOutside)==null||u.call(e,r),r.defaultPrevented||(a.current=!0,r.detail.originalEvent.type==="pointerdown"&&(o.current=!0));const p=r.target;((d=t.triggerRef.current)==null?void 0:d.contains(p))&&r.preventDefault(),r.detail.originalEvent.type==="focusin"&&o.current&&r.preventDefault()},"onInteractOutside")})}),D=c.forwardRef((e,n)=>{const{__scopePopover:t,trapFocus:a,onOpenAutoFocus:o,onCloseAutoFocus:r,disableOutsidePointerEvents:p,onEscapeKeyDown:i,onPointerDownOutside:u,onFocusOutside:d,onInteractOutside:h,...C}=e,v=f(m,t),R=g(t);return X(),s.jsx(K,{asChild:!0,loop:!0,trapped:a,onMountAutoFocus:o,onUnmountAutoFocus:r,children:s.jsx(V,{asChild:!0,disableOutsidePointerEvents:p,onInteractOutside:h,onEscapeKeyDown:i,onPointerDownOutside:u,onFocusOutside:d,onDismiss:l(()=>v.onOpenChange(!1),"onDismiss"),children:s.jsx(Z,{"data-state":k(v.open),role:"dialog",id:v.contentId,...R,...C,ref:n,style:{...C.style,"--radix-popover-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-popover-content-available-width":"var(--radix-popper-available-width)","--radix-popover-content-available-height":"var(--radix-popper-available-height)","--radix-popover-trigger-width":"var(--radix-popper-anchor-width)","--radix-popover-trigger-height":"var(--radix-popper-anchor-height)"}})})})}),M="PopoverClose",pe=c.forwardRef((e,n)=>{const{__scopePopover:t,...a}=e,o=f(M,t);return s.jsx(y.button,{type:"button",...a,ref:n,onClick:P(e.onClick,()=>o.onOpenChange(!1))})});pe.displayName=M;var ie="PopoverArrow",ce=c.forwardRef((e,n)=>{const{__scopePopover:t,...a}=e,o=g(t);return s.jsx(z,{...o,...a,ref:n})});ce.displayName=ie;function k(e){return e?"open":"closed"}l(k,"getState");var le=T,ue=S,de=F,fe=I;const ve="_popoverContent_l4n2c_1",me={popoverContent:ve};function Pe({...e}){return s.jsx(le,{"data-slot":"popover",...e})}l(Pe,"Popover");function ge({...e}){return s.jsx(ue,{"data-slot":"popover-trigger",...e})}l(ge,"PopoverTrigger");function he({className:e,align:n="center",sideOffset:t=4,...a}){const o=G();return s.jsx(de,{container:o??void 0,children:s.jsx(fe,{"data-slot":"popover-content",align:n,sideOffset:t,className:L(me.popoverContent,e),...a})})}l(he,"PopoverContent");Pe.__docgenInfo={description:`The root wrapper that manages the open/close state of the popover.

This component should wrap \`PopoverTrigger\` and \`PopoverContent\`.
It supports both controlled and uncontrolled usage.

@component
@param {React.ComponentProps<typeof PopoverPrimitive.Root>} props - Props passed to Radix's \`Popover.Root\`.
@returns {JSX.Element}

@example
<Popover>
  <PopoverTrigger>Open</PopoverTrigger>
  <PopoverContent>Popover body</PopoverContent>
</Popover>`,methods:[],displayName:"Popover"};he.__docgenInfo={description:`The floating content element shown when the popover is open.

Positioned relative to the trigger or anchor, with optional alignment and offset.

Accessibility: Radix renders it with \`role="dialog"\`, which needs an accessible name.
Pass \`aria-label\` (short text) or \`aria-labelledby\` (id of a heading inside the content);
both are forwarded to the content element.

@component
@param {React.ComponentProps<typeof PopoverPrimitive.Content>} props - Popover content props.
@param {string} [props.aria-label] - Accessible name of the popover dialog.
@param {string} [props.aria-labelledby] - Id of the element that names the popover dialog.
@param {string} [props.className] - Optional class name(s) for styling.
@param {"start" | "center" | "end"} [props.align="center"] - Alignment relative to the trigger.
@param {number} [props.sideOffset=4] - Pixel offset between the trigger and content.
@returns {JSX.Element}

@example
<PopoverContent align="end" sideOffset={8} aria-label="Detalhes">
  <p>This is a popover!</p>
</PopoverContent>`,methods:[],displayName:"PopoverContent",props:{align:{defaultValue:{value:'"center"',computed:!1},required:!1},sideOffset:{defaultValue:{value:"4",computed:!1},required:!1}}};ge.__docgenInfo={description:`The interactive element that opens the popover when triggered (e.g. clicked).

Usually a button, icon, or other focusable element.

@component
@param {React.ComponentProps<typeof PopoverPrimitive.Trigger>} props - Props passed to Radix's \`Popover.Trigger\`.
@returns {JSX.Element}

@example
<PopoverTrigger>
  <Button>Toggle</Button>
</PopoverTrigger>`,methods:[],displayName:"PopoverTrigger"};export{Pe as P,ge as a,he as b};
