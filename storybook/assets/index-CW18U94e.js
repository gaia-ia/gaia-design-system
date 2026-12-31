var P=Object.defineProperty;var s=(e,n)=>P(e,"name",{value:n,configurable:!0});import{j as t}from"./jsx-runtime-CI4hjjks.js";import{c as M}from"./clsx-DBe7CcG5.js";import{c as v,M as y,a as T,b as j,d as N,e as k,f as O,g as E,h as G,i as A,j as J,k as L,l as X,m as $,n as q,o as W,p as i}from"./menu.module-DKtuMraG.js";import{f as K}from"./portalContainer-G--ASSoU.js";import{C as V}from"./chevron-right-CpL6gCZO.js";import{C as F}from"./check-zsCJ3mx7.js";import{C as H}from"./circle-3tYPEzNW.js";import{r as m}from"./index-BTKtewIM.js";import{c as h}from"./dom-D5clMmLg.js";import{u as U}from"./index-BKa2ZyKm.js";import{c as B}from"./index-CVxSsH6X.js";import{u as S}from"./index-7rdC2_fx.js";import{P as z}from"./index-DnXgWLmA.js";import{u as C}from"./index-DyE7fsaP.js";var Q=Object.defineProperty,c=s((e,n)=>Q(e,"name",{value:n,configurable:!0}),"__name"),b="DropdownMenu",[Y,Fn]=B(b,[v]),l=v(),[Z,R]=Y(b),nn=c(e=>{const{__scopeDropdownMenu:n,children:o,dir:r,open:a,defaultOpen:p,onOpenChange:u,modal:w=!0}=e,f=l(n),d=m.useRef(null),[D,g]=S({prop:a,defaultProp:p??!1,onChange:u,caller:b});return t.jsx(Z,{scope:n,triggerId:C(),triggerRef:d,contentId:C(),open:D,onOpenChange:g,onOpenToggle:m.useCallback(()=>g(x=>!x),[g]),modal:w,children:t.jsx(W,{...f,open:D,onOpenChange:g,dir:r,modal:w,children:o})})},"DropdownMenu"),en="DropdownMenuTrigger",on=m.forwardRef(c(s(function(n,o){const{__scopeDropdownMenu:r,disabled:a=!1,...p}=n,u=R(en,r),w=l(r),f=U(o,u.triggerRef);return t.jsx(y,{asChild:!0,...w,children:t.jsx(z.button,{type:"button",id:u.triggerId,"aria-haspopup":"menu","aria-expanded":u.open,"aria-controls":u.open?u.contentId:void 0,"data-state":u.open?"open":"closed","data-disabled":a?"":void 0,disabled:a,...p,ref:f,onPointerDown:h(n.onPointerDown,d=>{!a&&d.button===0&&d.ctrlKey===!1&&(u.onOpenToggle(),u.open||d.preventDefault())}),onKeyDown:h(n.onKeyDown,d=>{a||(["Enter"," "].includes(d.key)&&u.onOpenToggle(),d.key==="ArrowDown"&&u.onOpenChange(!0),["Enter"," ","ArrowDown"].includes(d.key)&&d.preventDefault())})})})},"DropdownMenuTrigger2"),"DropdownMenuTrigger")),rn=c(e=>{const{__scopeDropdownMenu:n,...o}=e,r=l(n);return t.jsx(T,{...r,...o})},"DropdownMenuPortal"),tn="DropdownMenuContent",an=m.forwardRef(c(s(function(n,o){const{__scopeDropdownMenu:r,...a}=n,p=R(tn,r),u=l(r),w=m.useRef(!1);return m.useEffect(()=>{p.open&&(w.current=!1)},[p.open]),t.jsx(j,{id:p.contentId,"aria-labelledby":p.triggerId,...u,...a,ref:o,onCloseAutoFocus:h(n.onCloseAutoFocus,f=>{var d;w.current||(d=p.triggerRef.current)==null||d.focus(),w.current=!1,f.preventDefault()}),onInteractOutside:h(n.onInteractOutside,f=>{var I;const d=f.detail.originalEvent,D=d.button===0&&d.ctrlKey===!0,g=d.button===2||D;if(d.type==="pointerdown"&&d.button===0&&d.ctrlKey===!1&&((I=p.triggerRef.current)==null?void 0:I.contains(f.target))){f.preventDefault();return}(!p.modal||g)&&(w.current=!0)}),style:{...n.style,"--radix-dropdown-menu-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-dropdown-menu-content-available-width":"var(--radix-popper-available-width)","--radix-dropdown-menu-content-available-height":"var(--radix-popper-available-height)","--radix-dropdown-menu-trigger-width":"var(--radix-popper-anchor-width)","--radix-dropdown-menu-trigger-height":"var(--radix-popper-anchor-height)"}})},"DropdownMenuContent2"),"DropdownMenuContent")),pn=m.forwardRef(c(s(function(n,o){const{__scopeDropdownMenu:r,...a}=n,p=l(r);return t.jsx(O,{...p,...a,ref:o})},"DropdownMenuGroup2"),"DropdownMenuGroup")),sn=m.forwardRef(c(s(function(n,o){const{__scopeDropdownMenu:r,...a}=n,p=l(r);return t.jsx(N,{...p,...a,ref:o})},"DropdownMenuLabel2"),"DropdownMenuLabel")),dn=m.forwardRef(c(s(function(n,o){const{__scopeDropdownMenu:r,...a}=n,p=l(r);return t.jsx(E,{...p,...a,ref:o})},"DropdownMenuItem2"),"DropdownMenuItem")),un=m.forwardRef(c(s(function(n,o){const{__scopeDropdownMenu:r,...a}=n,p=l(r);return t.jsx(L,{...p,...a,ref:o})},"DropdownMenuCheckboxItem2"),"DropdownMenuCheckboxItem")),mn=m.forwardRef(c(s(function(n,o){const{__scopeDropdownMenu:r,...a}=n,p=l(r);return t.jsx($,{...p,...a,ref:o})},"DropdownMenuRadioGroup2"),"DropdownMenuRadioGroup")),cn=m.forwardRef(c(s(function(n,o){const{__scopeDropdownMenu:r,...a}=n,p=l(r);return t.jsx(q,{...p,...a,ref:o})},"DropdownMenuRadioItem2"),"DropdownMenuRadioItem")),_=m.forwardRef(c(s(function(n,o){const{__scopeDropdownMenu:r,...a}=n,p=l(r);return t.jsx(X,{...p,...a,ref:o})},"DropdownMenuItemIndicator2"),"DropdownMenuItemIndicator")),ln=m.forwardRef(c(s(function(n,o){const{__scopeDropdownMenu:r,...a}=n,p=l(r);return t.jsx(k,{...p,...a,ref:o})},"DropdownMenuSeparator2"),"DropdownMenuSeparator")),wn=c(e=>{const{__scopeDropdownMenu:n,children:o,open:r,onOpenChange:a,defaultOpen:p}=e,u=l(n),[w,f]=S({prop:r,defaultProp:p??!1,onChange:a,caller:"DropdownMenuSub"});return t.jsx(G,{...u,open:w,onOpenChange:f,children:o})},"DropdownMenuSub"),fn=m.forwardRef(c(s(function(n,o){const{__scopeDropdownMenu:r,...a}=n,p=l(r);return t.jsx(A,{...p,...a,ref:o})},"DropdownMenuSubTrigger2"),"DropdownMenuSubTrigger")),Mn=m.forwardRef(c(s(function(n,o){const{__scopeDropdownMenu:r,...a}=n,p=l(r);return t.jsx(J,{...p,...a,ref:o,style:{...n.style,"--radix-dropdown-menu-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-dropdown-menu-content-available-width":"var(--radix-popper-available-width)","--radix-dropdown-menu-content-available-height":"var(--radix-popper-available-height)","--radix-dropdown-menu-trigger-width":"var(--radix-popper-anchor-width)","--radix-dropdown-menu-trigger-height":"var(--radix-popper-anchor-height)"}})},"DropdownMenuSubContent2"),"DropdownMenuSubContent"));function gn({...e}){return t.jsx(nn,{"data-slot":"dropdown-menu",...e})}s(gn,"DropdownMenu");function Dn({...e}){return t.jsx(on,{"data-slot":"dropdown-menu-trigger",...e})}s(Dn,"DropdownMenuTrigger");function hn({className:e,align:n="start",sideOffset:o=4,...r}){const a=K();return t.jsx(rn,{container:a??void 0,children:t.jsx(an,{"data-slot":"dropdown-menu-content",sideOffset:o,align:n,className:M(i.content,e),...r})})}s(hn,"DropdownMenuContent");function bn({...e}){return t.jsx(pn,{"data-slot":"dropdown-menu-group",...e})}s(bn,"DropdownMenuGroup");function xn({className:e,inset:n,variant:o="default",...r}){return t.jsx(dn,{"data-slot":"dropdown-menu-item","data-inset":n,"data-variant":o,className:M(i.item,e),...r})}s(xn,"DropdownMenuItem");function In({className:e,children:n,checked:o,inset:r,...a}){return t.jsxs(un,{"data-slot":"dropdown-menu-checkbox-item","data-inset":r,className:M(i.item,i.indicatorItem,e),checked:o,...a,children:[t.jsx("span",{className:i.indicator,"data-slot":"dropdown-menu-checkbox-item-indicator",children:t.jsx(_,{children:t.jsx(F,{})})}),n]})}s(In,"DropdownMenuCheckboxItem");function Cn({...e}){return t.jsx(mn,{"data-slot":"dropdown-menu-radio-group",...e})}s(Cn,"DropdownMenuRadioGroup");function vn({className:e,children:n,inset:o,...r}){return t.jsxs(cn,{"data-slot":"dropdown-menu-radio-item","data-inset":o,className:M(i.item,i.indicatorItem,e),...r,children:[t.jsx("span",{className:i.indicator,"data-slot":"dropdown-menu-radio-item-indicator",children:t.jsx(_,{children:t.jsx(H,{className:i.radioDot})})}),n]})}s(vn,"DropdownMenuRadioItem");function Sn({className:e,inset:n,...o}){return t.jsx(sn,{"data-slot":"dropdown-menu-label","data-inset":n,className:M(i.label,e),...o})}s(Sn,"DropdownMenuLabel");function Rn({className:e,...n}){return t.jsx(ln,{"data-slot":"dropdown-menu-separator",className:M(i.separator,e),...n})}s(Rn,"DropdownMenuSeparator");function _n({className:e,...n}){return t.jsx("span",{"data-slot":"dropdown-menu-shortcut",className:M(i.shortcut,e),...n})}s(_n,"DropdownMenuShortcut");function Pn({...e}){return t.jsx(wn,{"data-slot":"dropdown-menu-sub",...e})}s(Pn,"DropdownMenuSub");function yn({className:e,inset:n,children:o,...r}){return t.jsxs(fn,{"data-slot":"dropdown-menu-sub-trigger","data-inset":n,className:M(i.item,i.subTrigger,e),...r,children:[o,t.jsx(V,{className:i.chevron})]})}s(yn,"DropdownMenuSubTrigger");function Tn({className:e,...n}){return t.jsx(Mn,{"data-slot":"dropdown-menu-sub-content",className:M(i.content,i.subContent,e),...n})}s(Tn,"DropdownMenuSubContent");gn.__docgenInfo={description:`Root component for the dropdown menu system.

Provides context and accessibility bindings for the menu. Must wrap
\`DropdownMenuTrigger\` and \`DropdownMenuContent\`.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.Root>} props - Props passed to Radix's \`DropdownMenu.Root\`.
@returns {JSX.Element}

@example
<DropdownMenu>
  <DropdownMenuTrigger>Abrir</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Item</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,methods:[],displayName:"DropdownMenu"};In.__docgenInfo={description:`A checkable menu item that toggles between checked and unchecked states.

Displays a \`CheckIcon\` indicator when checked.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem>} props - CheckboxItem props.
@param {string} [props.className] - Optional additional class names.
@param {boolean} [props.checked] - The controlled checked state.
@param {boolean} [props.inset] - When true, adds left padding to align with inset items.
@returns {JSX.Element}

@example
<DropdownMenuCheckboxItem checked={showStatus} onCheckedChange={setShowStatus}>
  Exibir status
</DropdownMenuCheckboxItem>`,methods:[],displayName:"DropdownMenuCheckboxItem",props:{inset:{required:!1,tsType:{name:"boolean"},description:""}}};hn.__docgenInfo={description:`The floating menu panel rendered in a portal.

Automatically handles positioning relative to the trigger and plays
open/close animations.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.Content>} props - Content props.
@param {string} [props.className] - Optional additional class names.
@param {"start" | "center" | "end"} [props.align="start"] - Alignment relative to the trigger.
@param {number} [props.sideOffset=4] - Distance in pixels from the trigger.
@returns {JSX.Element}

@example
<DropdownMenuContent align="end">
  <DropdownMenuItem>Item</DropdownMenuItem>
</DropdownMenuContent>`,methods:[],displayName:"DropdownMenuContent",props:{align:{defaultValue:{value:'"start"',computed:!1},required:!1},sideOffset:{defaultValue:{value:"4",computed:!1},required:!1}}};bn.__docgenInfo={description:`Groups related menu items together.

Has no visual styling by default — use \`DropdownMenuLabel\` to add a heading.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.Group>} props - Group props.
@returns {JSX.Element}

@example
<DropdownMenuGroup>
  <DropdownMenuLabel>Conta</DropdownMenuLabel>
  <DropdownMenuItem>Perfil</DropdownMenuItem>
</DropdownMenuGroup>`,methods:[],displayName:"DropdownMenuGroup"};xn.__docgenInfo={description:`An interactive item within the dropdown menu.

Supports an optional \`inset\` layout (left-padded to align with checkbox/radio items)
and a \`destructive\` variant for dangerous actions.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.Item>} props - Item props.
@param {string} [props.className] - Optional additional class names.
@param {boolean} [props.inset] - When true, adds left padding to align with indented items.
@param {"default" | "destructive"} [props.variant="default"] - Visual variant.
@returns {JSX.Element}

@example
<DropdownMenuItem>
  <UserIcon />
  Perfil
</DropdownMenuItem>

@example
<DropdownMenuItem variant="destructive">
  <TrashIcon />
  Excluir conta
</DropdownMenuItem>`,methods:[],displayName:"DropdownMenuItem",props:{inset:{required:!1,tsType:{name:"boolean"},description:""},variant:{required:!1,tsType:{name:"union",raw:'"default" | "destructive"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"destructive"'}]},description:"",defaultValue:{value:'"default"',computed:!1}}}};Sn.__docgenInfo={description:`A non-interactive label for a group of menu items.

Supports the same \`inset\` layout as \`DropdownMenuItem\`.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.Label>} props - Label props.
@param {string} [props.className] - Optional additional class names.
@param {boolean} [props.inset] - When true, adds left padding to align with inset items.
@returns {JSX.Element}

@example
<DropdownMenuLabel>Minha Conta</DropdownMenuLabel>`,methods:[],displayName:"DropdownMenuLabel",props:{inset:{required:!1,tsType:{name:"boolean"},description:""}}};Cn.__docgenInfo={description:`Groups radio items to allow single selection within the dropdown menu.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>} props - RadioGroup props.
@returns {JSX.Element}

@example
<DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
  <DropdownMenuRadioItem value="top">Topo</DropdownMenuRadioItem>
  <DropdownMenuRadioItem value="bottom">Base</DropdownMenuRadioItem>
</DropdownMenuRadioGroup>`,methods:[],displayName:"DropdownMenuRadioGroup"};vn.__docgenInfo={description:`A radio-style menu item that belongs to a \`DropdownMenuRadioGroup\`.

Displays a filled \`CircleIcon\` indicator (left side) when selected.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem>} props - RadioItem props.
@param {string} [props.className] - Optional additional class names.
@param {boolean} [props.inset] - When true, adds left padding to align with inset items.
@returns {JSX.Element}

@example
<DropdownMenuRadioItem value="light">Claro</DropdownMenuRadioItem>`,methods:[],displayName:"DropdownMenuRadioItem",props:{inset:{required:!1,tsType:{name:"boolean"},description:""}}};Rn.__docgenInfo={description:`A visual separator line between groups of menu items.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.Separator>} props - Separator props.
@param {string} [props.className] - Optional additional class names.
@returns {JSX.Element}

@example
<DropdownMenuSeparator />`,methods:[],displayName:"DropdownMenuSeparator"};_n.__docgenInfo={description:`Displays a keyboard shortcut hint aligned to the right of a menu item.

Must be placed inside a \`DropdownMenuItem\`. Changes color when the parent
item is focused.

@component
@param {React.ComponentProps<"span">} props - Standard span props.
@param {string} [props.className] - Optional additional class names.
@returns {JSX.Element}

@example
<DropdownMenuItem>
  Perfil
  <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
</DropdownMenuItem>`,methods:[],displayName:"DropdownMenuShortcut"};Pn.__docgenInfo={description:`Root component for a nested sub-menu within the dropdown menu.

Must wrap \`DropdownMenuSubTrigger\` and \`DropdownMenuSubContent\`.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.Sub>} props - Sub props.
@returns {JSX.Element}

@example
<DropdownMenuSub>
  <DropdownMenuSubTrigger>Mais opções</DropdownMenuSubTrigger>
  <DropdownMenuSubContent>
    <DropdownMenuItem>Opção A</DropdownMenuItem>
  </DropdownMenuSubContent>
</DropdownMenuSub>`,methods:[],displayName:"DropdownMenuSub"};Tn.__docgenInfo={description:`The content panel for a nested sub-menu.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>} props - SubContent props.
@param {string} [props.className] - Optional additional class names.
@returns {JSX.Element}

@example
<DropdownMenuSubContent>
  <DropdownMenuItem>Opção A</DropdownMenuItem>
</DropdownMenuSubContent>`,methods:[],displayName:"DropdownMenuSubContent"};yn.__docgenInfo={description:`The trigger item that opens a sub-menu when focused or hovered.

Renders a \`ChevronRightIcon\` on the right side to indicate the sub-menu.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger>} props - SubTrigger props.
@param {string} [props.className] - Optional additional class names.
@param {boolean} [props.inset] - When true, adds left padding to align with inset items.
@returns {JSX.Element}

@example
<DropdownMenuSubTrigger>Mais opções</DropdownMenuSubTrigger>`,methods:[],displayName:"DropdownMenuSubTrigger",props:{inset:{required:!1,tsType:{name:"boolean"},description:""}}};Dn.__docgenInfo={description:`Element that triggers the dropdown menu to open when interacted with.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>} props - Trigger props.
@returns {JSX.Element}

@example
<DropdownMenuTrigger asChild>
  <button>Abrir Menu</button>
</DropdownMenuTrigger>`,methods:[],displayName:"DropdownMenuTrigger"};export{gn as D,Dn as a,hn as b,Sn as c,Rn as d,bn as e,xn as f,Pn as g,yn as h,Tn as i,_n as j,In as k,Cn as l,vn as m};
