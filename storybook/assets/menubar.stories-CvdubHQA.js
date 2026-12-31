var Re=Object.defineProperty;var o=(n,r)=>Re(n,"name",{value:r,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{c as j}from"./clsx-DBe7CcG5.js";import{c as je,o as Se,M as Ce,b as Pe,f as _e,g as Te,e as ye,h as Ee,i as Ne,j as we,a as Oe,k as ke,l as Ae,d as Ge,m as De,n as qe,p as l}from"./menu.module-DKtuMraG.js";import{f as Fe}from"./portalContainer-G--ASSoU.js";import{C as Ve}from"./chevron-right-CpL6gCZO.js";import{C as Le}from"./check-zsCJ3mx7.js";import{C as $e}from"./circle-3tYPEzNW.js";import{r as i}from"./index-BTKtewIM.js";import{c as Ke}from"./index-Bnli3EYL.js";import{u as ze}from"./index-BbBQQHoS.js";import{w as Be}from"./array-C4T5nVsL.js";import{c as S}from"./dom-D5clMmLg.js";import{u as Ue}from"./index-BKa2ZyKm.js";import{c as Ze}from"./index-CVxSsH6X.js";import{u as V}from"./index-DyE7fsaP.js";import{c as oe,R as He,a as Ye}from"./index-rGLrgXZg.js";import{P as ue}from"./index-DnXgWLmA.js";import{u as se}from"./index-7rdC2_fx.js";import{c as ie}from"./createLucideIcon-BG9rLDXY.js";import{T as Je}from"./trash-2-DbIaYDLE.js";import"./index-Yi2WvacX.js";import"./index-Dpt15Cmv.js";import"./index-zmhDRtRR.js";import"./aria-hidden-CSB5n4lA.js";import"./index-DSo5zP-6.js";import"./index-CX8MsQtg.js";import"./index-cIs0y0zf.js";import"./index-CO05WqVn.js";import"./index-Dnsu9ash.js";var Qe=Object.defineProperty,m=o((n,r)=>Qe(n,"name",{value:r,configurable:!0}),"__name"),We={RTL:"rtl"},q="Menubar",[L,Xe,er]=Ke(q),[ce,tn]=Ze(q,[er,oe]),g=je(),de=oe(),[rr,K]=ce(q),nr=i.forwardRef(m(o(function(r,t){const{__scopeMenubar:a,value:u,onValueChange:s,defaultValue:R,loop:h=!0,dir:c,...d}=r,x=ze(c),C=de(a),[M,f]=se({prop:u,onChange:s,defaultProp:R??"",caller:q}),[v,p]=i.useState(null);return e.jsx(rr,{scope:a,value:M,onMenuOpen:i.useCallback(I=>{f(I),p(I)},[f]),onMenuClose:i.useCallback(()=>f(""),[f]),onMenuToggle:i.useCallback(I=>{f(y=>y?"":I),p(I)},[f]),dir:x,loop:h,children:e.jsx(L.Provider,{scope:a,children:e.jsx(L.Slot,{scope:a,children:e.jsx(Ye,{asChild:!0,...C,orientation:"horizontal",loop:h,dir:x,currentTabStopId:v,onCurrentTabStopIdChange:p,children:e.jsx(ue.div,{role:"menubar",...d,ref:t})})})})})},"Menubar2"),"Menubar")),pe="MenubarMenu",[ar,le]=ce(pe),tr=m(n=>{const{__scopeMenubar:r,value:t,...a}=n,u=V(),s=t||u||"LEGACY_REACT_AUTO_VALUE",R=K(pe,r),h=g(r),c=i.useRef(null),d=i.useRef(!1),x=R.value===s;return i.useEffect(()=>{x||(d.current=!1)},[x]),e.jsx(ar,{scope:r,value:s,triggerId:V(),triggerRef:c,contentId:V(),wasKeyboardTriggerOpenRef:d,children:e.jsx(Se,{...h,open:x,onOpenChange:o(C=>{C||R.onMenuClose()},"onOpenChange"),modal:!1,dir:R.dir,...a})})},"MenubarMenu"),H="MenubarTrigger",or=i.forwardRef(m(o(function(r,t){const{__scopeMenubar:a,disabled:u=!1,...s}=r,R=de(a),h=g(a),c=K(H,a),d=le(H,a),x=i.useRef(null),C=Ue(t,x,d.triggerRef),[M,f]=i.useState(!1),v=c.value===d.value;return e.jsx(L.ItemSlot,{scope:a,value:d.value,disabled:u,children:e.jsx(He,{asChild:!0,...R,focusable:!u,tabStopId:d.value,children:e.jsx(Ce,{asChild:!0,...h,children:e.jsx(ue.button,{type:"button",role:"menuitem",id:d.triggerId,"aria-haspopup":"menu","aria-expanded":v,"aria-controls":v?d.contentId:void 0,"data-highlighted":M?"":void 0,"data-state":v?"open":"closed","data-disabled":u?"":void 0,disabled:u,...s,ref:C,onPointerDown:S(r.onPointerDown,p=>{!u&&p.button===0&&p.ctrlKey===!1&&(c.onMenuOpen(d.value),v||p.preventDefault())}),onPointerEnter:S(r.onPointerEnter,()=>{var I;!!c.value&&!v&&(c.onMenuOpen(d.value),(I=x.current)==null||I.focus())}),onKeyDown:S(r.onKeyDown,p=>{u||(["Enter"," "].includes(p.key)&&c.onMenuToggle(d.value),p.key==="ArrowDown"&&c.onMenuOpen(d.value),["Enter"," ","ArrowDown"].includes(p.key)&&(d.wasKeyboardTriggerOpenRef.current=!0,p.preventDefault()))}),onFocus:S(r.onFocus,()=>f(!0)),onBlur:S(r.onBlur,()=>f(!1))})})})})},"MenubarTrigger2"),"MenubarTrigger")),ur=m(n=>{const{__scopeMenubar:r,...t}=n,a=g(r);return e.jsx(Oe,{...a,...t})},"MenubarPortal"),Y="MenubarContent",sr=i.forwardRef(m(o(function(r,t){const{__scopeMenubar:a,align:u="start",...s}=r,R=g(a),h=K(Y,a),c=le(Y,a),d=Xe(a),x=i.useRef(!1),C=h.value===c.value;return i.useEffect(()=>{C&&(x.current=!1)},[C]),e.jsx(Pe,{id:c.contentId,"aria-labelledby":c.triggerId,"data-radix-menubar-content":"",...R,...s,ref:t,align:u,onCloseAutoFocus:S(r.onCloseAutoFocus,M=>{var v;!!!h.value&&!x.current&&((v=c.triggerRef.current)==null||v.focus()),x.current=!1,M.preventDefault()}),onFocusOutside:S(r.onFocusOutside,M=>{const f=M.target;d().some(p=>{var I;return(I=p.ref.current)==null?void 0:I.contains(f)})&&M.preventDefault()}),onInteractOutside:S(r.onInteractOutside,()=>{x.current=!0}),onEntryFocus:o(M=>{c.wasKeyboardTriggerOpenRef.current||M.preventDefault()},"onEntryFocus"),onKeyDown:S(r.onKeyDown,M=>{if(["ArrowRight","ArrowLeft"].includes(M.key)){const f=M.target,v=f.hasAttribute("data-radix-menubar-subtrigger"),p=f.closest("[data-radix-menubar-content]")!==M.currentTarget,y=(h.dir===We.RTL?"ArrowRight":"ArrowLeft")===M.key;if(!y&&v||p&&y)return;let T=d().filter(F=>!F.disabled).map(F=>F.value);y&&T.reverse();const U=T.indexOf(c.value);T=h.loop?Be(T,U+1):T.slice(U+1);const[Z]=T;Z&&h.onMenuOpen(Z)}},{checkForDefaultPrevented:!1}),style:{...r.style,"--radix-menubar-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-menubar-content-available-width":"var(--radix-popper-available-width)","--radix-menubar-content-available-height":"var(--radix-popper-available-height)","--radix-menubar-trigger-width":"var(--radix-popper-anchor-width)","--radix-menubar-trigger-height":"var(--radix-popper-anchor-height)"}})},"MenubarContent2"),"MenubarContent")),ir=i.forwardRef(m(o(function(r,t){const{__scopeMenubar:a,...u}=r,s=g(a);return e.jsx(_e,{...s,...u,ref:t})},"MenubarGroup2"),"MenubarGroup")),cr=i.forwardRef(m(o(function(r,t){const{__scopeMenubar:a,...u}=r,s=g(a);return e.jsx(Ge,{...s,...u,ref:t})},"MenubarLabel2"),"MenubarLabel")),dr=i.forwardRef(m(o(function(r,t){const{__scopeMenubar:a,...u}=r,s=g(a);return e.jsx(Te,{...s,...u,ref:t})},"MenubarItem2"),"MenubarItem")),pr=i.forwardRef(m(o(function(r,t){const{__scopeMenubar:a,...u}=r,s=g(a);return e.jsx(ke,{...s,...u,ref:t})},"MenubarCheckboxItem2"),"MenubarCheckboxItem")),lr=i.forwardRef(m(o(function(r,t){const{__scopeMenubar:a,...u}=r,s=g(a);return e.jsx(De,{...s,...u,ref:t})},"MenubarRadioGroup2"),"MenubarRadioGroup")),br=i.forwardRef(m(o(function(r,t){const{__scopeMenubar:a,...u}=r,s=g(a);return e.jsx(qe,{...s,...u,ref:t})},"MenubarRadioItem2"),"MenubarRadioItem")),be=i.forwardRef(m(o(function(r,t){const{__scopeMenubar:a,...u}=r,s=g(a);return e.jsx(Ae,{...s,...u,ref:t})},"MenubarItemIndicator2"),"MenubarItemIndicator")),mr=i.forwardRef(m(o(function(r,t){const{__scopeMenubar:a,...u}=r,s=g(a);return e.jsx(ye,{...s,...u,ref:t})},"MenubarSeparator2"),"MenubarSeparator")),Mr="MenubarSub",fr=m(n=>{const{__scopeMenubar:r,children:t,open:a,onOpenChange:u,defaultOpen:s}=n,R=g(r),[h,c]=se({prop:a,defaultProp:s??!1,onChange:u,caller:Mr});return e.jsx(Ee,{...R,open:h,onOpenChange:c,children:t})},"MenubarSub"),gr=i.forwardRef(m(o(function(r,t){const{__scopeMenubar:a,...u}=r,s=g(a);return e.jsx(Ne,{"data-radix-menubar-subtrigger":"",...s,...u,ref:t})},"MenubarSubTrigger2"),"MenubarSubTrigger")),hr=i.forwardRef(m(o(function(r,t){const{__scopeMenubar:a,...u}=r,s=g(a);return e.jsx(we,{...s,"data-radix-menubar-content":"",...u,ref:t,style:{...r.style,"--radix-menubar-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-menubar-content-available-width":"var(--radix-popper-available-width)","--radix-menubar-content-available-height":"var(--radix-popper-available-height)","--radix-menubar-trigger-width":"var(--radix-popper-anchor-width)","--radix-menubar-trigger-height":"var(--radix-popper-anchor-height)"}})},"MenubarSubContent2"),"MenubarSubContent"));/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xr=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M9 15h6",key:"cctwl0"}],["path",{d:"M12 18v-6",key:"17g6i2"}]],vr=ie("file-plus",xr);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ir=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]],Rr=ie("printer",Ir),jr="_menubar_v4tzb_3",Sr="_trigger_v4tzb_15",Cr="_content_v4tzb_49",z={menubar:jr,trigger:Sr,content:Cr};function O({className:n,...r}){return e.jsx(nr,{"data-slot":"menubar",className:j(z.menubar,n),...r})}o(O,"Menubar");function E(n){return e.jsx(tr,{"data-slot":"menubar-menu",...n})}o(E,"MenubarMenu");function me(n){return e.jsx(ir,{"data-slot":"menubar-group",...n})}o(me,"MenubarGroup");function B({container:n,...r}){const t=Fe();return e.jsx(ur,{"data-slot":"menubar-portal",container:n??t??void 0,...r})}o(B,"MenubarPortal");function Me(n){return e.jsx(lr,{"data-slot":"menubar-radio-group",...n})}o(Me,"MenubarRadioGroup");function N({className:n,...r}){return e.jsx(or,{"data-slot":"menubar-trigger",className:j(z.trigger,n),...r})}o(N,"MenubarTrigger");function w({className:n,align:r="start",alignOffset:t=-4,sideOffset:a=8,...u}){return e.jsx(B,{children:e.jsx(sr,{"data-slot":"menubar-content",align:r,alignOffset:t,sideOffset:a,className:j(l.content,z.content,n),...u})})}o(w,"MenubarContent");function b({className:n,inset:r,variant:t="default",...a}){return e.jsx(dr,{"data-slot":"menubar-item","data-inset":r,"data-variant":t,className:j(l.item,n),...a})}o(b,"MenubarItem");function $({className:n,children:r,checked:t,...a}){return e.jsxs(pr,{"data-slot":"menubar-checkbox-item",className:j(l.item,l.indicatorItem,n),checked:t,...a,children:[e.jsx("span",{className:l.indicator,children:e.jsx(be,{children:e.jsx(Le,{})})}),r]})}o($,"MenubarCheckboxItem");function D({className:n,children:r,...t}){return e.jsxs(br,{"data-slot":"menubar-radio-item",className:j(l.item,l.indicatorItem,n),...t,children:[e.jsx("span",{className:l.indicator,children:e.jsx(be,{children:e.jsx($e,{className:l.radioDot})})}),r]})}o(D,"MenubarRadioItem");function fe({className:n,inset:r,...t}){return e.jsx(cr,{"data-slot":"menubar-label","data-inset":r,className:j(l.label,n),...t})}o(fe,"MenubarLabel");function _({className:n,...r}){return e.jsx(mr,{"data-slot":"menubar-separator",className:j(l.separator,n),...r})}o(_,"MenubarSeparator");function P({className:n,...r}){return e.jsx("span",{"data-slot":"menubar-shortcut",className:j(l.shortcut,n),...r})}o(P,"MenubarShortcut");function ge(n){return e.jsx(fr,{"data-slot":"menubar-sub",...n})}o(ge,"MenubarSub");function he({className:n,inset:r,children:t,...a}){return e.jsxs(gr,{"data-slot":"menubar-sub-trigger","data-inset":r,className:j(l.item,l.subTrigger,n),...a,children:[t,e.jsx(Ve,{className:l.chevron})]})}o(he,"MenubarSubTrigger");function xe({className:n,...r}){return e.jsx(B,{children:e.jsx(hr,{"data-slot":"menubar-sub-content",className:j(l.content,l.subContent,n),...r})})}o(xe,"MenubarSubContent");O.__docgenInfo={description:`Barra de menus horizontal, como a de aplicativos desktop (Arquivo,
Editar, Exibir…). Baseada no Radix Menubar; segue a API do shadcn/ui.

@component
@param {MenubarProps} props - Props do Radix \`Menubar.Root\`.
@returns {React.ReactElement} A barra de menus.

@example
<Menubar>
  <MenubarMenu>
    <MenubarTrigger>Arquivo</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>Novo <MenubarShortcut>⌘N</MenubarShortcut></MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`,methods:[],displayName:"Menubar"};$.__docgenInfo={description:`Item com caixa de seleção.

@component
@param {MenubarCheckboxItemProps} props - Props do Radix \`Menubar.CheckboxItem\`.
@param {boolean | "indeterminate"} [props.checked] - Estado marcado.
@returns {React.ReactElement} O item de seleção.

@example
<MenubarCheckboxItem checked={grade} onCheckedChange={setGrade}>
  Mostrar grade
</MenubarCheckboxItem>`,methods:[],displayName:"MenubarCheckboxItem"};w.__docgenInfo={description:`Painel flutuante com os itens do menu, renderizado num portal.

@component
@param {MenubarContentProps} props - Props do Radix \`Menubar.Content\`.
@param {"start" | "center" | "end"} [props.align="start"] - Alinhamento com o gatilho.
@param {number} [props.alignOffset=-4] - Deslocamento no eixo do alinhamento.
@param {number} [props.sideOffset=8] - Distância do gatilho, em px.
@returns {React.ReactElement} O conteúdo do menu.

@example
<MenubarContent>
  <MenubarItem>Abrir</MenubarItem>
</MenubarContent>`,methods:[],displayName:"MenubarContent",props:{align:{defaultValue:{value:'"start"',computed:!1},required:!1},alignOffset:{defaultValue:{value:"-4",computed:!1},required:!1},sideOffset:{defaultValue:{value:"8",computed:!1},required:!1}}};me.__docgenInfo={description:`Agrupa itens relacionados dentro de um menu.

@component
@param {MenubarGroupProps} props - Props do Radix \`Menubar.Group\`.
@returns {React.ReactElement} O grupo.

@example
<MenubarGroup>
  <MenubarItem>Copiar</MenubarItem>
  <MenubarItem>Colar</MenubarItem>
</MenubarGroup>`,methods:[],displayName:"MenubarGroup"};b.__docgenInfo={description:`Item clicável do menu.

@component
@param {MenubarItemProps} props - Props do Radix \`Menubar.Item\`.
@param {boolean} [props.inset] - Recuo para alinhar com itens que têm indicador.
@param {"default" | "destructive"} [props.variant="default"] - Estilo do item.
@returns {React.ReactElement} O item.

@example
<MenubarItem variant="destructive">Excluir</MenubarItem>`,methods:[],displayName:"MenubarItem",props:{inset:{required:!1,tsType:{name:"boolean"},description:"Recuo à esquerda, para alinhar com itens que têm indicador."},variant:{required:!1,tsType:{name:"union",raw:'"default" | "destructive"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"destructive"'}]},description:"`destructive` para ações perigosas (excluir, sair).",defaultValue:{value:'"default"',computed:!1}}}};fe.__docgenInfo={description:`Rótulo não interativo para um grupo de itens.

@component
@param {MenubarLabelProps} props - Props do Radix \`Menubar.Label\`.
@param {boolean} [props.inset] - Recuo para alinhar com itens que têm indicador.
@returns {React.ReactElement} O rótulo.

@example
<MenubarLabel>Perfis</MenubarLabel>`,methods:[],displayName:"MenubarLabel",props:{inset:{required:!1,tsType:{name:"boolean"},description:""}}};E.__docgenInfo={description:`Um menu da barra: junta um \`MenubarTrigger\` e um \`MenubarContent\`.

@component
@param {MenubarMenuProps} props - Props do Radix \`Menubar.Menu\`.
@returns {React.ReactElement} O menu.

@example
<MenubarMenu>
  <MenubarTrigger>Editar</MenubarTrigger>
  <MenubarContent>...</MenubarContent>
</MenubarMenu>`,methods:[],displayName:"MenubarMenu"};B.__docgenInfo={description:`Renderiza o conteúdo fora da hierarquia do DOM. Usa o contêiner do
\`PortalContainerProvider\`, quando houver.

@component
@param {MenubarPortalProps} props - Props do Radix \`Menubar.Portal\`.
@returns {React.ReactElement} O portal.

@example
<MenubarPortal>...</MenubarPortal>`,methods:[],displayName:"MenubarPortal"};Me.__docgenInfo={description:`Grupo de itens de escolha única (\`MenubarRadioItem\`).

@component
@param {MenubarRadioGroupProps} props - Props do Radix \`Menubar.RadioGroup\`.
@returns {React.ReactElement} O grupo de rádio.

@example
<MenubarRadioGroup value={perfil} onValueChange={setPerfil}>
  <MenubarRadioItem value="ana">Ana</MenubarRadioItem>
</MenubarRadioGroup>`,methods:[],displayName:"MenubarRadioGroup"};D.__docgenInfo={description:`Item de escolha única, dentro de um \`MenubarRadioGroup\`.

@component
@param {MenubarRadioItemProps} props - Props do Radix \`Menubar.RadioItem\`.
@param {string} props.value - Valor do item.
@returns {React.ReactElement} O item de rádio.

@example
<MenubarRadioItem value="ana">Ana</MenubarRadioItem>`,methods:[],displayName:"MenubarRadioItem"};_.__docgenInfo={description:`Linha divisória entre grupos de itens.

@component
@param {MenubarSeparatorProps} props - Props do Radix \`Menubar.Separator\`.
@returns {React.ReactElement} O separador.

@example
<MenubarSeparator />`,methods:[],displayName:"MenubarSeparator"};P.__docgenInfo={description:`Atalho de teclado exibido à direita de um item.

@component
@param {MenubarShortcutProps} props - Props nativas de \`<span>\`.
@returns {React.ReactElement} O atalho.

@example
<MenubarShortcut>⌘S</MenubarShortcut>`,methods:[],displayName:"MenubarShortcut"};ge.__docgenInfo={description:`Submenu: junta um \`MenubarSubTrigger\` e um \`MenubarSubContent\`.

@component
@param {MenubarSubProps} props - Props do Radix \`Menubar.Sub\`.
@returns {React.ReactElement} O submenu.

@example
<MenubarSub>
  <MenubarSubTrigger>Compartilhar</MenubarSubTrigger>
  <MenubarSubContent>...</MenubarSubContent>
</MenubarSub>`,methods:[],displayName:"MenubarSub"};xe.__docgenInfo={description:`Painel do submenu.

@component
@param {MenubarSubContentProps} props - Props do Radix \`Menubar.SubContent\`.
@returns {React.ReactElement} O conteúdo do submenu.

@example
<MenubarSubContent>
  <MenubarItem>E-mail</MenubarItem>
</MenubarSubContent>`,methods:[],displayName:"MenubarSubContent"};he.__docgenInfo={description:`Item que abre um submenu (com seta à direita).

@component
@param {MenubarSubTriggerProps} props - Props do Radix \`Menubar.SubTrigger\`.
@param {boolean} [props.inset] - Recuo para alinhar com itens que têm indicador.
@returns {React.ReactElement} O gatilho do submenu.

@example
<MenubarSubTrigger>Compartilhar</MenubarSubTrigger>`,methods:[],displayName:"MenubarSubTrigger",props:{inset:{required:!1,tsType:{name:"boolean"},description:""}}};N.__docgenInfo={description:`Botão da barra que abre o menu.

@component
@param {MenubarTriggerProps} props - Props do Radix \`Menubar.Trigger\`.
@returns {React.ReactElement} O gatilho.

@example
<MenubarTrigger>Arquivo</MenubarTrigger>`,methods:[],displayName:"MenubarTrigger"};const on={title:"Components/general/Menubar",component:O,tags:["autodocs"],argTypes:{loop:{control:{type:"boolean"},description:"Volta ao primeiro menu ao navegar com as setas depois do último"},dir:{options:["ltr","rtl"],control:{type:"radio"},description:"Direção da leitura"}}},ve=o(()=>{const[n,r]=i.useState(!0),[t,a]=i.useState(!1);return e.jsxs(E,{children:[e.jsx(N,{children:"Exibir"}),e.jsxs(w,{children:[e.jsx($,{checked:n,onCheckedChange:r,children:"Barra de favoritos"}),e.jsx($,{checked:t,onCheckedChange:a,children:"URLs completas"}),e.jsx(_,{}),e.jsxs(b,{inset:!0,children:["Recarregar ",e.jsx(P,{children:"⌘R"})]}),e.jsxs(b,{inset:!0,disabled:!0,children:["Forçar recarga ",e.jsx(P,{children:"⇧⌘R"})]})]})]})},"ViewMenu"),Ie=o(()=>{const[n,r]=i.useState("ana");return e.jsxs(E,{children:[e.jsx(N,{children:"Perfis"}),e.jsxs(w,{children:[e.jsx(fe,{inset:!0,children:"Perfil ativo"}),e.jsxs(Me,{value:n,onValueChange:r,children:[e.jsx(D,{value:"ana",children:"Ana"}),e.jsx(D,{value:"bruno",children:"Bruno"}),e.jsx(D,{value:"carla",children:"Carla"})]}),e.jsx(_,{}),e.jsx(b,{inset:!0,children:"Editar perfis…"})]})]})},"ProfilesMenu"),k={render:o(n=>e.jsxs(O,{...n,children:[e.jsxs(E,{children:[e.jsx(N,{children:"Arquivo"}),e.jsxs(w,{children:[e.jsxs(me,{children:[e.jsxs(b,{children:[e.jsx(vr,{}),"Novo projeto ",e.jsx(P,{children:"⌘N"})]}),e.jsxs(b,{children:["Nova janela ",e.jsx(P,{children:"⌘⇧N"})]})]}),e.jsx(_,{}),e.jsxs(ge,{children:[e.jsx(he,{children:"Compartilhar"}),e.jsxs(xe,{children:[e.jsx(b,{children:"Copiar link"}),e.jsx(b,{children:"E-mail"}),e.jsx(b,{children:"Mensagem"})]})]}),e.jsx(_,{}),e.jsxs(b,{children:[e.jsx(Rr,{}),"Imprimir… ",e.jsx(P,{children:"⌘P"})]}),e.jsx(_,{}),e.jsxs(b,{variant:"destructive",children:[e.jsx(Je,{}),"Excluir projeto"]})]})]}),e.jsxs(E,{children:[e.jsx(N,{children:"Editar"}),e.jsxs(w,{children:[e.jsxs(b,{children:["Desfazer ",e.jsx(P,{children:"⌘Z"})]}),e.jsxs(b,{children:["Refazer ",e.jsx(P,{children:"⇧⌘Z"})]}),e.jsx(_,{}),e.jsx(b,{children:"Recortar"}),e.jsx(b,{children:"Copiar"}),e.jsx(b,{children:"Colar"})]})]}),e.jsx(ve,{}),e.jsx(Ie,{})]}),"render")},A={render:o(n=>e.jsx(O,{...n,children:e.jsx(ve,{})}),"render")},G={render:o(n=>e.jsx(O,{...n,children:e.jsx(Ie,{})}),"render")};var J,Q,W;k.parameters={...k.parameters,docs:{...(J=k.parameters)==null?void 0:J.docs,source:{originalSource:`{
  render: args => <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>Arquivo</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarItem>
              <FilePlusIcon />
              Novo projeto <MenubarShortcut>⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              Nova janela <MenubarShortcut>⌘⇧N</MenubarShortcut>
            </MenubarItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Compartilhar</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Copiar link</MenubarItem>
              <MenubarItem>E-mail</MenubarItem>
              <MenubarItem>Mensagem</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem>
            <PrinterIcon />
            Imprimir… <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem variant="destructive">
            <Trash2Icon />
            Excluir projeto
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Editar</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Desfazer <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Refazer <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Recortar</MenubarItem>
          <MenubarItem>Copiar</MenubarItem>
          <MenubarItem>Colar</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <ViewMenu />
      <ProfilesMenu />
    </Menubar>
}`,...(W=(Q=k.parameters)==null?void 0:Q.docs)==null?void 0:W.source}}};var X,ee,re;A.parameters={...A.parameters,docs:{...(X=A.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: args => <Menubar {...args}>
      <ViewMenu />
    </Menubar>
}`,...(re=(ee=A.parameters)==null?void 0:ee.docs)==null?void 0:re.source}}};var ne,ae,te;G.parameters={...G.parameters,docs:{...(ne=G.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  render: args => <Menubar {...args}>
      <ProfilesMenu />
    </Menubar>
}`,...(te=(ae=G.parameters)==null?void 0:ae.docs)==null?void 0:te.source}}};const un=["Default","CheckboxItems","RadioItems"];export{A as CheckboxItems,k as Default,G as RadioItems,un as __namedExportsOrder,on as default};
