var Xe=Object.defineProperty;var a=(n,t)=>Xe(n,"name",{value:t,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{r as i}from"./index-BTKtewIM.js";import{c as g}from"./clsx-DBe7CcG5.js";import{u as $e,P as Je}from"./portalContainer-B83ki3VO.js";import{C as Be}from"./chevron-right-CpL6gCZO.js";import{C as he}from"./check-zsCJ3mx7.js";import{c as R}from"./index-DkaQ5Psy.js";import{c as Fe}from"./index-Dmcs-aFu.js";import{P as Ve}from"./index-CyvmFZYu.js";import{c as Me,R as He,A as Qe,P as Ke,C as Ye,L as ze,S as Ze,G as en,I as nn,a as tn,b as on,d as rn,e as an,f as sn,g as un,h as cn,i as mn}from"./index-BAeqZhMh.js";import{u as xn}from"./index-eiDu6-Zx.js";import{u as ln}from"./index-DwpnCU7Y.js";import{U as N,C as X}from"./user-CsFeBQJ_.js";import{S as D,U as pn,M as dn,C as Cn,T as hn}from"./user-plus-4eUNsF-x.js";import{L as U}from"./log-out-BOnzklNd.js";import{M as Mn}from"./mail-wPEcwW-q.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-CX8MsQtg.js";import"./index-Is_GtufT.js";import"./index-CgpUccZ1.js";import"./index-8tXnoqaU.js";import"./index-DarWrmAx.js";import"./index-Eixs7D3d.js";import"./index-BbUaxElA.js";import"./index-CtjSdJy4.js";import"./index-CRXplATn.js";import"./index-LmH21IaA.js";import"./index-D1xg5J_r.js";import"./index-CSIfODfP.js";import"./index-B6ywGUSK.js";import"./index-BfzjeOFm.js";import"./index-CRqn7NKM.js";import"./index-DsvgNfhl.js";var $="ContextMenu",[gn,Ft]=Fe($,[Me]),c=Me(),[fn,ge]=gn($),fe=a(n=>{const{__scopeContextMenu:t,children:r,onOpenChange:o,dir:s,modal:d=!0}=n,[h,x]=i.useState(!1),C=c(t),_=xn(o),l=i.useCallback(P=>{x(P),_(P)},[_]);return e.jsx(fn,{scope:t,open:h,onOpenChange:l,modal:d,children:e.jsx(He,{...C,dir:s,open:h,onOpenChange:l,modal:d,children:r})})},"ContextMenu$1");fe.displayName=$;var be="ContextMenuTrigger",Ie=i.forwardRef((n,t)=>{const{__scopeContextMenu:r,disabled:o=!1,...s}=n,d=ge(be,r),h=c(r),x=i.useRef({x:0,y:0}),C=i.useRef({getBoundingClientRect:a(()=>DOMRect.fromRect({width:0,height:0,...x.current}),"getBoundingClientRect")}),_=i.useRef(0),l=i.useCallback(()=>window.clearTimeout(_.current),[]),P=a(S=>{x.current={x:S.clientX,y:S.clientY},d.onOpenChange(!0)},"handleOpen");return i.useEffect(()=>l,[l]),i.useEffect(()=>void(o&&l()),[o,l]),e.jsxs(e.Fragment,{children:[e.jsx(Qe,{...h,virtualRef:C}),e.jsx(Ve.span,{"data-state":d.open?"open":"closed","data-disabled":o?"":void 0,...s,ref:t,style:{WebkitTouchCallout:"none",...n.style},onContextMenu:o?n.onContextMenu:R(n.onContextMenu,S=>{l(),P(S),S.preventDefault()}),onPointerDown:o?n.onPointerDown:R(n.onPointerDown,y(S=>{l(),_.current=window.setTimeout(()=>P(S),700)})),onPointerMove:o?n.onPointerMove:R(n.onPointerMove,y(l)),onPointerCancel:o?n.onPointerCancel:R(n.onPointerCancel,y(l)),onPointerUp:o?n.onPointerUp:R(n.onPointerUp,y(l))})]})});Ie.displayName=be;var bn="ContextMenuPortal",Se=a(n=>{const{__scopeContextMenu:t,...r}=n,o=c(t);return e.jsx(Ke,{...o,...r})},"ContextMenuPortal");Se.displayName=bn;var je="ContextMenuContent",ve=i.forwardRef((n,t)=>{const{__scopeContextMenu:r,...o}=n,s=ge(je,r),d=c(r),h=i.useRef(!1);return e.jsx(Ye,{...d,...o,ref:t,side:"right",sideOffset:2,align:"start",onCloseAutoFocus:a(x=>{var C;(C=n.onCloseAutoFocus)==null||C.call(n,x),!x.defaultPrevented&&h.current&&x.preventDefault(),h.current=!1},"onCloseAutoFocus"),onInteractOutside:a(x=>{var C;(C=n.onInteractOutside)==null||C.call(n,x),!x.defaultPrevented&&!s.modal&&(h.current=!0)},"onInteractOutside"),style:{...n.style,"--radix-context-menu-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-context-menu-content-available-width":"var(--radix-popper-available-width)","--radix-context-menu-content-available-height":"var(--radix-popper-available-height)","--radix-context-menu-trigger-width":"var(--radix-popper-anchor-width)","--radix-context-menu-trigger-height":"var(--radix-popper-anchor-height)"}})});ve.displayName=je;var In="ContextMenuGroup",_e=i.forwardRef((n,t)=>{const{__scopeContextMenu:r,...o}=n,s=c(r);return e.jsx(en,{...s,...o,ref:t})});_e.displayName=In;var Sn="ContextMenuLabel",Pe=i.forwardRef((n,t)=>{const{__scopeContextMenu:r,...o}=n,s=c(r);return e.jsx(ze,{...s,...o,ref:t})});Pe.displayName=Sn;var jn="ContextMenuItem",Re=i.forwardRef((n,t)=>{const{__scopeContextMenu:r,...o}=n,s=c(r);return e.jsx(nn,{...s,...o,ref:t})});Re.displayName=jn;var vn="ContextMenuCheckboxItem",Ne=i.forwardRef((n,t)=>{const{__scopeContextMenu:r,...o}=n,s=c(r);return e.jsx(an,{...s,...o,ref:t})});Ne.displayName=vn;var _n="ContextMenuRadioGroup",ye=i.forwardRef((n,t)=>{const{__scopeContextMenu:r,...o}=n,s=c(r);return e.jsx(un,{...s,...o,ref:t})});ye.displayName=_n;var Pn="ContextMenuRadioItem",Te=i.forwardRef((n,t)=>{const{__scopeContextMenu:r,...o}=n,s=c(r);return e.jsx(cn,{...s,...o,ref:t})});Te.displayName=Pn;var Rn="ContextMenuItemIndicator",we=i.forwardRef((n,t)=>{const{__scopeContextMenu:r,...o}=n,s=c(r);return e.jsx(sn,{...s,...o,ref:t})});we.displayName=Rn;var Nn="ContextMenuSeparator",Ee=i.forwardRef((n,t)=>{const{__scopeContextMenu:r,...o}=n,s=c(r);return e.jsx(Ze,{...s,...o,ref:t})});Ee.displayName=Nn;var yn="ContextMenuArrow",Tn=i.forwardRef((n,t)=>{const{__scopeContextMenu:r,...o}=n,s=c(r);return e.jsx(mn,{...s,...o,ref:t})});Tn.displayName=yn;var ke="ContextMenuSub",Oe=a(n=>{const{__scopeContextMenu:t,children:r,onOpenChange:o,open:s,defaultOpen:d}=n,h=c(t),[x,C]=ln({prop:s,defaultProp:d??!1,onChange:o,caller:ke});return e.jsx(tn,{...h,open:x,onOpenChange:C,children:r})},"ContextMenuSub$1");Oe.displayName=ke;var wn="ContextMenuSubTrigger",Ae=i.forwardRef((n,t)=>{const{__scopeContextMenu:r,...o}=n,s=c(r);return e.jsx(on,{...s,...o,ref:t})});Ae.displayName=wn;var En="ContextMenuSubContent",Ge=i.forwardRef((n,t)=>{const{__scopeContextMenu:r,...o}=n,s=c(r);return e.jsx(rn,{...s,...o,ref:t,style:{...n.style,"--radix-context-menu-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-context-menu-content-available-width":"var(--radix-popper-available-width)","--radix-context-menu-content-available-height":"var(--radix-popper-available-height)","--radix-context-menu-trigger-width":"var(--radix-popper-anchor-width)","--radix-context-menu-trigger-height":"var(--radix-popper-anchor-height)"}})});Ge.displayName=En;function y(n){return t=>t.pointerType!=="mouse"?n(t):void 0}a(y,"whenTouchOrPen");var kn=fe,On=Ie,An=Se,Gn=ve,Ln=_e,qn=Pe,Wn=Re,Dn=Ne,Un=ye,Xn=Te,Le=we,$n=Ee,Jn=Oe,Bn=Ae,Fn=Ge;const Vn="_content_hg7la_2",Hn="_item_hg7la_44",Qn="_shortcut_hg7la_101",Kn="_checkboxItem_hg7la_114",Yn="_radioItem_hg7la_160",zn="_indicatorWrapper_hg7la_206",Zn="_label_hg7la_216",et="_separator_hg7la_229",nt="_subTrigger_hg7la_236",tt="_chevron_hg7la_278",ot="_subContent_hg7la_283",p={content:Vn,item:Hn,shortcut:Qn,checkboxItem:Kn,radioItem:Yn,indicatorWrapper:zn,label:Zn,separator:et,subTrigger:nt,chevron:tt,subContent:ot};function f({...n}){return e.jsx(kn,{"data-slot":"context-menu",...n})}a(f,"ContextMenu");function b({...n}){return e.jsx(On,{"data-slot":"context-menu-trigger",...n})}a(b,"ContextMenuTrigger");function I({className:n,...t}){const r=$e();return e.jsx(An,{container:r??void 0,children:e.jsx(Gn,{"data-slot":"context-menu-content",className:g(p.content,n),...t})})}a(I,"ContextMenuContent");function J({...n}){return e.jsx(Ln,{"data-slot":"context-menu-group",...n})}a(J,"ContextMenuGroup");function u({className:n,inset:t,variant:r="default",...o}){return e.jsx(Wn,{"data-slot":"context-menu-item","data-inset":t,"data-variant":r,className:g(p.item,n),...o})}a(u,"ContextMenuItem");function q({className:n,children:t,checked:r,inset:o,...s}){return e.jsxs(Dn,{"data-slot":"context-menu-checkbox-item","data-inset":o,className:g(p.checkboxItem,n),checked:r,...s,children:[e.jsx("span",{className:p.indicatorWrapper,"data-slot":"context-menu-checkbox-item-indicator",children:e.jsx(Le,{children:e.jsx(he,{})})}),t]})}a(q,"ContextMenuCheckboxItem");function qe({...n}){return e.jsx(Un,{"data-slot":"context-menu-radio-group",...n})}a(qe,"ContextMenuRadioGroup");function W({className:n,children:t,inset:r,...o}){return e.jsxs(Xn,{"data-slot":"context-menu-radio-item","data-inset":r,className:g(p.radioItem,n),...o,children:[e.jsx("span",{className:p.indicatorWrapper,"data-slot":"context-menu-radio-item-indicator",children:e.jsx(Le,{children:e.jsx(he,{})})}),t]})}a(W,"ContextMenuRadioItem");function j({className:n,inset:t,...r}){return e.jsx(qn,{"data-slot":"context-menu-label","data-inset":t,className:g(p.label,n),...r})}a(j,"ContextMenuLabel");function m({className:n,...t}){return e.jsx($n,{"data-slot":"context-menu-separator",className:g(p.separator,n),...t})}a(m,"ContextMenuSeparator");function v({className:n,...t}){return e.jsx("span",{"data-slot":"context-menu-shortcut",className:g(p.shortcut,n),...t})}a(v,"ContextMenuShortcut");function We({...n}){return e.jsx(Jn,{"data-slot":"context-menu-sub",...n})}a(We,"ContextMenuSub");function De({className:n,inset:t,children:r,...o}){return e.jsxs(Bn,{"data-slot":"context-menu-sub-trigger","data-inset":t,className:g(p.subTrigger,n),...o,children:[r,e.jsx(Be,{className:p.chevron})]})}a(De,"ContextMenuSubTrigger");function Ue({className:n,...t}){return e.jsx(Fn,{"data-slot":"context-menu-sub-content",className:g(p.subContent,n),...t})}a(Ue,"ContextMenuSubContent");f.__docgenInfo={description:`Root component for the context menu system.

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
</ContextMenu>`,methods:[],displayName:"ContextMenu"};q.__docgenInfo={description:`A checkable menu item that toggles between checked and unchecked states.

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
</ContextMenuCheckboxItem>`,methods:[],displayName:"ContextMenuCheckboxItem",props:{inset:{required:!1,tsType:{name:"boolean"},description:""}}};I.__docgenInfo={description:`The floating menu panel rendered in a portal at the cursor position.

Automatically handles positioning and plays open/close animations.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.Content>} props - Content props.
@param {string} [props.className] - Optional additional class names.
@returns {JSX.Element}

@example
<ContextMenuContent>
  <ContextMenuItem>Item</ContextMenuItem>
</ContextMenuContent>`,methods:[],displayName:"ContextMenuContent"};J.__docgenInfo={description:`Groups related menu items together.

Has no visual styling by default — use \`ContextMenuLabel\` to add a heading.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.Group>} props - Group props.
@returns {JSX.Element}

@example
<ContextMenuGroup>
  <ContextMenuLabel>Conta</ContextMenuLabel>
  <ContextMenuItem>Perfil</ContextMenuItem>
</ContextMenuGroup>`,methods:[],displayName:"ContextMenuGroup"};u.__docgenInfo={description:`An interactive item within the context menu.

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
</ContextMenuItem>`,methods:[],displayName:"ContextMenuItem",props:{inset:{required:!1,tsType:{name:"boolean"},description:""},variant:{required:!1,tsType:{name:"union",raw:'"default" | "destructive"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"destructive"'}]},description:"",defaultValue:{value:'"default"',computed:!1}}}};j.__docgenInfo={description:`A non-interactive label for a group of menu items.

Supports the same \`inset\` layout as \`ContextMenuItem\`.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.Label>} props - Label props.
@param {string} [props.className] - Optional additional class names.
@param {boolean} [props.inset] - When true, adds left padding to align with inset items.
@returns {JSX.Element}

@example
<ContextMenuLabel>Minha Conta</ContextMenuLabel>`,methods:[],displayName:"ContextMenuLabel",props:{inset:{required:!1,tsType:{name:"boolean"},description:""}}};qe.__docgenInfo={description:`Groups radio items to allow single selection within the context menu.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.RadioGroup>} props - RadioGroup props.
@returns {JSX.Element}

@example
<ContextMenuRadioGroup value={position} onValueChange={setPosition}>
  <ContextMenuRadioItem value="top">Topo</ContextMenuRadioItem>
  <ContextMenuRadioItem value="bottom">Base</ContextMenuRadioItem>
</ContextMenuRadioGroup>`,methods:[],displayName:"ContextMenuRadioGroup"};W.__docgenInfo={description:`A radio-style menu item that belongs to a \`ContextMenuRadioGroup\`.

Displays a \`CheckIcon\` indicator when selected.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.RadioItem>} props - RadioItem props.
@param {string} [props.className] - Optional additional class names.
@param {boolean} [props.inset] - When true, adds left padding to align with inset items.
@returns {JSX.Element}

@example
<ContextMenuRadioItem value="light">Claro</ContextMenuRadioItem>`,methods:[],displayName:"ContextMenuRadioItem",props:{inset:{required:!1,tsType:{name:"boolean"},description:""}}};m.__docgenInfo={description:`A visual separator line between groups of menu items.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.Separator>} props - Separator props.
@param {string} [props.className] - Optional additional class names.
@returns {JSX.Element}

@example
<ContextMenuSeparator />`,methods:[],displayName:"ContextMenuSeparator"};v.__docgenInfo={description:`Displays a keyboard shortcut hint aligned to the right of a menu item.

Must be placed inside a \`ContextMenuItem\`.

@component
@param {React.ComponentProps<"span">} props - Standard span props.
@param {string} [props.className] - Optional additional class names.
@returns {JSX.Element}

@example
<ContextMenuItem>
  Perfil
  <ContextMenuShortcut>⇧⌘P</ContextMenuShortcut>
</ContextMenuItem>`,methods:[],displayName:"ContextMenuShortcut"};We.__docgenInfo={description:`Root component for a nested sub-menu within the context menu.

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
</ContextMenuSub>`,methods:[],displayName:"ContextMenuSub"};Ue.__docgenInfo={description:`The content panel for a nested sub-menu.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.SubContent>} props - SubContent props.
@param {string} [props.className] - Optional additional class names.
@returns {JSX.Element}

@example
<ContextMenuSubContent>
  <ContextMenuItem>Opção A</ContextMenuItem>
</ContextMenuSubContent>`,methods:[],displayName:"ContextMenuSubContent"};De.__docgenInfo={description:`The trigger item that opens a sub-menu when focused or hovered.

Renders a \`ChevronRightIcon\` on the right side to indicate the sub-menu.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.SubTrigger>} props - SubTrigger props.
@param {string} [props.className] - Optional additional class names.
@param {boolean} [props.inset] - When true, adds left padding to align with inset items.
@returns {JSX.Element}

@example
<ContextMenuSubTrigger>Mais opções</ContextMenuSubTrigger>`,methods:[],displayName:"ContextMenuSubTrigger",props:{inset:{required:!1,tsType:{name:"boolean"},description:""}}};b.__docgenInfo={description:`The area that listens for right-click events to open the context menu.

@component
@param {React.ComponentProps<typeof ContextMenuPrimitive.Trigger>} props - Trigger props.
@returns {JSX.Element}

@example
<ContextMenuTrigger>
  <div>Clique com o botão direito aqui</div>
</ContextMenuTrigger>`,methods:[],displayName:"ContextMenuTrigger"};const rt="_wrapper_4uq3b_1",at="_dark_4uq3b_7",st="_light_4uq3b_8",it="_trigger_4uq3b_26",M={wrapper:rt,dark:at,light:st,trigger:it},B=a(({theme:n,children:t})=>{const[r,o]=i.useState(null);return e.jsx(Je,{value:r,children:e.jsx("div",{ref:o,className:M[n],children:t})})},"ThemePanel"),ut=a(n=>e.jsxs("div",{className:M.wrapper,children:[e.jsx(B,{theme:"dark",children:e.jsx(n,{})}),e.jsx(B,{theme:"light",children:e.jsx(n,{})})]}),"ContextMenuDecorator"),ct=a(()=>e.jsxs(f,{children:[e.jsx(b,{className:M.trigger,children:"Clique com o botão direito"}),e.jsxs(I,{children:[e.jsx(j,{children:"Minha Conta"}),e.jsx(m,{}),e.jsxs(J,{children:[e.jsxs(u,{children:[e.jsx(N,{}),"Perfil"]}),e.jsxs(u,{children:[e.jsx(X,{}),"Faturamento"]}),e.jsxs(u,{children:[e.jsx(D,{}),"Configurações"]})]}),e.jsx(m,{}),e.jsxs(u,{children:[e.jsx(U,{}),"Sair"]})]})]}),"ContextMenuExample"),Vt={title:"Components/general/ContextMenu",component:ct,tags:["autodocs"],decorators:[ut]},T={},w={render:a(()=>e.jsxs(f,{children:[e.jsx(b,{className:M.trigger,children:"Clique com o botão direito"}),e.jsxs(I,{children:[e.jsx(j,{inset:!0,children:"Minha Conta"}),e.jsx(m,{}),e.jsx(u,{inset:!0,children:"Perfil"}),e.jsx(u,{inset:!0,children:"Faturamento"}),e.jsx(u,{inset:!0,children:"Configurações"}),e.jsx(m,{}),e.jsx(u,{inset:!0,children:"Sair"})]})]}),"render")},E={render:a(()=>e.jsxs(f,{children:[e.jsx(b,{className:M.trigger,children:"Clique com o botão direito"}),e.jsxs(I,{children:[e.jsxs(J,{children:[e.jsxs(u,{children:[e.jsx(N,{}),"Perfil"]}),e.jsxs(We,{children:[e.jsxs(De,{children:[e.jsx(pn,{}),"Convidar usuários"]}),e.jsxs(Ue,{children:[e.jsxs(u,{children:[e.jsx(Mn,{}),"Por e-mail"]}),e.jsxs(u,{children:[e.jsx(dn,{}),"Por mensagem"]}),e.jsx(m,{}),e.jsxs(u,{children:[e.jsx(Cn,{}),"Mais opções"]})]})]})]}),e.jsx(m,{}),e.jsxs(u,{children:[e.jsx(U,{}),"Sair"]})]})]}),"render")},k={render:a(()=>e.jsxs(f,{children:[e.jsx(b,{className:M.trigger,children:"Clique com o botão direito"}),e.jsxs(I,{children:[e.jsxs(u,{children:[e.jsx(N,{}),"Perfil",e.jsx(v,{children:"⇧⌘P"})]}),e.jsxs(u,{children:[e.jsx(X,{}),"Faturamento",e.jsx(v,{children:"⌘B"})]}),e.jsxs(u,{children:[e.jsx(D,{}),"Configurações",e.jsx(v,{children:"⌘S"})]}),e.jsx(m,{}),e.jsxs(u,{children:[e.jsx(U,{}),"Sair",e.jsx(v,{children:"⇧⌘Q"})]})]})]}),"render")},mt=a(()=>{const[n,t]=i.useState(!0),[r,o]=i.useState(!1),[s,d]=i.useState(!0);return e.jsxs(f,{children:[e.jsx(b,{className:M.trigger,children:"Clique com o botão direito"}),e.jsxs(I,{children:[e.jsx(j,{children:"Visibilidade"}),e.jsx(m,{}),e.jsx(q,{checked:n,onCheckedChange:t,children:"Exibir status"}),e.jsx(q,{checked:r,onCheckedChange:o,children:"Exibir painel lateral"}),e.jsx(q,{checked:s,onCheckedChange:d,children:"Exibir atividade recente"})]})]})},"CheckboxExample"),O={render:a(()=>e.jsx(mt,{}),"render")},xt=a(()=>{const[n,t]=i.useState("system");return e.jsxs(f,{children:[e.jsx(b,{className:M.trigger,children:"Clique com o botão direito"}),e.jsxs(I,{children:[e.jsx(j,{children:"Tema"}),e.jsx(m,{}),e.jsxs(qe,{value:n,onValueChange:t,children:[e.jsx(W,{value:"light",children:"Claro"}),e.jsx(W,{value:"dark",children:"Escuro"}),e.jsx(W,{value:"system",children:"Sistema"})]})]})]})},"RadioExample"),A={render:a(()=>e.jsx(xt,{}),"render")},G={render:a(()=>e.jsxs(f,{children:[e.jsx(b,{className:M.trigger,children:"Clique com o botão direito"}),e.jsxs(I,{children:[e.jsx(j,{children:"Conta"}),e.jsx(m,{}),e.jsxs(u,{children:[e.jsx(N,{}),"Perfil"]}),e.jsxs(u,{children:[e.jsx(D,{}),"Configurações"]}),e.jsx(m,{}),e.jsxs(u,{variant:"destructive",children:[e.jsx(hn,{}),"Excluir conta"]})]})]}),"render")},L={render:a(()=>e.jsxs(f,{children:[e.jsx(b,{className:M.trigger,children:"Clique com o botão direito"}),e.jsxs(I,{children:[e.jsx(j,{children:"Conta"}),e.jsx(m,{}),e.jsxs(u,{children:[e.jsx(N,{}),"Perfil"]}),e.jsxs(u,{disabled:!0,children:[e.jsx(X,{}),"Faturamento",e.jsx(v,{children:"⌘B"})]}),e.jsxs(u,{disabled:!0,children:[e.jsx(D,{}),"Configurações"]}),e.jsx(m,{}),e.jsxs(u,{children:[e.jsx(U,{}),"Sair"]})]})]}),"render")};var F,V,H;T.parameters={...T.parameters,docs:{...(F=T.parameters)==null?void 0:F.docs,source:{originalSource:"{}",...(H=(V=T.parameters)==null?void 0:V.docs)==null?void 0:H.source}}};var Q,K,Y;w.parameters={...w.parameters,docs:{...(Q=w.parameters)==null?void 0:Q.docs,source:{originalSource:`{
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
}`,...(Y=(K=w.parameters)==null?void 0:K.docs)==null?void 0:Y.source}}};var z,Z,ee;E.parameters={...E.parameters,docs:{...(z=E.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
}`,...(ee=(Z=E.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var ne,te,oe;k.parameters={...k.parameters,docs:{...(ne=k.parameters)==null?void 0:ne.docs,source:{originalSource:`{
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
}`,...(oe=(te=k.parameters)==null?void 0:te.docs)==null?void 0:oe.source}}};var re,ae,se;O.parameters={...O.parameters,docs:{...(re=O.parameters)==null?void 0:re.docs,source:{originalSource:`{
  render: () => <CheckboxExample />
}`,...(se=(ae=O.parameters)==null?void 0:ae.docs)==null?void 0:se.source}}};var ie,ue,ce;A.parameters={...A.parameters,docs:{...(ie=A.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  render: () => <RadioExample />
}`,...(ce=(ue=A.parameters)==null?void 0:ue.docs)==null?void 0:ce.source}}};var me,xe,le;G.parameters={...G.parameters,docs:{...(me=G.parameters)==null?void 0:me.docs,source:{originalSource:`{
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
}`,...(le=(xe=G.parameters)==null?void 0:xe.docs)==null?void 0:le.source}}};var pe,de,Ce;L.parameters={...L.parameters,docs:{...(pe=L.parameters)==null?void 0:pe.docs,source:{originalSource:`{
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
}`,...(Ce=(de=L.parameters)==null?void 0:de.docs)==null?void 0:Ce.source}}};const Ht=["Default","WithInset","WithSubMenu","WithShortcuts","WithCheckboxItems","WithRadioItems","WithDestructive","WithDisabledItems"];export{T as Default,O as WithCheckboxItems,G as WithDestructive,L as WithDisabledItems,w as WithInset,A as WithRadioItems,k as WithShortcuts,E as WithSubMenu,Ht as __namedExportsOrder,Vt as default};
