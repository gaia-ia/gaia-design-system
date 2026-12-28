var Ge=Object.defineProperty;var s=(r,n)=>Ge(r,"name",{value:n,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{r as u}from"./index-BTKtewIM.js";import{c as I}from"./clsx-DBe7CcG5.js";import{u as De}from"./portalContainer-B83ki3VO.js";import{C as qe}from"./chevron-right-CpL6gCZO.js";import{C as Le}from"./check-zsCJ3mx7.js";import{C as Ve}from"./circle-3tYPEzNW.js";import{c as Fe}from"./index-CgpUccZ1.js";import{u as $e}from"./index-8tXnoqaU.js";import{c as _}from"./index-DkaQ5Psy.js";import{u as Be}from"./index-Is_GtufT.js";import{c as Ke}from"./index-Dmcs-aFu.js";import{u as D}from"./index-CRXplATn.js";import{c as Ue,R as ze,A as Ze,C as He,G as We,I as Xe,S as Ye,a as Je,b as Qe,d as er,P as rr,e as nr,f as ar,L as tr,g as or,h as sr,i as ur}from"./index-BAeqZhMh.js";import{c as ae,R as ir,I as cr}from"./index-DsvgNfhl.js";import{P as te}from"./index-CyvmFZYu.js";import{u as oe}from"./index-DwpnCU7Y.js";import{c as se}from"./createLucideIcon-BG9rLDXY.js";import{T as dr}from"./trash-2-DbIaYDLE.js";import"./index-LmH21IaA.js";import"./index-DarWrmAx.js";import"./index-eiDu6-Zx.js";import"./index-Eixs7D3d.js";import"./index-BbUaxElA.js";import"./index-CtjSdJy4.js";import"./index-D1xg5J_r.js";import"./index-CSIfODfP.js";import"./index-CX8MsQtg.js";import"./index-B6ywGUSK.js";import"./index-BfzjeOFm.js";import"./index-CRqn7NKM.js";var E="Menubar",[q,pr,lr]=Fe(E),[ue,Fn]=Ke(E,[lr,ae]),b=Ue(),ie=ae(),[mr,$]=ue(E),ce=u.forwardRef((r,n)=>{const{__scopeMenubar:a,value:t,onValueChange:o,defaultValue:R,loop:M=!0,dir:p,...i}=r,h=$e(p),c=ie(a),[f,g]=oe({prop:t,onChange:o,defaultProp:R??"",caller:E}),[v,l]=u.useState(null);return e.jsx(mr,{scope:a,value:f,onMenuOpen:u.useCallback(x=>{g(x),l(x)},[g]),onMenuClose:u.useCallback(()=>g(""),[g]),onMenuToggle:u.useCallback(x=>{g(U=>U?"":x),l(x)},[g]),dir:h,loop:M,children:e.jsx(q.Provider,{scope:a,children:e.jsx(q.Slot,{scope:a,children:e.jsx(ir,{asChild:!0,...c,orientation:"horizontal",loop:M,dir:h,currentTabStopId:v,onCurrentTabStopIdChange:l,children:e.jsx(te.div,{role:"menubar",...i,ref:n})})})})})});ce.displayName=E;var B="MenubarMenu",[br,de]=ue(B),pe=s(r=>{const{__scopeMenubar:n,value:a,...t}=r,o=D(),R=a||o||"LEGACY_REACT_AUTO_VALUE",M=$(B,n),p=b(n),i=u.useRef(null),h=u.useRef(!1),c=M.value===R;return u.useEffect(()=>{c||(h.current=!1)},[c]),e.jsx(br,{scope:n,value:R,triggerId:D(),triggerRef:i,contentId:D(),wasKeyboardTriggerOpenRef:h,children:e.jsx(ze,{...p,open:c,onOpenChange:s(f=>{f||M.onMenuClose()},"onOpenChange"),modal:!1,dir:M.dir,...t})})},"MenubarMenu$1");pe.displayName=B;var L="MenubarTrigger",le=u.forwardRef((r,n)=>{const{__scopeMenubar:a,disabled:t=!1,...o}=r,R=ie(a),M=b(a),p=$(L,a),i=de(L,a),h=u.useRef(null),c=Be(n,h,i.triggerRef),[f,g]=u.useState(!1),v=p.value===i.value;return e.jsx(q.ItemSlot,{scope:a,value:i.value,disabled:t,children:e.jsx(cr,{asChild:!0,...R,focusable:!t,tabStopId:i.value,children:e.jsx(Ze,{asChild:!0,...M,children:e.jsx(te.button,{type:"button",role:"menuitem",id:i.triggerId,"aria-haspopup":"menu","aria-expanded":v,"aria-controls":v?i.contentId:void 0,"data-highlighted":f?"":void 0,"data-state":v?"open":"closed","data-disabled":t?"":void 0,disabled:t,...o,ref:c,onPointerDown:_(r.onPointerDown,l=>{!t&&l.button===0&&l.ctrlKey===!1&&(p.onMenuOpen(i.value),v||l.preventDefault())}),onPointerEnter:_(r.onPointerEnter,()=>{var x;!!p.value&&!v&&(p.onMenuOpen(i.value),(x=h.current)==null||x.focus())}),onKeyDown:_(r.onKeyDown,l=>{t||(["Enter"," "].includes(l.key)&&p.onMenuToggle(i.value),l.key==="ArrowDown"&&p.onMenuOpen(i.value),["Enter"," ","ArrowDown"].includes(l.key)&&(i.wasKeyboardTriggerOpenRef.current=!0,l.preventDefault()))}),onFocus:_(r.onFocus,()=>g(!0)),onBlur:_(r.onBlur,()=>g(!1))})})})})});le.displayName=L;var Mr="MenubarPortal",me=s(r=>{const{__scopeMenubar:n,...a}=r,t=b(n);return e.jsx(rr,{...t,...a})},"MenubarPortal$1");me.displayName=Mr;var V="MenubarContent",be=u.forwardRef((r,n)=>{const{__scopeMenubar:a,align:t="start",...o}=r,R=b(a),M=$(V,a),p=de(V,a),i=pr(a),h=u.useRef(!1);return e.jsx(He,{id:p.contentId,"aria-labelledby":p.triggerId,"data-radix-menubar-content":"",...R,...o,ref:n,align:t,onCloseAutoFocus:_(r.onCloseAutoFocus,c=>{var g;!!!M.value&&!h.current&&((g=p.triggerRef.current)==null||g.focus()),h.current=!1,c.preventDefault()}),onFocusOutside:_(r.onFocusOutside,c=>{const f=c.target;i().some(v=>{var l;return(l=v.ref.current)==null?void 0:l.contains(f)})&&c.preventDefault()}),onInteractOutside:_(r.onInteractOutside,()=>{h.current=!0}),onEntryFocus:s(c=>{p.wasKeyboardTriggerOpenRef.current||c.preventDefault()},"onEntryFocus"),onKeyDown:_(r.onKeyDown,c=>{if(["ArrowRight","ArrowLeft"].includes(c.key)){const f=c.target,g=f.hasAttribute("data-radix-menubar-subtrigger"),v=f.closest("[data-radix-menubar-content]")!==c.currentTarget,x=(M.dir==="rtl"?"ArrowRight":"ArrowLeft")===c.key;if(!x&&g||v&&x)return;let S=i().filter(G=>!G.disabled).map(G=>G.value);x&&S.reverse();const z=S.indexOf(p.value);S=M.loop?Nr(S,z+1):S.slice(z+1);const[Z]=S;Z&&M.onMenuOpen(Z)}},{checkForDefaultPrevented:!1}),style:{...r.style,"--radix-menubar-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-menubar-content-available-width":"var(--radix-popper-available-width)","--radix-menubar-content-available-height":"var(--radix-popper-available-height)","--radix-menubar-trigger-width":"var(--radix-popper-anchor-width)","--radix-menubar-trigger-height":"var(--radix-popper-anchor-height)"}})});be.displayName=V;var gr="MenubarGroup",Me=u.forwardRef((r,n)=>{const{__scopeMenubar:a,...t}=r,o=b(a);return e.jsx(We,{...o,...t,ref:n})});Me.displayName=gr;var hr="MenubarLabel",ge=u.forwardRef((r,n)=>{const{__scopeMenubar:a,...t}=r,o=b(a);return e.jsx(tr,{...o,...t,ref:n})});ge.displayName=hr;var xr="MenubarItem",he=u.forwardRef((r,n)=>{const{__scopeMenubar:a,...t}=r,o=b(a);return e.jsx(Xe,{...o,...t,ref:n})});he.displayName=xr;var fr="MenubarCheckboxItem",xe=u.forwardRef((r,n)=>{const{__scopeMenubar:a,...t}=r,o=b(a);return e.jsx(nr,{...o,...t,ref:n})});xe.displayName=fr;var vr="MenubarRadioGroup",fe=u.forwardRef((r,n)=>{const{__scopeMenubar:a,...t}=r,o=b(a);return e.jsx(or,{...o,...t,ref:n})});fe.displayName=vr;var Ir="MenubarRadioItem",ve=u.forwardRef((r,n)=>{const{__scopeMenubar:a,...t}=r,o=b(a);return e.jsx(sr,{...o,...t,ref:n})});ve.displayName=Ir;var Rr="MenubarItemIndicator",Ie=u.forwardRef((r,n)=>{const{__scopeMenubar:a,...t}=r,o=b(a);return e.jsx(ar,{...o,...t,ref:n})});Ie.displayName=Rr;var _r="MenubarSeparator",Re=u.forwardRef((r,n)=>{const{__scopeMenubar:a,...t}=r,o=b(a);return e.jsx(Ye,{...o,...t,ref:n})});Re.displayName=_r;var jr="MenubarArrow",Cr=u.forwardRef((r,n)=>{const{__scopeMenubar:a,...t}=r,o=b(a);return e.jsx(ur,{...o,...t,ref:n})});Cr.displayName=jr;var _e="MenubarSub",je=s(r=>{const{__scopeMenubar:n,children:a,open:t,onOpenChange:o,defaultOpen:R}=r,M=b(n),[p,i]=oe({prop:t,defaultProp:R??!1,onChange:o,caller:_e});return e.jsx(Je,{...M,open:p,onOpenChange:i,children:a})},"MenubarSub$1");je.displayName=_e;var Sr="MenubarSubTrigger",Ce=u.forwardRef((r,n)=>{const{__scopeMenubar:a,...t}=r,o=b(a);return e.jsx(Qe,{"data-radix-menubar-subtrigger":"",...o,...t,ref:n})});Ce.displayName=Sr;var Pr="MenubarSubContent",Se=u.forwardRef((r,n)=>{const{__scopeMenubar:a,...t}=r,o=b(a);return e.jsx(er,{...o,"data-radix-menubar-content":"",...t,ref:n,style:{...r.style,"--radix-menubar-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-menubar-content-available-width":"var(--radix-popper-available-width)","--radix-menubar-content-available-height":"var(--radix-popper-available-height)","--radix-menubar-trigger-width":"var(--radix-popper-anchor-width)","--radix-menubar-trigger-height":"var(--radix-popper-anchor-height)"}})});Se.displayName=Pr;function Nr(r,n){return r.map((a,t)=>r[(n+t)%r.length])}s(Nr,"wrapArray");var yr=ce,Er=pe,Tr=le,Ar=me,kr=be,Or=Me,wr=ge,Gr=he,Dr=xe,qr=fe,Lr=ve,Pe=Ie,Vr=Re,Fr=je,$r=Ce,Br=Se;/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kr=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M9 15h6",key:"cctwl0"}],["path",{d:"M12 18v-6",key:"17g6i2"}]],Ur=se("file-plus",Kr);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zr=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]],Zr=se("printer",zr),Hr="_menubar_kdie2_3",Wr="_trigger_kdie2_15",Xr="_content_kdie2_50",Yr="_subContent_kdie2_65",Jr="_item_kdie2_81",Qr="_subTrigger_kdie2_96",en="_indicatorItem_kdie2_140",rn="_indicator_kdie2_140",nn="_radioDot_kdie2_155",an="_chevron_kdie2_161",tn="_label_kdie2_167",on="_separator_kdie2_177",sn="_shortcut_kdie2_183",d={menubar:Hr,trigger:Wr,content:Xr,subContent:Yr,item:Jr,subTrigger:Qr,indicatorItem:en,indicator:rn,radioDot:nn,chevron:an,label:tn,separator:on,shortcut:sn};function T({className:r,...n}){return e.jsx(yr,{"data-slot":"menubar",className:I(d.menubar,r),...n})}s(T,"Menubar");function P(r){return e.jsx(Er,{"data-slot":"menubar-menu",...r})}s(P,"MenubarMenu");function Ne(r){return e.jsx(Or,{"data-slot":"menubar-group",...r})}s(Ne,"MenubarGroup");function K({container:r,...n}){const a=De();return e.jsx(Ar,{"data-slot":"menubar-portal",container:r??a??void 0,...n})}s(K,"MenubarPortal");function ye(r){return e.jsx(qr,{"data-slot":"menubar-radio-group",...r})}s(ye,"MenubarRadioGroup");function N({className:r,...n}){return e.jsx(Tr,{"data-slot":"menubar-trigger",className:I(d.trigger,r),...n})}s(N,"MenubarTrigger");function y({className:r,align:n="start",alignOffset:a=-4,sideOffset:t=8,...o}){return e.jsx(K,{children:e.jsx(kr,{"data-slot":"menubar-content",align:n,alignOffset:a,sideOffset:t,className:I(d.content,r),...o})})}s(y,"MenubarContent");function m({className:r,inset:n,variant:a="default",...t}){return e.jsx(Gr,{"data-slot":"menubar-item","data-inset":n,"data-variant":a,className:I(d.item,r),...t})}s(m,"MenubarItem");function F({className:r,children:n,checked:a,...t}){return e.jsxs(Dr,{"data-slot":"menubar-checkbox-item",className:I(d.item,d.indicatorItem,r),checked:a,...t,children:[e.jsx("span",{className:d.indicator,children:e.jsx(Pe,{children:e.jsx(Le,{})})}),n]})}s(F,"MenubarCheckboxItem");function w({className:r,children:n,...a}){return e.jsxs(Lr,{"data-slot":"menubar-radio-item",className:I(d.item,d.indicatorItem,r),...a,children:[e.jsx("span",{className:d.indicator,children:e.jsx(Pe,{children:e.jsx(Ve,{className:d.radioDot})})}),n]})}s(w,"MenubarRadioItem");function Ee({className:r,inset:n,...a}){return e.jsx(wr,{"data-slot":"menubar-label","data-inset":n,className:I(d.label,r),...a})}s(Ee,"MenubarLabel");function C({className:r,...n}){return e.jsx(Vr,{"data-slot":"menubar-separator",className:I(d.separator,r),...n})}s(C,"MenubarSeparator");function j({className:r,...n}){return e.jsx("span",{"data-slot":"menubar-shortcut",className:I(d.shortcut,r),...n})}s(j,"MenubarShortcut");function Te(r){return e.jsx(Fr,{"data-slot":"menubar-sub",...r})}s(Te,"MenubarSub");function Ae({className:r,inset:n,children:a,...t}){return e.jsxs($r,{"data-slot":"menubar-sub-trigger","data-inset":n,className:I(d.item,d.subTrigger,r),...t,children:[a,e.jsx(qe,{className:d.chevron})]})}s(Ae,"MenubarSubTrigger");function ke({className:r,...n}){return e.jsx(K,{children:e.jsx(Br,{"data-slot":"menubar-sub-content",className:I(d.content,d.subContent,r),...n})})}s(ke,"MenubarSubContent");T.__docgenInfo={description:`Barra de menus horizontal, como a de aplicativos desktop (Arquivo,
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
</Menubar>`,methods:[],displayName:"Menubar"};F.__docgenInfo={description:`Item com caixa de seleção.

@component
@param {MenubarCheckboxItemProps} props - Props do Radix \`Menubar.CheckboxItem\`.
@param {boolean | "indeterminate"} [props.checked] - Estado marcado.
@returns {React.ReactElement} O item de seleção.

@example
<MenubarCheckboxItem checked={grade} onCheckedChange={setGrade}>
  Mostrar grade
</MenubarCheckboxItem>`,methods:[],displayName:"MenubarCheckboxItem"};y.__docgenInfo={description:`Painel flutuante com os itens do menu, renderizado num portal.

@component
@param {MenubarContentProps} props - Props do Radix \`Menubar.Content\`.
@param {"start" | "center" | "end"} [props.align="start"] - Alinhamento com o gatilho.
@param {number} [props.alignOffset=-4] - Deslocamento no eixo do alinhamento.
@param {number} [props.sideOffset=8] - Distância do gatilho, em px.
@returns {React.ReactElement} O conteúdo do menu.

@example
<MenubarContent>
  <MenubarItem>Abrir</MenubarItem>
</MenubarContent>`,methods:[],displayName:"MenubarContent",props:{align:{defaultValue:{value:'"start"',computed:!1},required:!1},alignOffset:{defaultValue:{value:"-4",computed:!1},required:!1},sideOffset:{defaultValue:{value:"8",computed:!1},required:!1}}};Ne.__docgenInfo={description:`Agrupa itens relacionados dentro de um menu.

@component
@param {MenubarGroupProps} props - Props do Radix \`Menubar.Group\`.
@returns {React.ReactElement} O grupo.

@example
<MenubarGroup>
  <MenubarItem>Copiar</MenubarItem>
  <MenubarItem>Colar</MenubarItem>
</MenubarGroup>`,methods:[],displayName:"MenubarGroup"};m.__docgenInfo={description:`Item clicável do menu.

@component
@param {MenubarItemProps} props - Props do Radix \`Menubar.Item\`.
@param {boolean} [props.inset] - Recuo para alinhar com itens que têm indicador.
@param {"default" | "destructive"} [props.variant="default"] - Estilo do item.
@returns {React.ReactElement} O item.

@example
<MenubarItem variant="destructive">Excluir</MenubarItem>`,methods:[],displayName:"MenubarItem",props:{inset:{required:!1,tsType:{name:"boolean"},description:"Recuo à esquerda, para alinhar com itens que têm indicador."},variant:{required:!1,tsType:{name:"union",raw:'"default" | "destructive"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"destructive"'}]},description:"`destructive` para ações perigosas (excluir, sair).",defaultValue:{value:'"default"',computed:!1}}}};Ee.__docgenInfo={description:`Rótulo não interativo para um grupo de itens.

@component
@param {MenubarLabelProps} props - Props do Radix \`Menubar.Label\`.
@param {boolean} [props.inset] - Recuo para alinhar com itens que têm indicador.
@returns {React.ReactElement} O rótulo.

@example
<MenubarLabel>Perfis</MenubarLabel>`,methods:[],displayName:"MenubarLabel",props:{inset:{required:!1,tsType:{name:"boolean"},description:""}}};P.__docgenInfo={description:`Um menu da barra: junta um \`MenubarTrigger\` e um \`MenubarContent\`.

@component
@param {MenubarMenuProps} props - Props do Radix \`Menubar.Menu\`.
@returns {React.ReactElement} O menu.

@example
<MenubarMenu>
  <MenubarTrigger>Editar</MenubarTrigger>
  <MenubarContent>...</MenubarContent>
</MenubarMenu>`,methods:[],displayName:"MenubarMenu"};K.__docgenInfo={description:`Renderiza o conteúdo fora da hierarquia do DOM. Usa o contêiner do
\`PortalContainerProvider\`, quando houver.

@component
@param {MenubarPortalProps} props - Props do Radix \`Menubar.Portal\`.
@returns {React.ReactElement} O portal.

@example
<MenubarPortal>...</MenubarPortal>`,methods:[],displayName:"MenubarPortal"};ye.__docgenInfo={description:`Grupo de itens de escolha única (\`MenubarRadioItem\`).

@component
@param {MenubarRadioGroupProps} props - Props do Radix \`Menubar.RadioGroup\`.
@returns {React.ReactElement} O grupo de rádio.

@example
<MenubarRadioGroup value={perfil} onValueChange={setPerfil}>
  <MenubarRadioItem value="ana">Ana</MenubarRadioItem>
</MenubarRadioGroup>`,methods:[],displayName:"MenubarRadioGroup"};w.__docgenInfo={description:`Item de escolha única, dentro de um \`MenubarRadioGroup\`.

@component
@param {MenubarRadioItemProps} props - Props do Radix \`Menubar.RadioItem\`.
@param {string} props.value - Valor do item.
@returns {React.ReactElement} O item de rádio.

@example
<MenubarRadioItem value="ana">Ana</MenubarRadioItem>`,methods:[],displayName:"MenubarRadioItem"};C.__docgenInfo={description:`Linha divisória entre grupos de itens.

@component
@param {MenubarSeparatorProps} props - Props do Radix \`Menubar.Separator\`.
@returns {React.ReactElement} O separador.

@example
<MenubarSeparator />`,methods:[],displayName:"MenubarSeparator"};j.__docgenInfo={description:`Atalho de teclado exibido à direita de um item.

@component
@param {MenubarShortcutProps} props - Props nativas de \`<span>\`.
@returns {React.ReactElement} O atalho.

@example
<MenubarShortcut>⌘S</MenubarShortcut>`,methods:[],displayName:"MenubarShortcut"};Te.__docgenInfo={description:`Submenu: junta um \`MenubarSubTrigger\` e um \`MenubarSubContent\`.

@component
@param {MenubarSubProps} props - Props do Radix \`Menubar.Sub\`.
@returns {React.ReactElement} O submenu.

@example
<MenubarSub>
  <MenubarSubTrigger>Compartilhar</MenubarSubTrigger>
  <MenubarSubContent>...</MenubarSubContent>
</MenubarSub>`,methods:[],displayName:"MenubarSub"};ke.__docgenInfo={description:`Painel do submenu.

@component
@param {MenubarSubContentProps} props - Props do Radix \`Menubar.SubContent\`.
@returns {React.ReactElement} O conteúdo do submenu.

@example
<MenubarSubContent>
  <MenubarItem>E-mail</MenubarItem>
</MenubarSubContent>`,methods:[],displayName:"MenubarSubContent"};Ae.__docgenInfo={description:`Item que abre um submenu (com seta à direita).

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
<MenubarTrigger>Arquivo</MenubarTrigger>`,methods:[],displayName:"MenubarTrigger"};const $n={title:"Components/general/Menubar",component:T,tags:["autodocs"],argTypes:{loop:{control:{type:"boolean"},description:"Volta ao primeiro menu ao navegar com as setas depois do último"},dir:{options:["ltr","rtl"],control:{type:"radio"},description:"Direção da leitura"}}},Oe=s(()=>{const[r,n]=u.useState(!0),[a,t]=u.useState(!1);return e.jsxs(P,{children:[e.jsx(N,{children:"Exibir"}),e.jsxs(y,{children:[e.jsx(F,{checked:r,onCheckedChange:n,children:"Barra de favoritos"}),e.jsx(F,{checked:a,onCheckedChange:t,children:"URLs completas"}),e.jsx(C,{}),e.jsxs(m,{inset:!0,children:["Recarregar ",e.jsx(j,{children:"⌘R"})]}),e.jsxs(m,{inset:!0,disabled:!0,children:["Forçar recarga ",e.jsx(j,{children:"⇧⌘R"})]})]})]})},"ViewMenu"),we=s(()=>{const[r,n]=u.useState("ana");return e.jsxs(P,{children:[e.jsx(N,{children:"Perfis"}),e.jsxs(y,{children:[e.jsx(Ee,{inset:!0,children:"Perfil ativo"}),e.jsxs(ye,{value:r,onValueChange:n,children:[e.jsx(w,{value:"ana",children:"Ana"}),e.jsx(w,{value:"bruno",children:"Bruno"}),e.jsx(w,{value:"carla",children:"Carla"})]}),e.jsx(C,{}),e.jsx(m,{inset:!0,children:"Editar perfis…"})]})]})},"ProfilesMenu"),A={render:s(r=>e.jsxs(T,{...r,children:[e.jsxs(P,{children:[e.jsx(N,{children:"Arquivo"}),e.jsxs(y,{children:[e.jsxs(Ne,{children:[e.jsxs(m,{children:[e.jsx(Ur,{}),"Novo projeto ",e.jsx(j,{children:"⌘N"})]}),e.jsxs(m,{children:["Nova janela ",e.jsx(j,{children:"⌘⇧N"})]})]}),e.jsx(C,{}),e.jsxs(Te,{children:[e.jsx(Ae,{children:"Compartilhar"}),e.jsxs(ke,{children:[e.jsx(m,{children:"Copiar link"}),e.jsx(m,{children:"E-mail"}),e.jsx(m,{children:"Mensagem"})]})]}),e.jsx(C,{}),e.jsxs(m,{children:[e.jsx(Zr,{}),"Imprimir… ",e.jsx(j,{children:"⌘P"})]}),e.jsx(C,{}),e.jsxs(m,{variant:"destructive",children:[e.jsx(dr,{}),"Excluir projeto"]})]})]}),e.jsxs(P,{children:[e.jsx(N,{children:"Editar"}),e.jsxs(y,{children:[e.jsxs(m,{children:["Desfazer ",e.jsx(j,{children:"⌘Z"})]}),e.jsxs(m,{children:["Refazer ",e.jsx(j,{children:"⇧⌘Z"})]}),e.jsx(C,{}),e.jsx(m,{children:"Recortar"}),e.jsx(m,{children:"Copiar"}),e.jsx(m,{children:"Colar"})]})]}),e.jsx(Oe,{}),e.jsx(we,{})]}),"render")},k={render:s(r=>e.jsx(T,{...r,children:e.jsx(Oe,{})}),"render")},O={render:s(r=>e.jsx(T,{...r,children:e.jsx(we,{})}),"render")};var H,W,X;A.parameters={...A.parameters,docs:{...(H=A.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...(X=(W=A.parameters)==null?void 0:W.docs)==null?void 0:X.source}}};var Y,J,Q;k.parameters={...k.parameters,docs:{...(Y=k.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  render: args => <Menubar {...args}>
      <ViewMenu />
    </Menubar>
}`,...(Q=(J=k.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var ee,re,ne;O.parameters={...O.parameters,docs:{...(ee=O.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  render: args => <Menubar {...args}>
      <ProfilesMenu />
    </Menubar>
}`,...(ne=(re=O.parameters)==null?void 0:re.docs)==null?void 0:ne.source}}};const Bn=["Default","CheckboxItems","RadioItems"];export{k as CheckboxItems,A as Default,O as RadioItems,Bn as __namedExportsOrder,$n as default};
