var W=Object.defineProperty;var p=(e,n)=>W(e,"name",{value:n,configurable:!0});import{j as t}from"./jsx-runtime-CI4hjjks.js";import{c as w}from"./clsx-DBe7CcG5.js";import{u as q}from"./portalContainer-B83ki3VO.js";import{C as U}from"./chevron-right-CpL6gCZO.js";import{C as B}from"./check-zsCJ3mx7.js";import{C as K}from"./circle-3tYPEzNW.js";import{r as i}from"./index-BTKtewIM.js";import{c as D}from"./index-DkaQ5Psy.js";import{a as V}from"./index-Is_GtufT.js";import{c as H}from"./index-Dmcs-aFu.js";import{u as v}from"./index-DwpnCU7Y.js";import{P as F}from"./index-CyvmFZYu.js";import{c as _,R as z,A as Q,P as Y,C as Z,L as ee,S as ne,G as oe,I as re,a as te,b as ae,d as pe,e as se,f as de,g as ie,h as ue,i as me}from"./index-BAeqZhMh.js";import{u as b}from"./index-CRXplATn.js";var f="DropdownMenu",[ce,Pn]=H(f,[_]),u=_(),[le,I]=ce(f),x=p(e=>{const{__scopeDropdownMenu:n,children:o,dir:r,open:a,defaultOpen:d,onOpenChange:l,modal:s=!0}=e,c=u(n),h=i.useRef(null),[g,M]=v({prop:a,defaultProp:d??!1,onChange:l,caller:f});return t.jsx(le,{scope:n,triggerId:b(),triggerRef:h,contentId:b(),open:g,onOpenChange:M,onOpenToggle:i.useCallback(()=>M(J=>!J),[M]),modal:s,children:t.jsx(z,{...c,open:g,onOpenChange:M,dir:r,modal:s,children:o})})},"DropdownMenu$1");x.displayName=f;var C="DropdownMenuTrigger",S=i.forwardRef((e,n)=>{const{__scopeDropdownMenu:o,disabled:r=!1,...a}=e,d=I(C,o),l=u(o);return t.jsx(Q,{asChild:!0,...l,children:t.jsx(F.button,{type:"button",id:d.triggerId,"aria-haspopup":"menu","aria-expanded":d.open,"aria-controls":d.open?d.contentId:void 0,"data-state":d.open?"open":"closed","data-disabled":r?"":void 0,disabled:r,...a,ref:V(n,d.triggerRef),onPointerDown:D(e.onPointerDown,s=>{!r&&s.button===0&&s.ctrlKey===!1&&(d.onOpenToggle(),d.open||s.preventDefault())}),onKeyDown:D(e.onKeyDown,s=>{r||(["Enter"," "].includes(s.key)&&d.onOpenToggle(),s.key==="ArrowDown"&&d.onOpenChange(!0),["Enter"," ","ArrowDown"].includes(s.key)&&s.preventDefault())})})})});S.displayName=C;var we="DropdownMenuPortal",R=p(e=>{const{__scopeDropdownMenu:n,...o}=e,r=u(n);return t.jsx(Y,{...r,...o})},"DropdownMenuPortal");R.displayName=we;var y="DropdownMenuContent",N=i.forwardRef((e,n)=>{const{__scopeDropdownMenu:o,...r}=e,a=I(y,o),d=u(o),l=i.useRef(!1);return t.jsx(Z,{id:a.contentId,"aria-labelledby":a.triggerId,...d,...r,ref:n,onCloseAutoFocus:D(e.onCloseAutoFocus,s=>{var c;l.current||(c=a.triggerRef.current)==null||c.focus(),l.current=!1,s.preventDefault()}),onInteractOutside:D(e.onInteractOutside,s=>{const c=s.detail.originalEvent,h=c.button===0&&c.ctrlKey===!0,g=c.button===2||h;(!a.modal||g)&&(l.current=!0)}),style:{...e.style,"--radix-dropdown-menu-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-dropdown-menu-content-available-width":"var(--radix-popper-available-width)","--radix-dropdown-menu-content-available-height":"var(--radix-popper-available-height)","--radix-dropdown-menu-trigger-width":"var(--radix-popper-anchor-width)","--radix-dropdown-menu-trigger-height":"var(--radix-popper-anchor-height)"}})});N.displayName=y;var ge="DropdownMenuGroup",P=i.forwardRef((e,n)=>{const{__scopeDropdownMenu:o,...r}=e,a=u(o);return t.jsx(oe,{...a,...r,ref:n})});P.displayName=ge;var Me="DropdownMenuLabel",T=i.forwardRef((e,n)=>{const{__scopeDropdownMenu:o,...r}=e,a=u(o);return t.jsx(ee,{...a,...r,ref:n})});T.displayName=Me;var De="DropdownMenuItem",E=i.forwardRef((e,n)=>{const{__scopeDropdownMenu:o,...r}=e,a=u(o);return t.jsx(re,{...a,...r,ref:n})});E.displayName=De;var fe="DropdownMenuCheckboxItem",j=i.forwardRef((e,n)=>{const{__scopeDropdownMenu:o,...r}=e,a=u(o);return t.jsx(se,{...a,...r,ref:n})});j.displayName=fe;var he="DropdownMenuRadioGroup",A=i.forwardRef((e,n)=>{const{__scopeDropdownMenu:o,...r}=e,a=u(o);return t.jsx(ie,{...a,...r,ref:n})});A.displayName=he;var be="DropdownMenuRadioItem",O=i.forwardRef((e,n)=>{const{__scopeDropdownMenu:o,...r}=e,a=u(o);return t.jsx(ue,{...a,...r,ref:n})});O.displayName=be;var ve="DropdownMenuItemIndicator",k=i.forwardRef((e,n)=>{const{__scopeDropdownMenu:o,...r}=e,a=u(o);return t.jsx(de,{...a,...r,ref:n})});k.displayName=ve;var _e="DropdownMenuSeparator",G=i.forwardRef((e,n)=>{const{__scopeDropdownMenu:o,...r}=e,a=u(o);return t.jsx(ne,{...a,...r,ref:n})});G.displayName=_e;var Ie="DropdownMenuArrow",xe=i.forwardRef((e,n)=>{const{__scopeDropdownMenu:o,...r}=e,a=u(o);return t.jsx(me,{...a,...r,ref:n})});xe.displayName=Ie;var Ce=p(e=>{const{__scopeDropdownMenu:n,children:o,open:r,onOpenChange:a,defaultOpen:d}=e,l=u(n),[s,c]=v({prop:r,defaultProp:d??!1,onChange:a,caller:"DropdownMenuSub"});return t.jsx(te,{...l,open:s,onOpenChange:c,children:o})},"DropdownMenuSub$1"),Se="DropdownMenuSubTrigger",L=i.forwardRef((e,n)=>{const{__scopeDropdownMenu:o,...r}=e,a=u(o);return t.jsx(ae,{...a,...r,ref:n})});L.displayName=Se;var Re="DropdownMenuSubContent",X=i.forwardRef((e,n)=>{const{__scopeDropdownMenu:o,...r}=e,a=u(o);return t.jsx(pe,{...a,...r,ref:n,style:{...e.style,"--radix-dropdown-menu-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-dropdown-menu-content-available-width":"var(--radix-popper-available-width)","--radix-dropdown-menu-content-available-height":"var(--radix-popper-available-height)","--radix-dropdown-menu-trigger-width":"var(--radix-popper-anchor-width)","--radix-dropdown-menu-trigger-height":"var(--radix-popper-anchor-height)"}})});X.displayName=Re;var ye=x,Ne=S,Pe=R,Te=N,Ee=P,je=T,Ae=E,Oe=j,ke=A,Ge=O,$=k,Le=G,Xe=Ce,$e=L,Je=X;const We="_content_1aopu_2",qe="_subContent_1aopu_3",Ue="_item_1aopu_39",Be="_checkboxItem_1aopu_40",Ke="_radioItem_1aopu_41",Ve="_subTrigger_1aopu_42",He="_label_1aopu_70",Fe="_indicatorWrapper_1aopu_117",ze="_radioDot_1aopu_128",Qe="_shortcut_1aopu_134",Ye="_separator_1aopu_148",Ze="_chevron_1aopu_154",m={content:We,subContent:qe,item:Ue,checkboxItem:Be,radioItem:Ke,subTrigger:Ve,label:He,indicatorWrapper:Fe,radioDot:ze,shortcut:Qe,separator:Ye,chevron:Ze};function en({...e}){return t.jsx(ye,{"data-slot":"dropdown-menu",...e})}p(en,"DropdownMenu");function nn({...e}){return t.jsx(Ne,{"data-slot":"dropdown-menu-trigger",...e})}p(nn,"DropdownMenuTrigger");function on({className:e,align:n="start",sideOffset:o=4,...r}){const a=q();return t.jsx(Pe,{container:a??void 0,children:t.jsx(Te,{"data-slot":"dropdown-menu-content",sideOffset:o,align:n,className:w(m.content,e),...r})})}p(on,"DropdownMenuContent");function rn({...e}){return t.jsx(Ee,{"data-slot":"dropdown-menu-group",...e})}p(rn,"DropdownMenuGroup");function tn({className:e,inset:n,variant:o="default",...r}){return t.jsx(Ae,{"data-slot":"dropdown-menu-item","data-inset":n,"data-variant":o,className:w(m.item,e),...r})}p(tn,"DropdownMenuItem");function an({className:e,children:n,checked:o,inset:r,...a}){return t.jsxs(Oe,{"data-slot":"dropdown-menu-checkbox-item","data-inset":r,className:w(m.checkboxItem,e),checked:o,...a,children:[t.jsx("span",{className:m.indicatorWrapper,"data-slot":"dropdown-menu-checkbox-item-indicator",children:t.jsx($,{children:t.jsx(B,{})})}),n]})}p(an,"DropdownMenuCheckboxItem");function pn({...e}){return t.jsx(ke,{"data-slot":"dropdown-menu-radio-group",...e})}p(pn,"DropdownMenuRadioGroup");function sn({className:e,children:n,inset:o,...r}){return t.jsxs(Ge,{"data-slot":"dropdown-menu-radio-item","data-inset":o,className:w(m.radioItem,e),...r,children:[t.jsx("span",{className:m.indicatorWrapper,"data-slot":"dropdown-menu-radio-item-indicator",children:t.jsx($,{children:t.jsx(K,{className:m.radioDot})})}),n]})}p(sn,"DropdownMenuRadioItem");function dn({className:e,inset:n,...o}){return t.jsx(je,{"data-slot":"dropdown-menu-label","data-inset":n,className:w(m.label,e),...o})}p(dn,"DropdownMenuLabel");function un({className:e,...n}){return t.jsx(Le,{"data-slot":"dropdown-menu-separator",className:w(m.separator,e),...n})}p(un,"DropdownMenuSeparator");function mn({className:e,...n}){return t.jsx("span",{"data-slot":"dropdown-menu-shortcut",className:w(m.shortcut,e),...n})}p(mn,"DropdownMenuShortcut");function cn({...e}){return t.jsx(Xe,{"data-slot":"dropdown-menu-sub",...e})}p(cn,"DropdownMenuSub");function ln({className:e,inset:n,children:o,...r}){return t.jsxs($e,{"data-slot":"dropdown-menu-sub-trigger","data-inset":n,className:w(m.subTrigger,e),...r,children:[o,t.jsx(U,{className:m.chevron})]})}p(ln,"DropdownMenuSubTrigger");function wn({className:e,...n}){return t.jsx(Je,{"data-slot":"dropdown-menu-sub-content",className:w(m.subContent,e),...n})}p(wn,"DropdownMenuSubContent");en.__docgenInfo={description:`Root component for the dropdown menu system.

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
</DropdownMenu>`,methods:[],displayName:"DropdownMenu"};an.__docgenInfo={description:`A checkable menu item that toggles between checked and unchecked states.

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
</DropdownMenuCheckboxItem>`,methods:[],displayName:"DropdownMenuCheckboxItem",props:{inset:{required:!1,tsType:{name:"boolean"},description:""}}};on.__docgenInfo={description:`The floating menu panel rendered in a portal.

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
</DropdownMenuContent>`,methods:[],displayName:"DropdownMenuContent",props:{align:{defaultValue:{value:'"start"',computed:!1},required:!1},sideOffset:{defaultValue:{value:"4",computed:!1},required:!1}}};rn.__docgenInfo={description:`Groups related menu items together.

Has no visual styling by default — use \`DropdownMenuLabel\` to add a heading.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.Group>} props - Group props.
@returns {JSX.Element}

@example
<DropdownMenuGroup>
  <DropdownMenuLabel>Conta</DropdownMenuLabel>
  <DropdownMenuItem>Perfil</DropdownMenuItem>
</DropdownMenuGroup>`,methods:[],displayName:"DropdownMenuGroup"};tn.__docgenInfo={description:`An interactive item within the dropdown menu.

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
</DropdownMenuItem>`,methods:[],displayName:"DropdownMenuItem",props:{inset:{required:!1,tsType:{name:"boolean"},description:""},variant:{required:!1,tsType:{name:"union",raw:'"default" | "destructive"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"destructive"'}]},description:"",defaultValue:{value:'"default"',computed:!1}}}};dn.__docgenInfo={description:`A non-interactive label for a group of menu items.

Supports the same \`inset\` layout as \`DropdownMenuItem\`.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.Label>} props - Label props.
@param {string} [props.className] - Optional additional class names.
@param {boolean} [props.inset] - When true, adds left padding to align with inset items.
@returns {JSX.Element}

@example
<DropdownMenuLabel>Minha Conta</DropdownMenuLabel>`,methods:[],displayName:"DropdownMenuLabel",props:{inset:{required:!1,tsType:{name:"boolean"},description:""}}};pn.__docgenInfo={description:`Groups radio items to allow single selection within the dropdown menu.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>} props - RadioGroup props.
@returns {JSX.Element}

@example
<DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
  <DropdownMenuRadioItem value="top">Topo</DropdownMenuRadioItem>
  <DropdownMenuRadioItem value="bottom">Base</DropdownMenuRadioItem>
</DropdownMenuRadioGroup>`,methods:[],displayName:"DropdownMenuRadioGroup"};sn.__docgenInfo={description:`A radio-style menu item that belongs to a \`DropdownMenuRadioGroup\`.

Displays a filled \`CircleIcon\` indicator (left side) when selected.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem>} props - RadioItem props.
@param {string} [props.className] - Optional additional class names.
@param {boolean} [props.inset] - When true, adds left padding to align with inset items.
@returns {JSX.Element}

@example
<DropdownMenuRadioItem value="light">Claro</DropdownMenuRadioItem>`,methods:[],displayName:"DropdownMenuRadioItem",props:{inset:{required:!1,tsType:{name:"boolean"},description:""}}};un.__docgenInfo={description:`A visual separator line between groups of menu items.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.Separator>} props - Separator props.
@param {string} [props.className] - Optional additional class names.
@returns {JSX.Element}

@example
<DropdownMenuSeparator />`,methods:[],displayName:"DropdownMenuSeparator"};mn.__docgenInfo={description:`Displays a keyboard shortcut hint aligned to the right of a menu item.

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
</DropdownMenuItem>`,methods:[],displayName:"DropdownMenuShortcut"};cn.__docgenInfo={description:`Root component for a nested sub-menu within the dropdown menu.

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
</DropdownMenuSub>`,methods:[],displayName:"DropdownMenuSub"};wn.__docgenInfo={description:`The content panel for a nested sub-menu.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>} props - SubContent props.
@param {string} [props.className] - Optional additional class names.
@returns {JSX.Element}

@example
<DropdownMenuSubContent>
  <DropdownMenuItem>Opção A</DropdownMenuItem>
</DropdownMenuSubContent>`,methods:[],displayName:"DropdownMenuSubContent"};ln.__docgenInfo={description:`The trigger item that opens a sub-menu when focused or hovered.

Renders a \`ChevronRightIcon\` on the right side to indicate the sub-menu.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger>} props - SubTrigger props.
@param {string} [props.className] - Optional additional class names.
@param {boolean} [props.inset] - When true, adds left padding to align with inset items.
@returns {JSX.Element}

@example
<DropdownMenuSubTrigger>Mais opções</DropdownMenuSubTrigger>`,methods:[],displayName:"DropdownMenuSubTrigger",props:{inset:{required:!1,tsType:{name:"boolean"},description:""}}};nn.__docgenInfo={description:`Element that triggers the dropdown menu to open when interacted with.

@component
@param {React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>} props - Trigger props.
@returns {JSX.Element}

@example
<DropdownMenuTrigger asChild>
  <button>Abrir Menu</button>
</DropdownMenuTrigger>`,methods:[],displayName:"DropdownMenuTrigger"};export{en as D,nn as a,on as b,dn as c,un as d,rn as e,tn as f,cn as g,ln as h,wn as i,mn as j,an as k,pn as l,sn as m};
