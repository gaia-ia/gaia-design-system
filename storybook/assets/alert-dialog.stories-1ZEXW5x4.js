var ie=Object.defineProperty;var r=(t,o)=>ie(t,"name",{value:o,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{B as v}from"./index-0JKWWUE9.js";import{c as p}from"./clsx-DBe7CcG5.js";import{f as se}from"./portalContainer-G--ASSoU.js";import{r as s}from"./index-BTKtewIM.js";import{c as ce}from"./index-CVxSsH6X.js";import{u as Z}from"./index-BKa2ZyKm.js";import{h as ee,a as de,b as pe,d as ge,e as ue,c as oe,f as De,g as me,D as Ae}from"./index-CskyXfBl.js";import{c as fe}from"./dom-D5clMmLg.js";import{T as he}from"./trash-2-DbIaYDLE.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-DnXgWLmA.js";import"./index-CX8MsQtg.js";import"./index-zmhDRtRR.js";import"./index-Dpt15Cmv.js";import"./array-C4T5nVsL.js";import"./index-DyE7fsaP.js";import"./index-7rdC2_fx.js";import"./index-Yi2WvacX.js";import"./index-CO05WqVn.js";import"./aria-hidden-CSB5n4lA.js";var ve=Object.defineProperty,c=r((t,o)=>ve(t,"name",{value:o,configurable:!0}),"__name"),xe="AlertDialog",[Ce,go]=ce(xe,[ee]),d=ee(),_e=c(t=>{const{__scopeAlertDialog:o,...a}=t,l=d(o);return e.jsx(Ae,{...l,...a,modal:!0})},"AlertDialog"),je=s.forwardRef(c(r(function(o,a){const{__scopeAlertDialog:l,...n}=o,i=d(l);return e.jsx(de,{...i,...n,ref:a})},"AlertDialogTrigger2"),"AlertDialogTrigger")),Te=c(t=>{const{__scopeAlertDialog:o,...a}=t,l=d(o);return e.jsx(De,{...l,...a})},"AlertDialogPortal"),Pe=s.forwardRef(c(r(function(o,a){const{__scopeAlertDialog:l,...n}=o,i=d(l);return e.jsx(me,{...i,...n,ref:a})},"AlertDialogOverlay2"),"AlertDialogOverlay")),ye="AlertDialogContent",[Se,Ee]=Ce(ye),Oe=s.forwardRef(c(r(function(o,a){const{__scopeAlertDialog:l,children:n,...i}=o,x=d(l),C=s.useRef(null),ne=Z(a,C),R=s.useRef(null);return e.jsx(Se,{scope:l,cancelRef:R,children:e.jsx(pe,{role:"alertdialog",...x,...i,ref:ne,onOpenAutoFocus:fe(i.onOpenAutoFocus,u=>{var N;u.preventDefault(),(N=R.current)==null||N.focus({preventScroll:!0})}),onPointerDownOutside:r(u=>u.preventDefault(),"onPointerDownOutside"),onInteractOutside:r(u=>u.preventDefault(),"onInteractOutside"),children:n})})},"AlertDialogContent2"),"AlertDialogContent")),Re=s.forwardRef(c(r(function(o,a){const{__scopeAlertDialog:l,...n}=o,i=d(l);return e.jsx(ge,{...i,...n,ref:a})},"AlertDialogTitle2"),"AlertDialogTitle")),Ne=s.forwardRef(c(r(function(o,a){const{__scopeAlertDialog:l,...n}=o,i=d(l);return e.jsx(ue,{...i,...n,ref:a})},"AlertDialogDescription2"),"AlertDialogDescription")),Me=s.forwardRef(c(r(function(o,a){const{__scopeAlertDialog:l,...n}=o,i=d(l);return e.jsx(oe,{...i,...n,ref:a})},"AlertDialogAction2"),"AlertDialogAction")),ze="AlertDialogCancel",be=s.forwardRef(c(r(function(o,a){const{__scopeAlertDialog:l,...n}=o,{cancelRef:i}=Ee(ze,l),x=d(l),C=Z(a,i);return e.jsx(oe,{...x,...n,ref:C})},"AlertDialogCancel2"),"AlertDialogCancel"));const we="_alertDialogOverlay_jtsmd_1",qe="_alertDialogContent_jtsmd_16",Be="_alertDialogHeader_jtsmd_62",Fe="_alertDialogTitle_jtsmd_90",Ie="_alertDialogMedia_jtsmd_94",He="_alertDialogDescription_jtsmd_107",ke="_alertDialogFooter_jtsmd_131",g={alertDialogOverlay:we,alertDialogContent:qe,alertDialogHeader:Be,alertDialogTitle:Fe,alertDialogMedia:Ie,alertDialogDescription:He,alertDialogFooter:ke};function _(t){return e.jsx(_e,{"data-slot":"alert-dialog",...t})}r(_,"AlertDialog");function te(t){return e.jsx(je,{"data-slot":"alert-dialog-trigger",...t})}r(te,"AlertDialogTrigger");function ae(t){const o=se();return e.jsx(Te,{"data-slot":"alert-dialog-portal",container:o??void 0,...t})}r(ae,"AlertDialogPortal");function re({className:t,...o}){return e.jsx(Pe,{"data-slot":"alert-dialog-overlay",className:p(g.alertDialogOverlay,t),...o})}r(re,"AlertDialogOverlay");function j({className:t,size:o="default",...a}){return e.jsxs(ae,{children:[e.jsx(re,{}),e.jsx(Oe,{"data-slot":"alert-dialog-content","data-size":o,className:p(g.alertDialogContent,t),...a})]})}r(j,"AlertDialogContent");function T({className:t,...o}){return e.jsx("div",{"data-slot":"alert-dialog-header",className:p(g.alertDialogHeader,t),...o})}r(T,"AlertDialogHeader");function P({className:t,...o}){return e.jsx("div",{"data-slot":"alert-dialog-footer",className:p(g.alertDialogFooter,t),...o})}r(P,"AlertDialogFooter");function y({className:t,...o}){return e.jsx(Re,{"data-slot":"alert-dialog-title",className:p(g.alertDialogTitle,t),...o})}r(y,"AlertDialogTitle");function S({className:t,...o}){return e.jsx(Ne,{"data-slot":"alert-dialog-description",className:p(g.alertDialogDescription,t),...o})}r(S,"AlertDialogDescription");function le({className:t,...o}){return e.jsx("div",{"data-slot":"alert-dialog-media",className:p(g.alertDialogMedia,t),...o})}r(le,"AlertDialogMedia");function E({className:t,variant:o="default",size:a="default",...l}){return e.jsx(v,{variant:o,size:a,asChild:!0,children:e.jsx(Me,{"data-slot":"alert-dialog-action",className:t,...l})})}r(E,"AlertDialogAction");function O({className:t,variant:o="outline",size:a="default",...l}){return e.jsx(v,{variant:o,size:a,asChild:!0,children:e.jsx(be,{"data-slot":"alert-dialog-cancel",className:t,...l})})}r(O,"AlertDialogCancel");_.__docgenInfo={description:`Root of a modal dialog that interrupts the user and expects a response.
Unlike \`Dialog\`, it does not close on outside click.

@component
@param {AlertDialogProps} props - Props of Radix \`AlertDialog.Root\` (\`open\`, \`defaultOpen\`, \`onOpenChange\`).
@returns {JSX.Element} The alert dialog context provider.

@example
<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="outline">Excluir</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Excluir projeto?</AlertDialogTitle>
      <AlertDialogDescription>Essa ação não pode ser desfeita.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancelar</AlertDialogCancel>
      <AlertDialogAction variant="destructive">Excluir</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,methods:[],displayName:"AlertDialog"};E.__docgenInfo={description:`Confirms the action and closes the dialog. Rendered as a \`Button\`.

@component
@param {AlertDialogActionProps} props - Props of Radix \`AlertDialog.Action\` plus Button \`variant\` and \`size\`.
@param {"default" | "outline" | "secondary" | "ghost" | "destructive" | "link"} [props.variant="default"] - Button variant.
@param {"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"} [props.size="default"] - Button size.
@returns {JSX.Element} The action button.

@example
<AlertDialogAction variant="destructive">Excluir</AlertDialogAction>`,methods:[],displayName:"AlertDialogAction",props:{variant:{defaultValue:{value:'"default"',computed:!1},required:!1},size:{defaultValue:{value:'"default"',computed:!1},required:!1}}};O.__docgenInfo={description:`Dismisses the dialog without acting. Rendered as an outline \`Button\`;
receives focus when the dialog opens.

@component
@param {AlertDialogCancelProps} props - Props of Radix \`AlertDialog.Cancel\` plus Button \`variant\` and \`size\`.
@param {"default" | "outline" | "secondary" | "ghost" | "destructive" | "link"} [props.variant="outline"] - Button variant.
@param {"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"} [props.size="default"] - Button size.
@returns {JSX.Element} The cancel button.

@example
<AlertDialogCancel>Cancelar</AlertDialogCancel>`,methods:[],displayName:"AlertDialogCancel",props:{variant:{defaultValue:{value:'"outline"',computed:!1},required:!1},size:{defaultValue:{value:'"default"',computed:!1},required:!1}}};j.__docgenInfo={description:`Dialog panel, rendered in a portal with its overlay.

@component
@param {AlertDialogContentProps} props - Props of Radix \`AlertDialog.Content\` plus \`size\`.
@param {"default" | "sm"} [props.size="default"] - \`sm\` is narrower, centered and puts the footer buttons side by side.
@param {string} [props.className] - Additional CSS class names.
@returns {JSX.Element} The dialog panel.

@example
<AlertDialogContent size="sm">...</AlertDialogContent>`,methods:[],displayName:"AlertDialogContent",props:{size:{required:!1,tsType:{name:"union",raw:'"default" | "sm"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"sm"'}]},description:"",defaultValue:{value:'"default"',computed:!1}}}};S.__docgenInfo={description:`Accessible description of the alert dialog.

@component
@param {AlertDialogDescriptionProps} props - Props of Radix \`AlertDialog.Description\`.
@returns {JSX.Element} The description.

@example
<AlertDialogDescription>Essa ação não pode ser desfeita.</AlertDialogDescription>`,methods:[],displayName:"AlertDialogDescription"};P.__docgenInfo={description:`Holds the action buttons. Stacked on small screens, a row from 640px up.

@component
@param {AlertDialogFooterProps} props - Standard div props.
@returns {JSX.Element} The footer.

@example
<AlertDialogFooter>
  <AlertDialogCancel>Cancelar</AlertDialogCancel>
  <AlertDialogAction>Continuar</AlertDialogAction>
</AlertDialogFooter>`,methods:[],displayName:"AlertDialogFooter"};T.__docgenInfo={description:`Wraps the media, title and description at the top of the dialog.

@component
@param {AlertDialogHeaderProps} props - Standard div props.
@returns {JSX.Element} The header.

@example
<AlertDialogHeader>
  <AlertDialogTitle>Título</AlertDialogTitle>
  <AlertDialogDescription>Descrição</AlertDialogDescription>
</AlertDialogHeader>`,methods:[],displayName:"AlertDialogHeader"};le.__docgenInfo={description:`Optional icon or image tile shown in the header, before the title.

@component
@param {AlertDialogMediaProps} props - Standard div props.
@returns {JSX.Element} The media tile.

@example
<AlertDialogMedia>
  <TrashIcon />
</AlertDialogMedia>`,methods:[],displayName:"AlertDialogMedia"};re.__docgenInfo={description:`Backdrop behind the alert dialog.

@component
@param {AlertDialogOverlayProps} props - Props of Radix \`AlertDialog.Overlay\`.
@param {string} [props.className] - Additional CSS class names.
@returns {JSX.Element} The overlay.

@example
<AlertDialogOverlay />`,methods:[],displayName:"AlertDialogOverlay"};ae.__docgenInfo={description:`Renders its children in a portal (the \`PortalContainerProvider\` element,
or \`document.body\`).

@component
@param {AlertDialogPortalProps} props - Props of Radix \`AlertDialog.Portal\`.
@returns {JSX.Element} The portal.

@example
<AlertDialogPortal>
  <AlertDialogOverlay />
</AlertDialogPortal>`,methods:[],displayName:"AlertDialogPortal"};y.__docgenInfo={description:`Accessible title of the alert dialog.

@component
@param {AlertDialogTitleProps} props - Props of Radix \`AlertDialog.Title\`.
@returns {JSX.Element} The title.

@example
<AlertDialogTitle>Tem certeza?</AlertDialogTitle>`,methods:[],displayName:"AlertDialogTitle"};te.__docgenInfo={description:`Element that opens the alert dialog.

@component
@param {AlertDialogTriggerProps} props - Props of Radix \`AlertDialog.Trigger\` (supports \`asChild\`).
@returns {JSX.Element} The trigger.

@example
<AlertDialogTrigger asChild>
  <Button>Abrir</Button>
</AlertDialogTrigger>`,methods:[],displayName:"AlertDialogTrigger"};const Je=r(({title:t="Tem certeza?",description:o="Essa ação não pode ser desfeita. A conta e os dados serão excluídos dos nossos servidores.",size:a="default",actionVariant:l="default",withMedia:n=!1})=>e.jsxs(_,{children:[e.jsx(te,{asChild:!0,children:e.jsx(v,{variant:"outline",children:"Abrir alerta"})}),e.jsxs(j,{size:a,children:[e.jsxs(T,{children:[n&&e.jsx(le,{children:e.jsx(he,{})}),e.jsx(y,{children:t}),e.jsx(S,{children:o})]}),e.jsxs(P,{children:[e.jsx(O,{children:"Cancelar"}),e.jsx(E,{variant:l,children:"Continuar"})]})]})]}),"AlertDialogExample"),uo={title:"Components/general/AlertDialog",component:Je,tags:["autodocs"],argTypes:{title:{control:"text",description:"Título do alerta (AlertDialogTitle)"},description:{control:"text",description:"Texto de apoio (AlertDialogDescription)"},size:{options:["default","sm"],control:{type:"radio"},description:"Tamanho do AlertDialogContent: `sm` é mais estreito, centralizado e com botões lado a lado"},actionVariant:{options:["default","destructive"],control:{type:"radio"},description:"Variante do botão AlertDialogAction"},withMedia:{control:"boolean",description:"Mostra um ícone (AlertDialogMedia) no cabeçalho"}}},f={args:{}},D={args:{size:"sm",title:"Permitir acesso?",description:"O app poderá ver seus arquivos recentes."}},m={args:{withMedia:!0,actionVariant:"destructive",title:"Excluir projeto?",description:"Todos os arquivos do projeto serão apagados. Essa ação não pode ser desfeita."}},h={args:{size:"sm",withMedia:!0,actionVariant:"destructive",title:"Excluir arquivo?",description:"O arquivo vai para a lixeira por 30 dias."}},A={render:r(function(){const[o,a]=s.useState(!1),[l,n]=s.useState("nenhuma");return e.jsxs("div",{style:{display:"grid",gap:12,justifyItems:"start"},children:[e.jsx(v,{onClick:r(()=>a(!0),"onClick"),children:"Sair da conta"}),e.jsxs("span",{children:["Última escolha: ",l]}),e.jsx(_,{open:o,onOpenChange:a,children:e.jsxs(j,{children:[e.jsxs(T,{children:[e.jsx(y,{children:"Sair da conta?"}),e.jsx(S,{children:"Alterações não salvas serão perdidas."})]}),e.jsxs(P,{children:[e.jsx(O,{onClick:r(()=>n("cancelou"),"onClick"),children:"Ficar"}),e.jsx(E,{onClick:r(()=>n("saiu"),"onClick"),children:"Sair"})]})]})})]})},"Render")};var M,z,b;f.parameters={...f.parameters,docs:{...(M=f.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {}
}`,...(b=(z=f.parameters)==null?void 0:z.docs)==null?void 0:b.source}}};var w,q,B,F,I;D.parameters={...D.parameters,docs:{...(w=D.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    size: "sm",
    title: "Permitir acesso?",
    description: "O app poderá ver seus arquivos recentes."
  }
}`,...(B=(q=D.parameters)==null?void 0:q.docs)==null?void 0:B.source},description:{story:"Tamanho pequeno: centralizado e com os dois botões dividindo a largura.",...(I=(F=D.parameters)==null?void 0:F.docs)==null?void 0:I.description}}};var H,k,J,X,V;m.parameters={...m.parameters,docs:{...(H=m.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    withMedia: true,
    actionVariant: "destructive",
    title: "Excluir projeto?",
    description: "Todos os arquivos do projeto serão apagados. Essa ação não pode ser desfeita."
  }
}`,...(J=(k=m.parameters)==null?void 0:k.docs)==null?void 0:J.source},description:{story:"Com ícone no cabeçalho e ação destrutiva.",...(V=(X=m.parameters)==null?void 0:X.docs)==null?void 0:V.description}}};var $,L,U;h.parameters={...h.parameters,docs:{...($=h.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    size: "sm",
    withMedia: true,
    actionVariant: "destructive",
    title: "Excluir arquivo?",
    description: "O arquivo vai para a lixeira por 30 dias."
  }
}`,...(U=(L=h.parameters)==null?void 0:L.docs)==null?void 0:U.source}}};var W,G,K,Q,Y;A.parameters={...A.parameters,docs:{...(W=A.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: function Render() {
    const [open, setOpen] = useState(false);
    const [result, setResult] = useState("nenhuma");
    return <div style={{
      display: "grid",
      gap: 12,
      justifyItems: "start"
    }}>
        <Button onClick={() => setOpen(true)}>Sair da conta</Button>
        <span>Última escolha: {result}</span>
        <AlertDialog open={open} onOpenChange={setOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Sair da conta?</AlertDialogTitle>
              <AlertDialogDescription>
                Alterações não salvas serão perdidas.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setResult("cancelou")}>
                Ficar
              </AlertDialogCancel>
              <AlertDialogAction onClick={() => setResult("saiu")}>
                Sair
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>;
  }
}`,...(K=(G=A.parameters)==null?void 0:G.docs)==null?void 0:K.source},description:{story:"Controlado: o estado `open` fica no componente pai.",...(Y=(Q=A.parameters)==null?void 0:Q.docs)==null?void 0:Y.description}}};const Do=["Default","Pequeno","ComMidiaDestrutivo","PequenoComMidia","Controlado"];export{m as ComMidiaDestrutivo,A as Controlado,f as Default,D as Pequeno,h as PequenoComMidia,Do as __namedExportsOrder,uo as default};
