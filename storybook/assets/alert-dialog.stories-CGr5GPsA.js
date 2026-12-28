var ve=Object.defineProperty;var i=(o,t)=>ve(o,"name",{value:t,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{r as l}from"./index-BTKtewIM.js";import{B as v}from"./index-DuU9YlST.js";import{c}from"./clsx-DBe7CcG5.js";import{u as xe}from"./portalContainer-B83ki3VO.js";import{c as Ce}from"./index-Dmcs-aFu.js";import{u as Q,b as _e}from"./index-Is_GtufT.js";import{c as Z,R as ye,T as Te,W as je,C as Pe,b as Se,D as Ee,a as ee,P as Ne,O as Re}from"./index-CsIdF94y.js";import{c as Oe}from"./index-DkaQ5Psy.js";import{T as be}from"./trash-2-DbIaYDLE.js";import"./index-CRXplATn.js";import"./index-LmH21IaA.js";import"./index-DwpnCU7Y.js";import"./index-DarWrmAx.js";import"./index-CyvmFZYu.js";import"./index-CX8MsQtg.js";import"./index-eiDu6-Zx.js";import"./index-Eixs7D3d.js";import"./index-CtjSdJy4.js";import"./index-BfzjeOFm.js";import"./index-CRqn7NKM.js";import"./index-BbUaxElA.js";import"./createLucideIcon-BG9rLDXY.js";var oe="AlertDialog",[Me,Ro]=Ce(oe,[Z]),s=Z(),te=i(o=>{const{__scopeAlertDialog:t,...a}=o,r=s(t);return e.jsx(ye,{...r,...a,modal:!0})},"AlertDialog$1");te.displayName=oe;var we="AlertDialogTrigger",ae=l.forwardRef((o,t)=>{const{__scopeAlertDialog:a,...r}=o,n=s(a);return e.jsx(Te,{...n,...r,ref:t})});ae.displayName=we;var Ie="AlertDialogPortal",re=i(o=>{const{__scopeAlertDialog:t,...a}=o,r=s(t);return e.jsx(Ne,{...r,...a})},"AlertDialogPortal$1");re.displayName=Ie;var ze="AlertDialogOverlay",ie=l.forwardRef((o,t)=>{const{__scopeAlertDialog:a,...r}=o,n=s(a);return e.jsx(Re,{...n,...r,ref:t})});ie.displayName=ze;var p="AlertDialogContent",[qe,Be]=Me(p),Fe=_e("AlertDialogContent"),ne=l.forwardRef((o,t)=>{const{__scopeAlertDialog:a,children:r,...n}=o,x=s(a),A=l.useRef(null),he=Q(t,A),N=l.useRef(null);return e.jsx(je,{contentName:p,titleName:le,docsSlug:"alert-dialog",children:e.jsx(qe,{scope:a,cancelRef:N,children:e.jsxs(Pe,{role:"alertdialog",...x,...n,ref:he,onOpenAutoFocus:Oe(n.onOpenAutoFocus,g=>{var R;g.preventDefault(),(R=N.current)==null||R.focus({preventScroll:!0})}),onPointerDownOutside:i(g=>g.preventDefault(),"onPointerDownOutside"),onInteractOutside:i(g=>g.preventDefault(),"onInteractOutside"),children:[e.jsx(Fe,{children:r}),e.jsx($e,{contentRef:A})]})})})});ne.displayName=p;var le="AlertDialogTitle",se=l.forwardRef((o,t)=>{const{__scopeAlertDialog:a,...r}=o,n=s(a);return e.jsx(Se,{...n,...r,ref:t})});se.displayName=le;var ce="AlertDialogDescription",de=l.forwardRef((o,t)=>{const{__scopeAlertDialog:a,...r}=o,n=s(a);return e.jsx(Ee,{...n,...r,ref:t})});de.displayName=ce;var He="AlertDialogAction",pe=l.forwardRef((o,t)=>{const{__scopeAlertDialog:a,...r}=o,n=s(a);return e.jsx(ee,{...n,...r,ref:t})});pe.displayName=He;var ge="AlertDialogCancel",ue=l.forwardRef((o,t)=>{const{__scopeAlertDialog:a,...r}=o,{cancelRef:n}=Be(ge,a),x=s(a),A=Q(t,n);return e.jsx(ee,{...x,...r,ref:A})});ue.displayName=ge;var $e=i(({contentRef:o})=>{const t=`\`${p}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${p}\` by passing a \`${ce}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${p}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;return l.useEffect(()=>{var r;document.getElementById((r=o.current)==null?void 0:r.getAttribute("aria-describedby"))||console.warn(t)},[t,o]),null},"DescriptionWarning"),ke=te,Je=ae,Ve=re,Xe=ie,Le=ne,We=pe,Ge=ue,Ye=se,Ue=de;const Ke="_alertDialogOverlay_ppghr_1",Qe="_alertDialogContent_ppghr_16",Ze="_alertDialogHeader_ppghr_62",eo="_alertDialogTitle_ppghr_90",oo="_alertDialogMedia_ppghr_94",to="_alertDialogDescription_ppghr_107",ao="_alertDialogFooter_ppghr_131",d={alertDialogOverlay:Ke,alertDialogContent:Qe,alertDialogHeader:Ze,alertDialogTitle:eo,alertDialogMedia:oo,alertDialogDescription:to,alertDialogFooter:ao};function C(o){return e.jsx(ke,{"data-slot":"alert-dialog",...o})}i(C,"AlertDialog");function me(o){return e.jsx(Je,{"data-slot":"alert-dialog-trigger",...o})}i(me,"AlertDialogTrigger");function De(o){const t=xe();return e.jsx(Ve,{"data-slot":"alert-dialog-portal",container:t??void 0,...o})}i(De,"AlertDialogPortal");function Ae({className:o,...t}){return e.jsx(Xe,{"data-slot":"alert-dialog-overlay",className:c(d.alertDialogOverlay,o),...t})}i(Ae,"AlertDialogOverlay");function _({className:o,size:t="default",...a}){return e.jsxs(De,{children:[e.jsx(Ae,{}),e.jsx(Le,{"data-slot":"alert-dialog-content","data-size":t,className:c(d.alertDialogContent,o),...a})]})}i(_,"AlertDialogContent");function y({className:o,...t}){return e.jsx("div",{"data-slot":"alert-dialog-header",className:c(d.alertDialogHeader,o),...t})}i(y,"AlertDialogHeader");function T({className:o,...t}){return e.jsx("div",{"data-slot":"alert-dialog-footer",className:c(d.alertDialogFooter,o),...t})}i(T,"AlertDialogFooter");function j({className:o,...t}){return e.jsx(Ye,{"data-slot":"alert-dialog-title",className:c(d.alertDialogTitle,o),...t})}i(j,"AlertDialogTitle");function P({className:o,...t}){return e.jsx(Ue,{"data-slot":"alert-dialog-description",className:c(d.alertDialogDescription,o),...t})}i(P,"AlertDialogDescription");function fe({className:o,...t}){return e.jsx("div",{"data-slot":"alert-dialog-media",className:c(d.alertDialogMedia,o),...t})}i(fe,"AlertDialogMedia");function S({className:o,variant:t="default",size:a="default",...r}){return e.jsx(v,{variant:t,size:a,asChild:!0,children:e.jsx(We,{"data-slot":"alert-dialog-action",className:o,...r})})}i(S,"AlertDialogAction");function E({className:o,variant:t="outline",size:a="default",...r}){return e.jsx(v,{variant:t,size:a,asChild:!0,children:e.jsx(Ge,{"data-slot":"alert-dialog-cancel",className:o,...r})})}i(E,"AlertDialogCancel");C.__docgenInfo={description:`Root of a modal dialog that interrupts the user and expects a response.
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
      <AlertDialogAction>Excluir</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,methods:[],displayName:"AlertDialog"};S.__docgenInfo={description:`Confirms the action and closes the dialog. Rendered as a \`Button\`.

@component
@param {AlertDialogActionProps} props - Props of Radix \`AlertDialog.Action\` plus Button \`variant\` and \`size\`.
@param {"default" | "outline" | "secondary" | "ghost" | "destructive" | "link"} [props.variant="default"] - Button variant.
@param {"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"} [props.size="default"] - Button size.
@returns {JSX.Element} The action button.

@example
<AlertDialogAction variant="destructive">Excluir</AlertDialogAction>`,methods:[],displayName:"AlertDialogAction",props:{variant:{defaultValue:{value:'"default"',computed:!1},required:!1},size:{defaultValue:{value:'"default"',computed:!1},required:!1}}};E.__docgenInfo={description:`Dismisses the dialog without acting. Rendered as an outline \`Button\`;
receives focus when the dialog opens.

@component
@param {AlertDialogCancelProps} props - Props of Radix \`AlertDialog.Cancel\` plus Button \`variant\` and \`size\`.
@param {"default" | "outline" | "secondary" | "ghost" | "destructive" | "link"} [props.variant="outline"] - Button variant.
@param {"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"} [props.size="default"] - Button size.
@returns {JSX.Element} The cancel button.

@example
<AlertDialogCancel>Cancelar</AlertDialogCancel>`,methods:[],displayName:"AlertDialogCancel",props:{variant:{defaultValue:{value:'"outline"',computed:!1},required:!1},size:{defaultValue:{value:'"default"',computed:!1},required:!1}}};_.__docgenInfo={description:`Dialog panel, rendered in a portal with its overlay.

@component
@param {AlertDialogContentProps} props - Props of Radix \`AlertDialog.Content\` plus \`size\`.
@param {"default" | "sm"} [props.size="default"] - \`sm\` is narrower, centered and puts the footer buttons side by side.
@param {string} [props.className] - Additional CSS class names.
@returns {JSX.Element} The dialog panel.

@example
<AlertDialogContent size="sm">...</AlertDialogContent>`,methods:[],displayName:"AlertDialogContent",props:{size:{required:!1,tsType:{name:"union",raw:'"default" | "sm"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"sm"'}]},description:"",defaultValue:{value:'"default"',computed:!1}}}};P.__docgenInfo={description:`Accessible description of the alert dialog.

@component
@param {AlertDialogDescriptionProps} props - Props of Radix \`AlertDialog.Description\`.
@returns {JSX.Element} The description.

@example
<AlertDialogDescription>Essa ação não pode ser desfeita.</AlertDialogDescription>`,methods:[],displayName:"AlertDialogDescription"};T.__docgenInfo={description:`Holds the action buttons. Stacked on small screens, a row from 640px up.

@component
@param {AlertDialogFooterProps} props - Standard div props.
@returns {JSX.Element} The footer.

@example
<AlertDialogFooter>
  <AlertDialogCancel>Cancelar</AlertDialogCancel>
  <AlertDialogAction>Continuar</AlertDialogAction>
</AlertDialogFooter>`,methods:[],displayName:"AlertDialogFooter"};y.__docgenInfo={description:`Wraps the media, title and description at the top of the dialog.

@component
@param {AlertDialogHeaderProps} props - Standard div props.
@returns {JSX.Element} The header.

@example
<AlertDialogHeader>
  <AlertDialogTitle>Título</AlertDialogTitle>
  <AlertDialogDescription>Descrição</AlertDialogDescription>
</AlertDialogHeader>`,methods:[],displayName:"AlertDialogHeader"};fe.__docgenInfo={description:`Optional icon or image tile shown in the header, before the title.

@component
@param {AlertDialogMediaProps} props - Standard div props.
@returns {JSX.Element} The media tile.

@example
<AlertDialogMedia>
  <TrashIcon />
</AlertDialogMedia>`,methods:[],displayName:"AlertDialogMedia"};Ae.__docgenInfo={description:`Backdrop behind the alert dialog.

@component
@param {AlertDialogOverlayProps} props - Props of Radix \`AlertDialog.Overlay\`.
@param {string} [props.className] - Additional CSS class names.
@returns {JSX.Element} The overlay.

@example
<AlertDialogOverlay />`,methods:[],displayName:"AlertDialogOverlay"};De.__docgenInfo={description:`Renders its children in a portal (the \`PortalContainerProvider\` element,
or \`document.body\`).

@component
@param {AlertDialogPortalProps} props - Props of Radix \`AlertDialog.Portal\`.
@returns {JSX.Element} The portal.

@example
<AlertDialogPortal>
  <AlertDialogOverlay />
</AlertDialogPortal>`,methods:[],displayName:"AlertDialogPortal"};j.__docgenInfo={description:`Accessible title of the alert dialog.

@component
@param {AlertDialogTitleProps} props - Props of Radix \`AlertDialog.Title\`.
@returns {JSX.Element} The title.

@example
<AlertDialogTitle>Tem certeza?</AlertDialogTitle>`,methods:[],displayName:"AlertDialogTitle"};me.__docgenInfo={description:`Element that opens the alert dialog.

@component
@param {AlertDialogTriggerProps} props - Props of Radix \`AlertDialog.Trigger\` (supports \`asChild\`).
@returns {JSX.Element} The trigger.

@example
<AlertDialogTrigger asChild>
  <Button>Abrir</Button>
</AlertDialogTrigger>`,methods:[],displayName:"AlertDialogTrigger"};const ro=i(({title:o="Tem certeza?",description:t="Essa ação não pode ser desfeita. A conta e os dados serão excluídos dos nossos servidores.",size:a="default",actionVariant:r="default",withMedia:n=!1})=>e.jsxs(C,{children:[e.jsx(me,{asChild:!0,children:e.jsx(v,{variant:"outline",children:"Abrir alerta"})}),e.jsxs(_,{size:a,children:[e.jsxs(y,{children:[n&&e.jsx(fe,{children:e.jsx(be,{})}),e.jsx(j,{children:o}),e.jsx(P,{children:t})]}),e.jsxs(T,{children:[e.jsx(E,{children:"Cancelar"}),e.jsx(S,{variant:r,children:"Continuar"})]})]})]}),"AlertDialogExample"),Oo={title:"Components/general/AlertDialog",component:ro,tags:["autodocs"],argTypes:{title:{control:"text",description:"Título do alerta (AlertDialogTitle)"},description:{control:"text",description:"Texto de apoio (AlertDialogDescription)"},size:{options:["default","sm"],control:{type:"radio"},description:"Tamanho do AlertDialogContent: `sm` é mais estreito, centralizado e com botões lado a lado"},actionVariant:{options:["default","destructive"],control:{type:"radio"},description:"Variante do botão AlertDialogAction"},withMedia:{control:"boolean",description:"Mostra um ícone (AlertDialogMedia) no cabeçalho"}}},f={args:{}},u={args:{size:"sm",title:"Permitir acesso?",description:"O app poderá ver seus arquivos recentes."}},m={args:{withMedia:!0,actionVariant:"destructive",title:"Excluir projeto?",description:"Todos os arquivos do projeto serão apagados. Essa ação não pode ser desfeita."}},h={args:{size:"sm",withMedia:!0,actionVariant:"destructive",title:"Excluir arquivo?",description:"O arquivo vai para a lixeira por 30 dias."}},D={render:i(function(){const[t,a]=l.useState(!1),[r,n]=l.useState("nenhuma");return e.jsxs("div",{style:{display:"grid",gap:12,justifyItems:"start"},children:[e.jsx(v,{onClick:i(()=>a(!0),"onClick"),children:"Sair da conta"}),e.jsxs("span",{children:["Última escolha: ",r]}),e.jsx(C,{open:t,onOpenChange:a,children:e.jsxs(_,{children:[e.jsxs(y,{children:[e.jsx(j,{children:"Sair da conta?"}),e.jsx(P,{children:"Alterações não salvas serão perdidas."})]}),e.jsxs(T,{children:[e.jsx(E,{onClick:i(()=>n("cancelou"),"onClick"),children:"Ficar"}),e.jsx(S,{onClick:i(()=>n("saiu"),"onClick"),children:"Sair"})]})]})})]})},"Render")};var O,b,M;f.parameters={...f.parameters,docs:{...(O=f.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {}
}`,...(M=(b=f.parameters)==null?void 0:b.docs)==null?void 0:M.source}}};var w,I,z,q,B;u.parameters={...u.parameters,docs:{...(w=u.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    size: "sm",
    title: "Permitir acesso?",
    description: "O app poderá ver seus arquivos recentes."
  }
}`,...(z=(I=u.parameters)==null?void 0:I.docs)==null?void 0:z.source},description:{story:"Tamanho pequeno: centralizado e com os dois botões dividindo a largura.",...(B=(q=u.parameters)==null?void 0:q.docs)==null?void 0:B.description}}};var F,H,$,k,J;m.parameters={...m.parameters,docs:{...(F=m.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    withMedia: true,
    actionVariant: "destructive",
    title: "Excluir projeto?",
    description: "Todos os arquivos do projeto serão apagados. Essa ação não pode ser desfeita."
  }
}`,...($=(H=m.parameters)==null?void 0:H.docs)==null?void 0:$.source},description:{story:"Com ícone no cabeçalho e ação destrutiva.",...(J=(k=m.parameters)==null?void 0:k.docs)==null?void 0:J.description}}};var V,X,L;h.parameters={...h.parameters,docs:{...(V=h.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    size: "sm",
    withMedia: true,
    actionVariant: "destructive",
    title: "Excluir arquivo?",
    description: "O arquivo vai para a lixeira por 30 dias."
  }
}`,...(L=(X=h.parameters)==null?void 0:X.docs)==null?void 0:L.source}}};var W,G,Y,U,K;D.parameters={...D.parameters,docs:{...(W=D.parameters)==null?void 0:W.docs,source:{originalSource:`{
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
}`,...(Y=(G=D.parameters)==null?void 0:G.docs)==null?void 0:Y.source},description:{story:"Controlado: o estado `open` fica no componente pai.",...(K=(U=D.parameters)==null?void 0:U.docs)==null?void 0:K.description}}};const bo=["Default","Pequeno","ComMidiaDestrutivo","PequenoComMidia","Controlado"];export{m as ComMidiaDestrutivo,D as Controlado,f as Default,u as Pequeno,h as PequenoComMidia,bo as __namedExportsOrder,Oo as default};
