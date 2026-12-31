var ke=Object.defineProperty;var s=(t,n)=>ke(t,"name",{value:n,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{c as S}from"./clsx-DBe7CcG5.js";import{c as ve,M as Oe,a as qe,b as Ge,d as Le,e as Ae,f as We,g as De,h as Ue,i as Xe,j as Je,k as $e,l as Fe,m as Be,n as He,o as Ve,p as d}from"./menu.module-DKtuMraG.js";import{f as Qe,g as Ye}from"./portalContainer-G--ASSoU.js";import{C as ze}from"./chevron-right-CpL6gCZO.js";import{C as Ke}from"./check-zsCJ3mx7.js";import{C as Ze}from"./circle-3tYPEzNW.js";import{r as u}from"./index-BTKtewIM.js";import{c as P,d as F}from"./dom-D5clMmLg.js";import{c as en}from"./index-CVxSsH6X.js";import{P as nn}from"./index-DnXgWLmA.js";import{u as Pe}from"./index-7rdC2_fx.js";import{U as w,C as B}from"./user-CsFeBQJ_.js";import{S as U,U as tn,M as on,C as rn,T as an}from"./user-plus-4eUNsF-x.js";import{L as X}from"./log-out-BOnzklNd.js";import{M as sn}from"./mail-wPEcwW-q.js";import"./array-C4T5nVsL.js";import"./index-BKa2ZyKm.js";import"./index-Bnli3EYL.js";import"./index-Dpt15Cmv.js";import"./index-BbBQQHoS.js";import"./index-Yi2WvacX.js";import"./index-zmhDRtRR.js";import"./aria-hidden-CSB5n4lA.js";import"./index-DyE7fsaP.js";import"./index-DSo5zP-6.js";import"./index-CX8MsQtg.js";import"./index-cIs0y0zf.js";import"./index-CO05WqVn.js";import"./index-rGLrgXZg.js";import"./index-Dnsu9ash.js";import"./createLucideIcon-BG9rLDXY.js";var un=Object.defineProperty,x=s((t,n)=>un(t,"name",{value:n,configurable:!0}),"__name"),H="ContextMenu",[cn,Mt]=en(H,[ve]),p=ve(),[xn,V]=cn(H),ln=x(t=>{const{__scopeContextMenu:n,children:o,onOpenChange:r,open:a,dir:i,modal:m=!0}=t,C=u.useRef(!1),[l,h]=Pe({prop:a,defaultProp:!1,onChange:r,caller:H}),J=p(n),T=u.useRef(null);return u.useEffect(()=>{l||(T.current=null)},[l]),e.jsx(xn,{scope:n,open:l,onOpenChange:h,modal:m,hasInteractedRef:C,selectionRef:T,children:e.jsx(Ve,{...J,dir:i,open:l,onOpenChange:h,modal:m,children:o})})},"ContextMenu"),mn="ContextMenuTrigger",K=new WeakSet,dn=u.forwardRef(x(s(function(n,o){const{__scopeContextMenu:r,disabled:a=!1,...i}=n,m=V(mn,r),C=p(r),[l,h]=u.useState({x:0,y:0}),J=u.useMemo(()=>({current:{getBoundingClientRect:x(()=>DOMRect.fromRect({width:0,height:0,...l}),"getBoundingClientRect")}}),[l]),T=u.useRef(0),b=u.useCallback(()=>window.clearTimeout(T.current),[]),z=x(g=>{m.hasInteractedRef.current=!0,h({x:g.clientX,y:g.clientY}),m.onOpenChange(!0)},"handleOpen");return u.useEffect(()=>b,[b]),u.useEffect(()=>void(a&&b()),[a,b]),e.jsxs(e.Fragment,{children:[e.jsx(Oe,{...C,virtualRef:J}),e.jsx(nn.span,{"data-state":m.open?"open":"closed","data-disabled":a?"":void 0,...i,ref:o,style:{WebkitTouchCallout:"none",...n.style},onContextMenu:a?n.onContextMenu:P(n.onContextMenu,g=>{b(),m.selectionRef.current=_e(g.currentTarget),z(g),g.preventDefault()}),onPointerDown:a?n.onPointerDown:P(n.onPointerDown,y(g=>{b(),m.open&&m.onOpenChange(!1),!K.has(g.nativeEvent)&&(K.add(g.nativeEvent),T.current=window.setTimeout(()=>z(g),700))})),onPointerMove:a?n.onPointerMove:P(n.onPointerMove,y(b)),onPointerCancel:a?n.onPointerCancel:P(n.onPointerCancel,y(b)),onPointerUp:a?n.onPointerUp:P(n.onPointerUp,y(b))})]})},"ContextMenuTrigger2"),"ContextMenuTrigger")),pn=x(t=>{const{__scopeContextMenu:n,...o}=t,r=p(n);return e.jsx(qe,{...r,...o})},"ContextMenuPortal"),Cn="ContextMenuContent",Mn=u.forwardRef(x(s(function(n,o){const{__scopeContextMenu:r,...a}=n,i=V(Cn,r),m=p(r),C=u.useRef(!1);return u.useEffect(()=>{i.open&&(C.current=!1)},[i.open]),e.jsx(Ge,{...m,side:"right",sideOffset:2,align:"start",...a,ref:o,...Q(a,i.selectionRef),onCloseAutoFocus:s(l=>{var h;(h=n.onCloseAutoFocus)==null||h.call(n,l),!l.defaultPrevented&&C.current&&l.preventDefault(),C.current=!1},"onCloseAutoFocus"),onInteractOutside:s(l=>{var h;(h=n.onInteractOutside)==null||h.call(n,l),!l.defaultPrevented&&!i.modal&&(C.current=!0)},"onInteractOutside"),style:{...n.style,"--radix-context-menu-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-context-menu-content-available-width":"var(--radix-popper-available-width)","--radix-context-menu-content-available-height":"var(--radix-popper-available-height)","--radix-context-menu-trigger-width":"var(--radix-popper-anchor-width)","--radix-context-menu-trigger-height":"var(--radix-popper-anchor-height)"}})},"ContextMenuContent2"),"ContextMenuContent")),hn=u.forwardRef(x(s(function(n,o){const{__scopeContextMenu:r,...a}=n,i=p(r);return e.jsx(We,{...i,...a,ref:o})},"ContextMenuGroup2"),"ContextMenuGroup")),gn=u.forwardRef(x(s(function(n,o){const{__scopeContextMenu:r,...a}=n,i=p(r);return e.jsx(Le,{...i,...a,ref:o})},"ContextMenuLabel2"),"ContextMenuLabel")),fn=u.forwardRef(x(s(function(n,o){const{__scopeContextMenu:r,...a}=n,i=p(r);return e.jsx(De,{...i,...a,ref:o})},"ContextMenuItem2"),"ContextMenuItem")),bn=u.forwardRef(x(s(function(n,o){const{__scopeContextMenu:r,...a}=n,i=p(r);return e.jsx($e,{...i,...a,ref:o})},"ContextMenuCheckboxItem2"),"ContextMenuCheckboxItem")),Sn=u.forwardRef(x(s(function(n,o){const{__scopeContextMenu:r,...a}=n,i=p(r);return e.jsx(Be,{...i,...a,ref:o})},"ContextMenuRadioGroup2"),"ContextMenuRadioGroup")),jn=u.forwardRef(x(s(function(n,o){const{__scopeContextMenu:r,...a}=n,i=p(r);return e.jsx(He,{...i,...a,ref:o})},"ContextMenuRadioItem2"),"ContextMenuRadioItem")),Re=u.forwardRef(x(s(function(n,o){const{__scopeContextMenu:r,...a}=n,i=p(r);return e.jsx(Fe,{...i,...a,ref:o})},"ContextMenuItemIndicator2"),"ContextMenuItemIndicator")),In=u.forwardRef(x(s(function(n,o){const{__scopeContextMenu:r,...a}=n,i=p(r);return e.jsx(Ae,{...i,...a,ref:o})},"ContextMenuSeparator2"),"ContextMenuSeparator")),vn="ContextMenuSub",Pn=x(t=>{const{__scopeContextMenu:n,children:o,onOpenChange:r,open:a,defaultOpen:i}=t,m=p(n),[C,l]=Pe({prop:a,defaultProp:i??!1,onChange:r,caller:vn});return e.jsx(Ue,{...m,open:C,onOpenChange:l,children:o})},"ContextMenuSub"),Rn=u.forwardRef(x(s(function(n,o){const{__scopeContextMenu:r,...a}=n,i=p(r);return e.jsx(Xe,{...i,...a,ref:o})},"ContextMenuSubTrigger2"),"ContextMenuSubTrigger")),_n="ContextMenuSubContent",Tn=u.forwardRef(x(s(function(n,o){const{__scopeContextMenu:r,...a}=n,i=p(r),m=V(_n,r);return e.jsx(Je,{...i,...a,...Q(a,m.selectionRef),ref:o,style:{...n.style,"--radix-context-menu-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-context-menu-content-available-width":"var(--radix-popper-available-width)","--radix-context-menu-content-available-height":"var(--radix-popper-available-height)","--radix-context-menu-trigger-width":"var(--radix-popper-anchor-width)","--radix-context-menu-trigger-height":"var(--radix-popper-anchor-height)"}})},"ContextMenuSubContent2"),"ContextMenuSubContent"));function Q(t,n){return{onFocusCapture:P(t.onFocusCapture,o=>{o.target.matches('[role="menu"], [role^="menuitem"]')&&o.target.closest("[data-radix-menu-content]")===o.currentTarget&&Te(F(o.target),n.current)}),onMouseDown:P(t.onMouseDown,o=>{const r=o.target;if(o.button!==0||!n.current||r.closest("[data-radix-menu-content]")!==o.currentTarget)return;const a=r.closest("[tabindex], button, a[href], input, textarea, select, [contenteditable]");a!=null&&a.matches('[role^="menuitem"]')&&o.preventDefault()})}}s(Q,"getSelectionHandlers");x(Q,"getSelectionHandlers");function _e(t){const n=F(t).getSelection();if(!n||n.isCollapsed||n.rangeCount!==1)return null;const o=n.getRangeAt(0);if(!t.contains(o.commonAncestorContainer))return null;const r=n.anchorNode===o.endContainer&&n.anchorOffset===o.endOffset;return{range:o.cloneRange(),backwards:r}}s(_e,"getTriggerSelection");x(_e,"getTriggerSelection");function Te(t,n){if(!n)return;const{range:o,backwards:r}=n,a=t.getSelection();if(!(a!=null&&a.isCollapsed)||o.collapsed||!o.commonAncestorContainer.isConnected||F(o.commonAncestorContainer)!==t)return;const{startContainer:i,startOffset:m,endContainer:C,endOffset:l}=o;$(i)||$(C)||(r?a.setBaseAndExtent(C,l,i,m):a.setBaseAndExtent(i,m,C,l))}s(Te,"restoreTriggerSelection");x(Te,"restoreTriggerSelection");function $(t){const n=t.nodeType===1?t:t.parentElement;return n==null?void 0:n.isContentEditable}s($,"isInEditingHost");x($,"isInEditingHost");function y(t){return n=>n.pointerType!=="mouse"?t(n):void 0}s(y,"whenTouchOrPen");x(y,"whenTouchOrPen");function j({...t}){return e.jsx(ln,{"data-slot":"context-menu",...t})}s(j,"ContextMenu");function I({...t}){return e.jsx(dn,{"data-slot":"context-menu-trigger",...t})}s(I,"ContextMenuTrigger");function v({className:t,...n}){const o=Qe();return e.jsx(pn,{container:o??void 0,children:e.jsx(Mn,{"data-slot":"context-menu-content",className:S(d.content,t),...n})})}s(v,"ContextMenuContent");function Y({...t}){return e.jsx(hn,{"data-slot":"context-menu-group",...t})}s(Y,"ContextMenuGroup");function c({className:t,inset:n,variant:o="default",...r}){return e.jsx(fn,{"data-slot":"context-menu-item","data-inset":n,"data-variant":o,className:S(d.item,t),...r})}s(c,"ContextMenuItem");function W({className:t,children:n,checked:o,inset:r,...a}){return e.jsxs(bn,{"data-slot":"context-menu-checkbox-item","data-inset":r,className:S(d.item,d.indicatorItem,t),checked:o,...a,children:[e.jsx("span",{className:d.indicator,"data-slot":"context-menu-checkbox-item-indicator",children:e.jsx(Re,{children:e.jsx(Ke,{})})}),n]})}s(W,"ContextMenuCheckboxItem");function ye({...t}){return e.jsx(Sn,{"data-slot":"context-menu-radio-group",...t})}s(ye,"ContextMenuRadioGroup");function D({className:t,children:n,inset:o,...r}){return e.jsxs(jn,{"data-slot":"context-menu-radio-item","data-inset":o,className:S(d.item,d.indicatorItem,t),...r,children:[e.jsx("span",{className:d.indicator,"data-slot":"context-menu-radio-item-indicator",children:e.jsx(Re,{children:e.jsx(Ze,{className:d.radioDot})})}),n]})}s(D,"ContextMenuRadioItem");function R({className:t,inset:n,...o}){return e.jsx(gn,{"data-slot":"context-menu-label","data-inset":n,className:S(d.label,t),...o})}s(R,"ContextMenuLabel");function M({className:t,...n}){return e.jsx(In,{"data-slot":"context-menu-separator",className:S(d.separator,t),...n})}s(M,"ContextMenuSeparator");function _({className:t,...n}){return e.jsx("span",{"data-slot":"context-menu-shortcut",className:S(d.shortcut,t),...n})}s(_,"ContextMenuShortcut");function we({...t}){return e.jsx(Pn,{"data-slot":"context-menu-sub",...t})}s(we,"ContextMenuSub");function Ne({className:t,inset:n,children:o,...r}){return e.jsxs(Rn,{"data-slot":"context-menu-sub-trigger","data-inset":n,className:S(d.item,d.subTrigger,t),...r,children:[o,e.jsx(ze,{className:d.chevron})]})}s(Ne,"ContextMenuSubTrigger");function Ee({className:t,...n}){return e.jsx(Tn,{"data-slot":"context-menu-sub-content",className:S(d.content,d.subContent,t),...n})}s(Ee,"ContextMenuSubContent");j.__docgenInfo={description:`Root component for the context menu system.

Provides context and accessibility bindings for the menu. Must wrap
\`ContextMenuTrigger\` and \`ContextMenuContent\`.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.Root>} props - Props passed to Radix's \`ContextMenu.Root\`.
@returns {JSX.Element}

@example
<ContextMenu>
  <ContextMenuTrigger>Clique com o botão direito</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Item</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,methods:[],displayName:"ContextMenu"};W.__docgenInfo={description:`A checkable menu item that toggles between checked and unchecked states.

Displays a \`CheckIcon\` indicator when checked.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.CheckboxItem>} props - CheckboxItem props.
@param {string} [props.className] - Optional additional class names.
@param {boolean} [props.checked] - The controlled checked state.
@param {boolean} [props.inset] - When true, adds left padding to align with inset items.
@returns {JSX.Element}

@example
<ContextMenuCheckboxItem checked={showStatus} onCheckedChange={setShowStatus}>
  Exibir status
</ContextMenuCheckboxItem>`,methods:[],displayName:"ContextMenuCheckboxItem",props:{inset:{required:!1,tsType:{name:"boolean"},description:""}}};v.__docgenInfo={description:`The floating menu panel rendered in a portal at the cursor position.

Automatically handles positioning and plays open/close animations.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.Content>} props - Content props.
@param {string} [props.className] - Optional additional class names.
@returns {JSX.Element}

@example
<ContextMenuContent>
  <ContextMenuItem>Item</ContextMenuItem>
</ContextMenuContent>`,methods:[],displayName:"ContextMenuContent"};Y.__docgenInfo={description:`Groups related menu items together.

Has no visual styling by default — use \`ContextMenuLabel\` to add a heading.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.Group>} props - Group props.
@returns {JSX.Element}

@example
<ContextMenuGroup>
  <ContextMenuLabel>Conta</ContextMenuLabel>
  <ContextMenuItem>Perfil</ContextMenuItem>
</ContextMenuGroup>`,methods:[],displayName:"ContextMenuGroup"};c.__docgenInfo={description:`An interactive item within the context menu.

Supports an optional \`inset\` layout and a \`destructive\` variant for dangerous actions.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.Item>} props - Item props.
@param {string} [props.className] - Optional additional class names.
@param {boolean} [props.inset] - When true, adds left padding to align with indented items.
@param {"default" | "destructive"} [props.variant="default"] - Visual variant.
@returns {JSX.Element}

@example
<ContextMenuItem>
  <UserIcon />
  Perfil
</ContextMenuItem>

@example
<ContextMenuItem variant="destructive">
  <TrashIcon />
  Excluir
</ContextMenuItem>`,methods:[],displayName:"ContextMenuItem",props:{inset:{required:!1,tsType:{name:"boolean"},description:""},variant:{required:!1,tsType:{name:"union",raw:'"default" | "destructive"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"destructive"'}]},description:"",defaultValue:{value:'"default"',computed:!1}}}};R.__docgenInfo={description:`A non-interactive label for a group of menu items.

Supports the same \`inset\` layout as \`ContextMenuItem\`.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.Label>} props - Label props.
@param {string} [props.className] - Optional additional class names.
@param {boolean} [props.inset] - When true, adds left padding to align with inset items.
@returns {JSX.Element}

@example
<ContextMenuLabel>Minha Conta</ContextMenuLabel>`,methods:[],displayName:"ContextMenuLabel",props:{inset:{required:!1,tsType:{name:"boolean"},description:""}}};ye.__docgenInfo={description:`Groups radio items to allow single selection within the context menu.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.RadioGroup>} props - RadioGroup props.
@returns {JSX.Element}

@example
<ContextMenuRadioGroup value={position} onValueChange={setPosition}>
  <ContextMenuRadioItem value="top">Topo</ContextMenuRadioItem>
  <ContextMenuRadioItem value="bottom">Base</ContextMenuRadioItem>
</ContextMenuRadioGroup>`,methods:[],displayName:"ContextMenuRadioGroup"};D.__docgenInfo={description:`A radio-style menu item that belongs to a \`ContextMenuRadioGroup\`.

Displays a filled \`CircleIcon\` indicator (left side) when selected.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.RadioItem>} props - RadioItem props.
@param {string} [props.className] - Optional additional class names.
@param {boolean} [props.inset] - When true, adds left padding to align with inset items.
@returns {JSX.Element}

@example
<ContextMenuRadioItem value="light">Claro</ContextMenuRadioItem>`,methods:[],displayName:"ContextMenuRadioItem",props:{inset:{required:!1,tsType:{name:"boolean"},description:""}}};M.__docgenInfo={description:`A visual separator line between groups of menu items.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.Separator>} props - Separator props.
@param {string} [props.className] - Optional additional class names.
@returns {JSX.Element}

@example
<ContextMenuSeparator />`,methods:[],displayName:"ContextMenuSeparator"};_.__docgenInfo={description:`Displays a keyboard shortcut hint aligned to the right of a menu item.

Must be placed inside a \`ContextMenuItem\`.

@component
@param {React.ComponentProps<"span">} props - Standard span props.
@param {string} [props.className] - Optional additional class names.
@returns {JSX.Element}

@example
<ContextMenuItem>
  Perfil
  <ContextMenuShortcut>⇧⌘P</ContextMenuShortcut>
</ContextMenuItem>`,methods:[],displayName:"ContextMenuShortcut"};we.__docgenInfo={description:`Root component for a nested sub-menu within the context menu.

Must wrap \`ContextMenuSubTrigger\` and \`ContextMenuSubContent\`.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.Sub>} props - Sub props.
@returns {JSX.Element}

@example
<ContextMenuSub>
  <ContextMenuSubTrigger>Mais opções</ContextMenuSubTrigger>
  <ContextMenuSubContent>
    <ContextMenuItem>Opção A</ContextMenuItem>
  </ContextMenuSubContent>
</ContextMenuSub>`,methods:[],displayName:"ContextMenuSub"};Ee.__docgenInfo={description:`The content panel for a nested sub-menu.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.SubContent>} props - SubContent props.
@param {string} [props.className] - Optional additional class names.
@returns {JSX.Element}

@example
<ContextMenuSubContent>
  <ContextMenuItem>Opção A</ContextMenuItem>
</ContextMenuSubContent>`,methods:[],displayName:"ContextMenuSubContent"};Ne.__docgenInfo={description:`The trigger item that opens a sub-menu when focused or hovered.

Renders a \`ChevronRightIcon\` on the right side to indicate the sub-menu.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.SubTrigger>} props - SubTrigger props.
@param {string} [props.className] - Optional additional class names.
@param {boolean} [props.inset] - When true, adds left padding to align with inset items.
@returns {JSX.Element}

@example
<ContextMenuSubTrigger>Mais opções</ContextMenuSubTrigger>`,methods:[],displayName:"ContextMenuSubTrigger",props:{inset:{required:!1,tsType:{name:"boolean"},description:""}}};I.__docgenInfo={description:`The area that listens for right-click events to open the context menu.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.Trigger>} props - Trigger props.
@returns {JSX.Element}

@example
<ContextMenuTrigger>
  <div>Clique com o botão direito aqui</div>
</ContextMenuTrigger>`,methods:[],displayName:"ContextMenuTrigger"};const yn="_wrapper_4uq3b_1",wn="_dark_4uq3b_7",Nn="_light_4uq3b_8",En="_trigger_4uq3b_26",f={wrapper:yn,dark:wn,light:Nn,trigger:En},Z=s(({theme:t,children:n})=>{const[o,r]=u.useState(null);return e.jsx(Ye,{value:o,children:e.jsx("div",{ref:r,className:f[t],children:n})})},"ThemePanel"),kn=s(t=>e.jsxs("div",{className:f.wrapper,children:[e.jsx(Z,{theme:"dark",children:e.jsx(t,{})}),e.jsx(Z,{theme:"light",children:e.jsx(t,{})})]}),"ContextMenuDecorator"),On=s(()=>e.jsxs(j,{children:[e.jsx(I,{className:f.trigger,children:"Clique com o botão direito"}),e.jsxs(v,{children:[e.jsx(R,{children:"Minha Conta"}),e.jsx(M,{}),e.jsxs(Y,{children:[e.jsxs(c,{children:[e.jsx(w,{}),"Perfil"]}),e.jsxs(c,{children:[e.jsx(B,{}),"Faturamento"]}),e.jsxs(c,{children:[e.jsx(U,{}),"Configurações"]})]}),e.jsx(M,{}),e.jsxs(c,{children:[e.jsx(X,{}),"Sair"]})]})]}),"ContextMenuExample"),ht={title:"Components/general/ContextMenu",component:On,tags:["autodocs"],decorators:[kn]},N={},E={render:s(()=>e.jsxs(j,{children:[e.jsx(I,{className:f.trigger,children:"Clique com o botão direito"}),e.jsxs(v,{children:[e.jsx(R,{inset:!0,children:"Minha Conta"}),e.jsx(M,{}),e.jsx(c,{inset:!0,children:"Perfil"}),e.jsx(c,{inset:!0,children:"Faturamento"}),e.jsx(c,{inset:!0,children:"Configurações"}),e.jsx(M,{}),e.jsx(c,{inset:!0,children:"Sair"})]})]}),"render")},k={render:s(()=>e.jsxs(j,{children:[e.jsx(I,{className:f.trigger,children:"Clique com o botão direito"}),e.jsxs(v,{children:[e.jsxs(Y,{children:[e.jsxs(c,{children:[e.jsx(w,{}),"Perfil"]}),e.jsxs(we,{children:[e.jsxs(Ne,{children:[e.jsx(tn,{}),"Convidar usuários"]}),e.jsxs(Ee,{children:[e.jsxs(c,{children:[e.jsx(sn,{}),"Por e-mail"]}),e.jsxs(c,{children:[e.jsx(on,{}),"Por mensagem"]}),e.jsx(M,{}),e.jsxs(c,{children:[e.jsx(rn,{}),"Mais opções"]})]})]})]}),e.jsx(M,{}),e.jsxs(c,{children:[e.jsx(X,{}),"Sair"]})]})]}),"render")},O={render:s(()=>e.jsxs(j,{children:[e.jsx(I,{className:f.trigger,children:"Clique com o botão direito"}),e.jsxs(v,{children:[e.jsxs(c,{children:[e.jsx(w,{}),"Perfil",e.jsx(_,{children:"⇧⌘P"})]}),e.jsxs(c,{children:[e.jsx(B,{}),"Faturamento",e.jsx(_,{children:"⌘B"})]}),e.jsxs(c,{children:[e.jsx(U,{}),"Configurações",e.jsx(_,{children:"⌘S"})]}),e.jsx(M,{}),e.jsxs(c,{children:[e.jsx(X,{}),"Sair",e.jsx(_,{children:"⇧⌘Q"})]})]})]}),"render")},qn=s(()=>{const[t,n]=u.useState(!0),[o,r]=u.useState(!1),[a,i]=u.useState(!0);return e.jsxs(j,{children:[e.jsx(I,{className:f.trigger,children:"Clique com o botão direito"}),e.jsxs(v,{children:[e.jsx(R,{children:"Visibilidade"}),e.jsx(M,{}),e.jsx(W,{checked:t,onCheckedChange:n,children:"Exibir status"}),e.jsx(W,{checked:o,onCheckedChange:r,children:"Exibir painel lateral"}),e.jsx(W,{checked:a,onCheckedChange:i,children:"Exibir atividade recente"})]})]})},"CheckboxExample"),q={render:s(()=>e.jsx(qn,{}),"render")},Gn=s(()=>{const[t,n]=u.useState("system");return e.jsxs(j,{children:[e.jsx(I,{className:f.trigger,children:"Clique com o botão direito"}),e.jsxs(v,{children:[e.jsx(R,{children:"Tema"}),e.jsx(M,{}),e.jsxs(ye,{value:t,onValueChange:n,children:[e.jsx(D,{value:"light",children:"Claro"}),e.jsx(D,{value:"dark",children:"Escuro"}),e.jsx(D,{value:"system",children:"Sistema"})]})]})]})},"RadioExample"),G={render:s(()=>e.jsx(Gn,{}),"render")},L={render:s(()=>e.jsxs(j,{children:[e.jsx(I,{className:f.trigger,children:"Clique com o botão direito"}),e.jsxs(v,{children:[e.jsx(R,{children:"Conta"}),e.jsx(M,{}),e.jsxs(c,{children:[e.jsx(w,{}),"Perfil"]}),e.jsxs(c,{children:[e.jsx(U,{}),"Configurações"]}),e.jsx(M,{}),e.jsxs(c,{variant:"destructive",children:[e.jsx(an,{}),"Excluir conta"]})]})]}),"render")},A={render:s(()=>e.jsxs(j,{children:[e.jsx(I,{className:f.trigger,children:"Clique com o botão direito"}),e.jsxs(v,{children:[e.jsx(R,{children:"Conta"}),e.jsx(M,{}),e.jsxs(c,{children:[e.jsx(w,{}),"Perfil"]}),e.jsxs(c,{disabled:!0,children:[e.jsx(B,{}),"Faturamento",e.jsx(_,{children:"⌘B"})]}),e.jsxs(c,{disabled:!0,children:[e.jsx(U,{}),"Configurações"]}),e.jsx(M,{}),e.jsxs(c,{children:[e.jsx(X,{}),"Sair"]})]})]}),"render")};var ee,ne,te;N.parameters={...N.parameters,docs:{...(ee=N.parameters)==null?void 0:ee.docs,source:{originalSource:"{}",...(te=(ne=N.parameters)==null?void 0:ne.docs)==null?void 0:te.source}}};var oe,re,ae;E.parameters={...E.parameters,docs:{...(oe=E.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  render: () => <ContextMenu>
      <ContextMenuTrigger className={styles.trigger}>
        Clique com o botão direito
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel inset>Minha Conta</ContextMenuLabel>
        <ContextMenuSeparator />
        <ContextMenuItem inset>Perfil</ContextMenuItem>
        <ContextMenuItem inset>Faturamento</ContextMenuItem>
        <ContextMenuItem inset>Configurações</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem inset>Sair</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
}`,...(ae=(re=E.parameters)==null?void 0:re.docs)==null?void 0:ae.source}}};var se,ie,ue;k.parameters={...k.parameters,docs:{...(se=k.parameters)==null?void 0:se.docs,source:{originalSource:`{
  render: () => <ContextMenu>
      <ContextMenuTrigger className={styles.trigger}>
        Clique com o botão direito
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuItem>
            <UserIcon />
            Perfil
          </ContextMenuItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger>
              <UserPlusIcon />
              Convidar usuários
            </ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem>
                <MailIcon />
                Por e-mail
              </ContextMenuItem>
              <ContextMenuItem>
                <MessageSquareIcon />
                Por mensagem
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem>
                <PlusCircleIcon />
                Mais opções
              </ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuItem>
          <LogOutIcon />
          Sair
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
}`,...(ue=(ie=k.parameters)==null?void 0:ie.docs)==null?void 0:ue.source}}};var ce,xe,le;O.parameters={...O.parameters,docs:{...(ce=O.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  render: () => <ContextMenu>
      <ContextMenuTrigger className={styles.trigger}>
        Clique com o botão direito
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <UserIcon />
          Perfil
          <ContextMenuShortcut>⇧⌘P</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <CreditCardIcon />
          Faturamento
          <ContextMenuShortcut>⌘B</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Settings2Icon />
          Configurações
          <ContextMenuShortcut>⌘S</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>
          <LogOutIcon />
          Sair
          <ContextMenuShortcut>⇧⌘Q</ContextMenuShortcut>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
}`,...(le=(xe=O.parameters)==null?void 0:xe.docs)==null?void 0:le.source}}};var me,de,pe;q.parameters={...q.parameters,docs:{...(me=q.parameters)==null?void 0:me.docs,source:{originalSource:`{
  render: () => <CheckboxExample />
}`,...(pe=(de=q.parameters)==null?void 0:de.docs)==null?void 0:pe.source}}};var Ce,Me,he;G.parameters={...G.parameters,docs:{...(Ce=G.parameters)==null?void 0:Ce.docs,source:{originalSource:`{
  render: () => <RadioExample />
}`,...(he=(Me=G.parameters)==null?void 0:Me.docs)==null?void 0:he.source}}};var ge,fe,be;L.parameters={...L.parameters,docs:{...(ge=L.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  render: () => <ContextMenu>
      <ContextMenuTrigger className={styles.trigger}>
        Clique com o botão direito
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel>Conta</ContextMenuLabel>
        <ContextMenuSeparator />
        <ContextMenuItem>
          <UserIcon />
          Perfil
        </ContextMenuItem>
        <ContextMenuItem>
          <Settings2Icon />
          Configurações
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">
          <TrashIcon />
          Excluir conta
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
}`,...(be=(fe=L.parameters)==null?void 0:fe.docs)==null?void 0:be.source}}};var Se,je,Ie;A.parameters={...A.parameters,docs:{...(Se=A.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  render: () => <ContextMenu>
      <ContextMenuTrigger className={styles.trigger}>
        Clique com o botão direito
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel>Conta</ContextMenuLabel>
        <ContextMenuSeparator />
        <ContextMenuItem>
          <UserIcon />
          Perfil
        </ContextMenuItem>
        <ContextMenuItem disabled>
          <CreditCardIcon />
          Faturamento
          <ContextMenuShortcut>⌘B</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem disabled>
          <Settings2Icon />
          Configurações
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>
          <LogOutIcon />
          Sair
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
}`,...(Ie=(je=A.parameters)==null?void 0:je.docs)==null?void 0:Ie.source}}};const gt=["Default","WithInset","WithSubMenu","WithShortcuts","WithCheckboxItems","WithRadioItems","WithDestructive","WithDisabledItems"];export{N as Default,q as WithCheckboxItems,L as WithDestructive,A as WithDisabledItems,E as WithInset,G as WithRadioItems,O as WithShortcuts,k as WithSubMenu,gt as __namedExportsOrder,ht as default};
