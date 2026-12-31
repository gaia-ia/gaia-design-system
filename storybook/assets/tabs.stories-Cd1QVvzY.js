var Z=Object.defineProperty;var r=(t,a)=>Z(t,"name",{value:a,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{c as w}from"./clsx-DBe7CcG5.js";import{r as m}from"./index-BTKtewIM.js";import{c as j,e as ee}from"./dom-D5clMmLg.js";import{c as ae}from"./index-CVxSsH6X.js";import{c as Q,a as ne,R as te}from"./index-rGLrgXZg.js";import{P as re}from"./index-CO05WqVn.js";import{P as I}from"./index-DnXgWLmA.js";import{u as se}from"./index-BbBQQHoS.js";import{u as ie}from"./index-7rdC2_fx.js";import{u as oe}from"./index-DyE7fsaP.js";import"./index-Dpt15Cmv.js";import"./index-CX8MsQtg.js";import"./array-C4T5nVsL.js";import"./index-Bnli3EYL.js";import"./index-BKa2ZyKm.js";import"./index-zmhDRtRR.js";import"./index-Dnsu9ash.js";var le=Object.defineProperty,f=r((t,a)=>le(t,"name",{value:a,configurable:!0}),"__name"),X={Automatic:"automatic",Manual:"manual"},S="Tabs",[ce,ze]=ae(S,[Q]),Y=Q(),[ue,N]=ce(S),de=m.forwardRef(f(r(function(a,d){const{__scopeTabs:b,value:o,onValueChange:c,defaultValue:T,orientation:l="horizontal",dir:g,activationMode:x=X.Automatic,...C}=a,u=se(g),[p,n]=ie({prop:o,onChange:c,defaultProp:T??"",caller:S});return e.jsx(ue,{scope:b,baseId:oe(),value:p,onValueChange:n,orientation:l,dir:u,activationMode:x,children:e.jsx(I.div,{dir:u,"data-orientation":l,...C,ref:d})})},"Tabs2"),"Tabs")),pe="TabsList",be=m.forwardRef(f(r(function(a,d){const{__scopeTabs:b,loop:o=!0,...c}=a,T=N(pe,b),l=Y(b);return e.jsx(ne,{asChild:!0,...l,orientation:T.orientation,dir:T.dir,loop:o,children:e.jsx(I.div,{role:"tablist","aria-orientation":T.orientation,...c,ref:d})})},"TabsList2"),"TabsList")),Te="TabsTrigger",ge=m.forwardRef(f(r(function(a,d){const{__scopeTabs:b,value:o,disabled:c=!1,...T}=a,l=N(Te,b),g=Y(b),x=P(l.baseId,o),C=E(l.baseId,o),u=o===l.value,p=m.useRef(!1);return e.jsx(te,{asChild:!0,...g,focusable:!c,active:u,onRovingFocus:r(n=>{if(!(u||c||l.activationMode===X.Manual))switch(n){case"prev":case"next":case"first":case"last":{l.onValueChange(o);break}}},"onRovingFocus"),children:e.jsx(I.button,{type:"button",role:"tab","aria-selected":u,"aria-controls":C,"data-state":u?"active":"inactive","data-disabled":c?"":void 0,disabled:c,id:x,...T,ref:d,onMouseDown:j(a.onMouseDown,n=>{!c&&n.button===0&&n.ctrlKey===!1?(n.currentTarget.focus({focusVisible:!1}),l.onValueChange(o)):n.preventDefault()}),onBlur:j(a.onBlur,()=>{p.current=!1},{checkForDefaultPrevented:!1}),onClick:j(a.onClick,n=>{if(p.current){p.current=!1;return}!c&&!u&&n.detail===0&&n.button===0&&!n.ctrlKey&&ee(n.target)&&n.currentTarget.contains(n.target)&&(n.currentTarget.focus({focusVisible:!1}),l.onValueChange(o))}),onKeyDown:j(a.onKeyDown,n=>{c||n.target!==n.currentTarget||[" ","Enter"].includes(n.key)&&(p.current=!0,l.onValueChange(o))}),onKeyUp:j(a.onKeyUp,n=>{n.target===n.currentTarget&&[" ","Enter"].includes(n.key)&&setTimeout(()=>{p.current=!1})},{checkForDefaultPrevented:!1})})})},"TabsTrigger2"),"TabsTrigger")),me="TabsContent",ve=m.forwardRef(f(r(function(a,d){const{__scopeTabs:b,value:o,forceMount:c,children:T,...l}=a,g=N(me,b),x=P(g.baseId,o),C=E(g.baseId,o),u=o===g.value,p=m.useRef(u);return m.useEffect(()=>{const n=requestAnimationFrame(()=>p.current=!1);return()=>{cancelAnimationFrame(n),p.current=!0}},[]),e.jsx(re,{present:c||u,children:r(({present:n})=>e.jsx(I.div,{"data-state":u?"active":"inactive","data-orientation":g.orientation,role:"tabpanel","aria-labelledby":x,hidden:!n,id:C,tabIndex:0,...l,ref:d,style:{...a.style,animationDuration:p.current?"0s":void 0},children:n&&T}),"children")})},"TabsContent2"),"TabsContent"));function P(t,a){return`${t}-trigger-${a}`}r(P,"makeTriggerId");f(P,"makeTriggerId");function E(t,a){return`${t}-content-${a}`}r(E,"makeContentId");f(E,"makeContentId");const fe="_root_1fw5x_1",he="_list_1fw5x_10",xe="_trigger_1fw5x_40",Ce="_content_1fw5x_143",A={root:fe,list:he,trigger:xe,content:Ce};function v({className:t,orientation:a="horizontal",...d}){return e.jsx(de,{"data-slot":"tabs","data-orientation":a,orientation:a,className:w(A.root,t),...d})}r(v,"Tabs");function h({className:t,variant:a="default",...d}){return e.jsx(be,{"data-slot":"tabs-list","data-variant":a,className:w(A.list,t),...d})}r(h,"TabsList");function s({className:t,...a}){return e.jsx(ge,{"data-slot":"tabs-trigger",className:w(A.trigger,t),...a})}r(s,"TabsTrigger");function i({className:t,...a}){return e.jsx(ve,{"data-slot":"tabs-content",className:w(A.content,t),...a})}r(i,"TabsContent");v.__docgenInfo={description:`A tabbed interface component built on Radix UI primitives.
Organizes content into multiple panels, with only one panel visible at a time.

@component
@param {TabsProps} props - The tabs root props.
@param {"horizontal" | "vertical"} [props.orientation="horizontal"] - The orientation of the tab list.
@param {string} [props.defaultValue] - The value of the tab to be active by default.
@param {string} [props.value] - The controlled active tab value.
@param {(value: string) => void} [props.onValueChange] - Callback fired when the active tab changes.
@param {string} [props.className] - Additional CSS class names to apply.
@returns {React.ReactElement} The rendered tabs root element.

@example
<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
</Tabs>

@example
// Vertical orientation
<Tabs defaultValue="tab1" orientation="vertical">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
</Tabs>`,methods:[],displayName:"Tabs",props:{orientation:{defaultValue:{value:'"horizontal"',computed:!1},required:!1}}};i.__docgenInfo={description:`The content panel associated with a tab trigger.
Only the content for the active tab is rendered.

@component
@param {React.ComponentProps<typeof TabsPrimitive.Content>} props - The tab content props.
@param {string} props.value - The unique value that associates the content with a trigger.
@param {string} [props.className] - Additional CSS class names to apply.
@returns {React.ReactElement} The rendered tab content element.

@example
<TabsContent value="tab1">
  <p>Content for tab 1</p>
</TabsContent>`,methods:[],displayName:"TabsContent"};h.__docgenInfo={description:`A container for tab triggers that provides visual grouping and layout.

@component
@param {TabsListProps} props - The tabs list props.
@param {"default" | "line"} [props.variant="default"] - The visual style variant.

- \`"default"\`: Contained style with background.
- \`"line"\`: Minimal style with underline indicator.

@param {string} [props.className] - Additional CSS class names to apply.
@returns {React.ReactElement} The rendered tabs list element.

@example
<TabsList>
  <TabsTrigger value="tab1">Tab 1</TabsTrigger>
</TabsList>

@example
// Line variant
<TabsList variant="line">
  <TabsTrigger value="tab1">Tab 1</TabsTrigger>
</TabsList>`,methods:[],displayName:"TabsList",props:{variant:{required:!1,tsType:{name:"union",raw:'"default" | "line"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"line"'}]},description:"",defaultValue:{value:'"default"',computed:!1}}}};s.__docgenInfo={description:`A button that activates its associated tab panel.

@component
@param {React.ComponentProps<typeof TabsPrimitive.Trigger>} props - The tab trigger props.
@param {string} props.value - The unique value that associates the trigger with a content panel.
@param {boolean} [props.disabled] - When true, prevents the user from interacting with the tab.
@param {string} [props.className] - Additional CSS class names to apply.
@returns {React.ReactElement} The rendered tab trigger element.

@example
<TabsTrigger value="tab1">Tab 1</TabsTrigger>

@example
// Disabled trigger
<TabsTrigger value="tab2" disabled>Tab 2</TabsTrigger>`,methods:[],displayName:"TabsTrigger"};const $e={title:"Components/general/Tabs",component:v,tags:["autodocs"]},_=r(()=>e.jsxs(v,{defaultValue:"account",children:[e.jsxs(h,{children:[e.jsx(s,{value:"account",children:"Conta"}),e.jsx(s,{value:"password",children:"Senha"}),e.jsx(s,{value:"settings",children:"Configurações"})]}),e.jsx(i,{value:"account",children:e.jsx("p",{children:"Gerencie as informações da sua conta, como nome e e-mail."})}),e.jsx(i,{value:"password",children:e.jsx("p",{children:"Atualize sua senha para manter sua conta segura."})}),e.jsx(i,{value:"settings",children:e.jsx("p",{children:"Ajuste as configurações gerais do sistema."})})]}),"Default"),y=r(()=>e.jsxs(v,{defaultValue:"overview",children:[e.jsxs(h,{variant:"line",children:[e.jsx(s,{value:"overview",children:"Visão Geral"}),e.jsx(s,{value:"analytics",children:"Análises"}),e.jsx(s,{value:"reports",children:"Relatórios"})]}),e.jsx(i,{value:"overview",children:e.jsx("p",{children:"Resumo das principais métricas e indicadores."})}),e.jsx(i,{value:"analytics",children:e.jsx("p",{children:"Dados detalhados de uso e comportamento."})}),e.jsx(i,{value:"reports",children:e.jsx("p",{children:"Relatórios exportáveis com histórico completo."})})]}),"LineVariant"),V=r(()=>e.jsxs(v,{defaultValue:"profile",orientation:"vertical",children:[e.jsxs(h,{children:[e.jsx(s,{value:"profile",children:"Perfil"}),e.jsx(s,{value:"notifications",children:"Notificações"}),e.jsx(s,{value:"billing",children:"Cobrança"})]}),e.jsx(i,{value:"profile",children:e.jsx("p",{children:"Edite suas informações de perfil e foto."})}),e.jsx(i,{value:"notifications",children:e.jsx("p",{children:"Configure suas preferências de notificação."})}),e.jsx(i,{value:"billing",children:e.jsx("p",{children:"Gerencie seu plano e métodos de pagamento."})})]}),"Vertical"),R=r(()=>e.jsxs(v,{defaultValue:"active",children:[e.jsxs(h,{children:[e.jsx(s,{value:"active",children:"Ativa"}),e.jsx(s,{value:"disabled",disabled:!0,children:"Desabilitada"}),e.jsx(s,{value:"other",children:"Outra"})]}),e.jsx(i,{value:"active",children:e.jsx("p",{children:"Esta aba está ativa e pode ser selecionada."})}),e.jsx(i,{value:"disabled",children:e.jsx("p",{children:"Este conteúdo não pode ser acessado."})}),e.jsx(i,{value:"other",children:e.jsx("p",{children:"Outra aba disponível para interação."})})]}),"Disabled"),L=r(()=>e.jsxs(v,{defaultValue:"general",orientation:"vertical",children:[e.jsxs(h,{variant:"line",children:[e.jsx(s,{value:"general",children:"Geral"}),e.jsx(s,{value:"security",children:"Segurança"}),e.jsx(s,{value:"integrations",children:"Integrações"})]}),e.jsx(i,{value:"general",children:e.jsx("p",{children:"Configurações gerais da aplicação."})}),e.jsx(i,{value:"security",children:e.jsx("p",{children:"Opções de segurança e autenticação."})}),e.jsx(i,{value:"integrations",children:e.jsx("p",{children:"Gerencie integrações com serviços externos."})})]}),"VerticalLine");_.__docgenInfo={description:"",methods:[],displayName:"Default"};y.__docgenInfo={description:"",methods:[],displayName:"LineVariant"};V.__docgenInfo={description:"",methods:[],displayName:"Vertical"};R.__docgenInfo={description:"",methods:[],displayName:"Disabled"};L.__docgenInfo={description:"",methods:[],displayName:"VerticalLine"};var D,G,M;_.parameters={..._.parameters,docs:{...(D=_.parameters)==null?void 0:D.docs,source:{originalSource:`() => {
  return <Tabs defaultValue="account">
      <TabsList>
        <TabsTrigger value="account">Conta</TabsTrigger>
        <TabsTrigger value="password">Senha</TabsTrigger>
        <TabsTrigger value="settings">Configurações</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <p>Gerencie as informações da sua conta, como nome e e-mail.</p>
      </TabsContent>
      <TabsContent value="password">
        <p>Atualize sua senha para manter sua conta segura.</p>
      </TabsContent>
      <TabsContent value="settings">
        <p>Ajuste as configurações gerais do sistema.</p>
      </TabsContent>
    </Tabs>;
}`,...(M=(G=_.parameters)==null?void 0:G.docs)==null?void 0:M.source}}};var k,F,O;y.parameters={...y.parameters,docs:{...(k=y.parameters)==null?void 0:k.docs,source:{originalSource:`() => {
  return <Tabs defaultValue="overview">
      <TabsList variant="line">
        <TabsTrigger value="overview">Visão Geral</TabsTrigger>
        <TabsTrigger value="analytics">Análises</TabsTrigger>
        <TabsTrigger value="reports">Relatórios</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <p>Resumo das principais métricas e indicadores.</p>
      </TabsContent>
      <TabsContent value="analytics">
        <p>Dados detalhados de uso e comportamento.</p>
      </TabsContent>
      <TabsContent value="reports">
        <p>Relatórios exportáveis com histórico completo.</p>
      </TabsContent>
    </Tabs>;
}`,...(O=(F=y.parameters)==null?void 0:F.docs)==null?void 0:O.source}}};var z,$,K;V.parameters={...V.parameters,docs:{...(z=V.parameters)==null?void 0:z.docs,source:{originalSource:`() => {
  return <Tabs defaultValue="profile" orientation="vertical">
      <TabsList>
        <TabsTrigger value="profile">Perfil</TabsTrigger>
        <TabsTrigger value="notifications">Notificações</TabsTrigger>
        <TabsTrigger value="billing">Cobrança</TabsTrigger>
      </TabsList>
      <TabsContent value="profile">
        <p>Edite suas informações de perfil e foto.</p>
      </TabsContent>
      <TabsContent value="notifications">
        <p>Configure suas preferências de notificação.</p>
      </TabsContent>
      <TabsContent value="billing">
        <p>Gerencie seu plano e métodos de pagamento.</p>
      </TabsContent>
    </Tabs>;
}`,...(K=($=V.parameters)==null?void 0:$.docs)==null?void 0:K.source}}};var q,B,U;R.parameters={...R.parameters,docs:{...(q=R.parameters)==null?void 0:q.docs,source:{originalSource:`() => {
  return <Tabs defaultValue="active">
      <TabsList>
        <TabsTrigger value="active">Ativa</TabsTrigger>
        <TabsTrigger value="disabled" disabled>
          Desabilitada
        </TabsTrigger>
        <TabsTrigger value="other">Outra</TabsTrigger>
      </TabsList>
      <TabsContent value="active">
        <p>Esta aba está ativa e pode ser selecionada.</p>
      </TabsContent>
      <TabsContent value="disabled">
        <p>Este conteúdo não pode ser acessado.</p>
      </TabsContent>
      <TabsContent value="other">
        <p>Outra aba disponível para interação.</p>
      </TabsContent>
    </Tabs>;
}`,...(U=(B=R.parameters)==null?void 0:B.docs)==null?void 0:U.source}}};var H,W,J;L.parameters={...L.parameters,docs:{...(H=L.parameters)==null?void 0:H.docs,source:{originalSource:`() => {
  return <Tabs defaultValue="general" orientation="vertical">
      <TabsList variant="line">
        <TabsTrigger value="general">Geral</TabsTrigger>
        <TabsTrigger value="security">Segurança</TabsTrigger>
        <TabsTrigger value="integrations">Integrações</TabsTrigger>
      </TabsList>
      <TabsContent value="general">
        <p>Configurações gerais da aplicação.</p>
      </TabsContent>
      <TabsContent value="security">
        <p>Opções de segurança e autenticação.</p>
      </TabsContent>
      <TabsContent value="integrations">
        <p>Gerencie integrações com serviços externos.</p>
      </TabsContent>
    </Tabs>;
}`,...(J=(W=L.parameters)==null?void 0:W.docs)==null?void 0:J.source}}};const Ke=["Default","LineVariant","Vertical","Disabled","VerticalLine"];export{_ as Default,R as Disabled,y as LineVariant,V as Vertical,L as VerticalLine,Ke as __namedExportsOrder,$e as default};
