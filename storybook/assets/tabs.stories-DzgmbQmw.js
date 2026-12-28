var te=Object.defineProperty;var l=(a,n)=>te(a,"name",{value:n,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{c as V}from"./clsx-DBe7CcG5.js";import{r as v}from"./index-BTKtewIM.js";import{c as N}from"./index-DkaQ5Psy.js";import{c as se}from"./index-Dmcs-aFu.js";import{c as H,R as re,I as ie}from"./index-DsvgNfhl.js";import{P as oe}from"./index-CRqn7NKM.js";import{P as L}from"./index-CyvmFZYu.js";import{u as le}from"./index-8tXnoqaU.js";import{u as ce}from"./index-DwpnCU7Y.js";import{u as de}from"./index-CRXplATn.js";import"./index-CgpUccZ1.js";import"./index-Is_GtufT.js";import"./index-eiDu6-Zx.js";import"./index-LmH21IaA.js";import"./index-CX8MsQtg.js";var R="Tabs",[ue,Oe]=se(R,[H]),U=H(),[pe,S]=ue(R),W=v.forwardRef((a,n)=>{const{__scopeTabs:o,value:r,onValueChange:d,defaultValue:p,orientation:i="horizontal",dir:b,activationMode:h="automatic",...f}=a,u=le(b),[c,g]=ce({prop:r,onChange:d,defaultProp:p??"",caller:R});return e.jsx(pe,{scope:o,baseId:de(),value:c,onValueChange:g,orientation:i,dir:u,activationMode:h,children:e.jsx(L.div,{dir:u,"data-orientation":i,...f,ref:n})})});W.displayName=R;var J="TabsList",Q=v.forwardRef((a,n)=>{const{__scopeTabs:o,loop:r=!0,...d}=a,p=S(J,o),i=U(o);return e.jsx(re,{asChild:!0,...i,orientation:p.orientation,dir:p.dir,loop:r,children:e.jsx(L.div,{role:"tablist","aria-orientation":p.orientation,...d,ref:n})})});Q.displayName=J;var X="TabsTrigger",Y=v.forwardRef((a,n)=>{const{__scopeTabs:o,value:r,disabled:d=!1,...p}=a,i=S(X,o),b=U(o),h=ae(i.baseId,r),f=ne(i.baseId,r),u=r===i.value;return e.jsx(ie,{asChild:!0,...b,focusable:!d,active:u,children:e.jsx(L.button,{type:"button",role:"tab","aria-selected":u,"aria-controls":f,"data-state":u?"active":"inactive","data-disabled":d?"":void 0,disabled:d,id:h,...p,ref:n,onMouseDown:N(a.onMouseDown,c=>{!d&&c.button===0&&c.ctrlKey===!1?i.onValueChange(r):c.preventDefault()}),onKeyDown:N(a.onKeyDown,c=>{[" ","Enter"].includes(c.key)&&i.onValueChange(r)}),onFocus:N(a.onFocus,()=>{const c=i.activationMode!=="manual";!u&&!d&&c&&i.onValueChange(r)})})})});Y.displayName=X;var Z="TabsContent",ee=v.forwardRef((a,n)=>{const{__scopeTabs:o,value:r,forceMount:d,children:p,...i}=a,b=S(Z,o),h=ae(b.baseId,r),f=ne(b.baseId,r),u=r===b.value,c=v.useRef(u);return v.useEffect(()=>{const g=requestAnimationFrame(()=>c.current=!1);return()=>cancelAnimationFrame(g)},[]),e.jsx(oe,{present:d||u,children:l(({present:g})=>e.jsx(L.div,{"data-state":u?"active":"inactive","data-orientation":b.orientation,role:"tabpanel","aria-labelledby":h,hidden:!g,id:f,tabIndex:0,...i,ref:n,style:{...a.style,animationDuration:c.current?"0s":void 0},children:g&&p}),"children")})});ee.displayName=Z;function ae(a,n){return`${a}-trigger-${n}`}l(ae,"makeTriggerId");function ne(a,n){return`${a}-content-${n}`}l(ne,"makeContentId");var be=W,Te=Q,ge=Y,ve=ee;const me="_root_1b8fs_1",he="_list_1b8fs_10",fe="_trigger_1b8fs_40",xe="_content_1b8fs_143",I={root:me,list:he,trigger:fe,content:xe};function T({className:a,orientation:n="horizontal",...o}){return e.jsx(be,{"data-slot":"tabs","data-orientation":n,orientation:n,className:V(I.root,a),...o})}l(T,"Tabs");function m({className:a,variant:n="default",...o}){return e.jsx(Te,{"data-slot":"tabs-list","data-variant":n,className:V(I.list,a),...o})}l(m,"TabsList");function t({className:a,...n}){return e.jsx(ge,{"data-slot":"tabs-trigger",className:V(I.trigger,a),...n})}l(t,"TabsTrigger");function s({className:a,...n}){return e.jsx(ve,{"data-slot":"tabs-content",className:V(I.content,a),...n})}l(s,"TabsContent");T.__docgenInfo={description:`A tabbed interface component built on Radix UI primitives.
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
</Tabs>`,methods:[],displayName:"Tabs",props:{orientation:{defaultValue:{value:'"horizontal"',computed:!1},required:!1}}};s.__docgenInfo={description:`The content panel associated with a tab trigger.
Only the content for the active tab is rendered.

@component
@param {React.ComponentProps<typeof TabsPrimitive.Content>} props - The tab content props.
@param {string} props.value - The unique value that associates the content with a trigger.
@param {string} [props.className] - Additional CSS class names to apply.
@returns {React.ReactElement} The rendered tab content element.

@example
<TabsContent value="tab1">
  <p>Content for tab 1</p>
</TabsContent>`,methods:[],displayName:"TabsContent"};m.__docgenInfo={description:`A container for tab triggers that provides visual grouping and layout.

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
</TabsList>`,methods:[],displayName:"TabsList",props:{variant:{required:!1,tsType:{name:"union",raw:'"default" | "line"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"line"'}]},description:"",defaultValue:{value:'"default"',computed:!1}}}};t.__docgenInfo={description:`A button that activates its associated tab panel.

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
<TabsTrigger value="tab2" disabled>Tab 2</TabsTrigger>`,methods:[],displayName:"TabsTrigger"};const Fe={title:"Components/general/Tabs",component:T,tags:["autodocs"]},x=l(()=>e.jsxs(T,{defaultValue:"account",children:[e.jsxs(m,{children:[e.jsx(t,{value:"account",children:"Conta"}),e.jsx(t,{value:"password",children:"Senha"}),e.jsx(t,{value:"settings",children:"Configurações"})]}),e.jsx(s,{value:"account",children:e.jsx("p",{children:"Gerencie as informações da sua conta, como nome e e-mail."})}),e.jsx(s,{value:"password",children:e.jsx("p",{children:"Atualize sua senha para manter sua conta segura."})}),e.jsx(s,{value:"settings",children:e.jsx("p",{children:"Ajuste as configurações gerais do sistema."})})]}),"Default"),C=l(()=>e.jsxs(T,{defaultValue:"overview",children:[e.jsxs(m,{variant:"line",children:[e.jsx(t,{value:"overview",children:"Visão Geral"}),e.jsx(t,{value:"analytics",children:"Análises"}),e.jsx(t,{value:"reports",children:"Relatórios"})]}),e.jsx(s,{value:"overview",children:e.jsx("p",{children:"Resumo das principais métricas e indicadores."})}),e.jsx(s,{value:"analytics",children:e.jsx("p",{children:"Dados detalhados de uso e comportamento."})}),e.jsx(s,{value:"reports",children:e.jsx("p",{children:"Relatórios exportáveis com histórico completo."})})]}),"LineVariant"),j=l(()=>e.jsxs(T,{defaultValue:"profile",orientation:"vertical",children:[e.jsxs(m,{children:[e.jsx(t,{value:"profile",children:"Perfil"}),e.jsx(t,{value:"notifications",children:"Notificações"}),e.jsx(t,{value:"billing",children:"Cobrança"})]}),e.jsx(s,{value:"profile",children:e.jsx("p",{children:"Edite suas informações de perfil e foto."})}),e.jsx(s,{value:"notifications",children:e.jsx("p",{children:"Configure suas preferências de notificação."})}),e.jsx(s,{value:"billing",children:e.jsx("p",{children:"Gerencie seu plano e métodos de pagamento."})})]}),"Vertical"),_=l(()=>e.jsxs(T,{defaultValue:"active",children:[e.jsxs(m,{children:[e.jsx(t,{value:"active",children:"Ativa"}),e.jsx(t,{value:"disabled",disabled:!0,children:"Desabilitada"}),e.jsx(t,{value:"other",children:"Outra"})]}),e.jsx(s,{value:"active",children:e.jsx("p",{children:"Esta aba está ativa e pode ser selecionada."})}),e.jsx(s,{value:"disabled",children:e.jsx("p",{children:"Este conteúdo não pode ser acessado."})}),e.jsx(s,{value:"other",children:e.jsx("p",{children:"Outra aba disponível para interação."})})]}),"Disabled"),y=l(()=>e.jsxs(T,{defaultValue:"general",orientation:"vertical",children:[e.jsxs(m,{variant:"line",children:[e.jsx(t,{value:"general",children:"Geral"}),e.jsx(t,{value:"security",children:"Segurança"}),e.jsx(t,{value:"integrations",children:"Integrações"})]}),e.jsx(s,{value:"general",children:e.jsx("p",{children:"Configurações gerais da aplicação."})}),e.jsx(s,{value:"security",children:e.jsx("p",{children:"Opções de segurança e autenticação."})}),e.jsx(s,{value:"integrations",children:e.jsx("p",{children:"Gerencie integrações com serviços externos."})})]}),"VerticalLine");x.__docgenInfo={description:"",methods:[],displayName:"Default"};C.__docgenInfo={description:"",methods:[],displayName:"LineVariant"};j.__docgenInfo={description:"",methods:[],displayName:"Vertical"};_.__docgenInfo={description:"",methods:[],displayName:"Disabled"};y.__docgenInfo={description:"",methods:[],displayName:"VerticalLine"};var w,A,E;x.parameters={...x.parameters,docs:{...(w=x.parameters)==null?void 0:w.docs,source:{originalSource:`() => {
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
}`,...(E=(A=x.parameters)==null?void 0:A.docs)==null?void 0:E.source}}};var P,D,G;C.parameters={...C.parameters,docs:{...(P=C.parameters)==null?void 0:P.docs,source:{originalSource:`() => {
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
}`,...(G=(D=C.parameters)==null?void 0:D.docs)==null?void 0:G.source}}};var M,O,F;j.parameters={...j.parameters,docs:{...(M=j.parameters)==null?void 0:M.docs,source:{originalSource:`() => {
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
}`,...(F=(O=j.parameters)==null?void 0:O.docs)==null?void 0:F.source}}};var z,$,k;_.parameters={..._.parameters,docs:{...(z=_.parameters)==null?void 0:z.docs,source:{originalSource:`() => {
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
}`,...(k=($=_.parameters)==null?void 0:$.docs)==null?void 0:k.source}}};var q,K,B;y.parameters={...y.parameters,docs:{...(q=y.parameters)==null?void 0:q.docs,source:{originalSource:`() => {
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
}`,...(B=(K=y.parameters)==null?void 0:K.docs)==null?void 0:B.source}}};const ze=["Default","LineVariant","Vertical","Disabled","VerticalLine"];export{x as Default,_ as Disabled,C as LineVariant,j as Vertical,y as VerticalLine,ze as __namedExportsOrder,Fe as default};
