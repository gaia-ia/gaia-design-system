var z=Object.defineProperty;var o=(n,a)=>z(n,"name",{value:a,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{c as m}from"./clsx-DBe7CcG5.js";import{c as W}from"./createLucideIcon-BG9rLDXY.js";import{C as F}from"./circle-check-CFXPs_yv.js";import{T as G}from"./triangle-alert-D3b9_n8i.js";import{I as U}from"./info-FmO7D4rV.js";import"./index-BTKtewIM.js";/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],J=W("circle-alert",B);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L=[["path",{d:"M12 19h8",key:"baeox8"}],["path",{d:"m4 17 6-6-6-6",key:"1yngyt"}]],P=W("terminal",L),M="_alert_7j3yi_1",O="_alertTitle_7j3yi_29",R="_alertDescription_7j3yi_36",$="_variantDefault_7j3yi_51",H="_variantDestructive_7j3yi_61",K="_variantSuccess_7j3yi_67",Q="_variantWarning_7j3yi_73",Y="_variantInfo_7j3yi_79",s={alert:M,alertTitle:O,alertDescription:R,variantDefault:$,variantDestructive:H,variantSuccess:K,variantWarning:Q,variantInfo:Y},Z={default:s.variantDefault,destructive:s.variantDestructive,success:s.variantSuccess,warning:s.variantWarning,info:s.variantInfo};function i({className:n,variant:a="default",...X}){return e.jsx("div",{"data-slot":"alert","data-variant":a,role:"alert",className:m(s.alert,Z[a],n),...X})}o(i,"Alert");function r({className:n,...a}){return e.jsx("div",{"data-slot":"alert-title",className:m(s.alertTitle,n),...a})}o(r,"AlertTitle");function t({className:n,...a}){return e.jsx("div",{"data-slot":"alert-description",className:m(s.alertDescription,n),...a})}o(t,"AlertDescription");i.__docgenInfo={description:`Displays a callout for user attention (\`role="alert"\`).

An optional icon can be passed as the first child; title and description
align to the column next to it.

@component
@param {AlertProps} props - Standard div props plus \`variant\`.
@param {"default" | "destructive" | "success" | "warning" | "info"} [props.variant="default"] - Visual style of the alert.
@param {string} [props.className] - Additional CSS class names.
@returns {JSX.Element} The alert container.

@example
<Alert variant="destructive">
  <CircleAlertIcon />
  <AlertTitle>Erro</AlertTitle>
  <AlertDescription>Sua sessão expirou.</AlertDescription>
</Alert>`,methods:[],displayName:"Alert",props:{variant:{required:!1,tsType:{name:"union",raw:`| "default"
| "destructive"
| "success"
| "warning"
| "info"`,elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"destructive"'},{name:"literal",value:'"success"'},{name:"literal",value:'"warning"'},{name:"literal",value:'"info"'}]},description:"",defaultValue:{value:'"default"',computed:!1}}}};t.__docgenInfo={description:`Body text of an \`Alert\`. Accepts paragraphs, lists and other content.

@component
@param {AlertDescriptionProps} props - Standard div props.
@returns {JSX.Element} The alert description.

@example
<AlertDescription>
  <p>Verifique os dados e tente de novo.</p>
</AlertDescription>`,methods:[],displayName:"AlertDescription"};r.__docgenInfo={description:`Title of an \`Alert\`. Truncated to a single line.

@component
@param {AlertTitleProps} props - Standard div props.
@returns {JSX.Element} The alert title.

@example
<AlertTitle>Alterações salvas</AlertTitle>`,methods:[],displayName:"AlertTitle"};const le={title:"Components/general/Alert",component:i,tags:["autodocs"],argTypes:{variant:{options:["default","destructive","success","warning","info"],control:{type:"radio"},description:"Estilo visual do alerta"},children:{control:!1,description:"Conteúdo: ícone opcional como primeiro filho, AlertTitle e AlertDescription"}},decorators:[n=>e.jsx("div",{style:{maxWidth:480},children:e.jsx(n,{})})]},p={args:{variant:"default",children:e.jsxs(e.Fragment,{children:[e.jsx(P,{}),e.jsx(r,{children:"Atenção!"}),e.jsx(t,{children:"Você pode adicionar componentes ao seu app pela linha de comando."})]})}},u={args:{variant:"destructive",children:e.jsxs(e.Fragment,{children:[e.jsx(J,{}),e.jsx(r,{children:"Não foi possível processar o pagamento."}),e.jsxs(t,{children:[e.jsx("p",{children:"Verifique os dados de cobrança e tente de novo."}),e.jsxs("ul",{style:{paddingInlineStart:20,listStyle:"disc"},children:[e.jsx("li",{children:"Confira os dados do cartão"}),e.jsx("li",{children:"Garanta saldo suficiente"}),e.jsx("li",{children:"Verifique o endereço de cobrança"})]})]})]})}},l={args:{children:e.jsxs(e.Fragment,{children:[e.jsx(r,{children:"Atualização disponível"}),e.jsx(t,{children:"Uma nova versão está pronta para instalar."})]})}},c={args:{children:e.jsxs(e.Fragment,{children:[e.jsx(F,{}),e.jsx(r,{children:"Alterações salvas com sucesso."})]})}},d={render:o(()=>e.jsxs("div",{style:{display:"grid",gap:12},children:[e.jsxs(i,{children:[e.jsx(P,{}),e.jsx(r,{children:"Default"}),e.jsx(t,{children:"Informação neutra sobre o sistema."})]}),e.jsxs(i,{variant:"destructive",children:[e.jsx(J,{}),e.jsx(r,{children:"Destructive"}),e.jsx(t,{children:"Sua sessão expirou. Entre de novo."})]}),e.jsxs(i,{variant:"success",children:[e.jsx(F,{}),e.jsx(r,{children:"Success"}),e.jsx(t,{children:"Campanha publicada."})]}),e.jsxs(i,{variant:"warning",children:[e.jsx(G,{}),e.jsx(r,{children:"Warning"}),e.jsx(t,{children:"Seu plano vence em 3 dias."})]}),e.jsxs(i,{variant:"info",children:[e.jsx(U,{}),e.jsx(r,{children:"Info"}),e.jsx(t,{children:"Novos modelos chegam na próxima semana."})]})]}),"render")};var v,A,f;p.parameters={...p.parameters,docs:{...(v=p.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    variant: "default",
    children: <>
        <TerminalIcon />
        <AlertTitle>Atenção!</AlertTitle>
        <AlertDescription>
          Você pode adicionar componentes ao seu app pela linha de comando.
        </AlertDescription>
      </>
  }
}`,...(f=(A=p.parameters)==null?void 0:A.docs)==null?void 0:f.source}}};var h,x,g;u.parameters={...u.parameters,docs:{...(h=u.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    variant: "destructive",
    children: <>
        <CircleAlertIcon />
        <AlertTitle>Não foi possível processar o pagamento.</AlertTitle>
        <AlertDescription>
          <p>Verifique os dados de cobrança e tente de novo.</p>
          <ul style={{
          paddingInlineStart: 20,
          listStyle: "disc"
        }}>
            <li>Confira os dados do cartão</li>
            <li>Garanta saldo suficiente</li>
            <li>Verifique o endereço de cobrança</li>
          </ul>
        </AlertDescription>
      </>
  }
}`,...(g=(x=u.parameters)==null?void 0:x.docs)==null?void 0:g.source}}};var j,T,D,y,_;l.parameters={...l.parameters,docs:{...(j=l.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    children: <>
        <AlertTitle>Atualização disponível</AlertTitle>
        <AlertDescription>
          Uma nova versão está pronta para instalar.
        </AlertDescription>
      </>
  }
}`,...(D=(T=l.parameters)==null?void 0:T.docs)==null?void 0:D.source},description:{story:"Sem ícone: título e descrição ocupam toda a largura.",...(_=(y=l.parameters)==null?void 0:y.docs)==null?void 0:_.description}}};var S,I,C,N,V;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    children: <>
        <CircleCheckIcon />
        <AlertTitle>Alterações salvas com sucesso.</AlertTitle>
      </>
  }
}`,...(C=(I=c.parameters)==null?void 0:I.docs)==null?void 0:C.source},description:{story:"Só o título, sem descrição.",...(V=(N=c.parameters)==null?void 0:N.docs)==null?void 0:V.description}}};var b,k,w,E,q;d.parameters={...d.parameters,docs:{...(b=d.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "grid",
    gap: 12
  }}>
      <Alert>
        <TerminalIcon />
        <AlertTitle>Default</AlertTitle>
        <AlertDescription>Informação neutra sobre o sistema.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <CircleAlertIcon />
        <AlertTitle>Destructive</AlertTitle>
        <AlertDescription>Sua sessão expirou. Entre de novo.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <CircleCheckIcon />
        <AlertTitle>Success</AlertTitle>
        <AlertDescription>Campanha publicada.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <TriangleAlertIcon />
        <AlertTitle>Warning</AlertTitle>
        <AlertDescription>Seu plano vence em 3 dias.</AlertDescription>
      </Alert>
      <Alert variant="info">
        <InfoIcon />
        <AlertTitle>Info</AlertTitle>
        <AlertDescription>
          Novos modelos chegam na próxima semana.
        </AlertDescription>
      </Alert>
    </div>
}`,...(w=(k=d.parameters)==null?void 0:k.docs)==null?void 0:w.source},description:{story:"Todas as variantes, incluindo os status suaves (success, warning, info).",...(q=(E=d.parameters)==null?void 0:E.docs)==null?void 0:q.description}}};const ce=["Default","Destructive","SemIcone","SoTitulo","Variantes"];export{p as Default,u as Destructive,l as SemIcone,c as SoTitulo,d as Variantes,ce as __namedExportsOrder,le as default};
