var le=Object.defineProperty;var a=(n,i)=>le(n,"name",{value:i,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{B as y}from"./index-0JKWWUE9.js";import{r as te}from"./index-BTKtewIM.js";import{c as d}from"./clsx-DBe7CcG5.js";import{L as de}from"./index-BbmvKNWy.js";import{I as p}from"./index-ERTQl0SO.js";import{N as ee,a as m}from"./index-D3b0Ty8s.js";import{S}from"./index-D8jScFSB.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-BKa2ZyKm.js";import"./index-DnXgWLmA.js";import"./index-CX8MsQtg.js";import"./index-DMcmHG7z.js";import"./chevron-down-B8D3wiAL.js";import"./dom-D5clMmLg.js";import"./index-Dpt15Cmv.js";import"./use-fieldset-disabled-jateXM4L.js";import"./use-sync-after-form-reset-CVV6CA9P.js";import"./index-CVxSsH6X.js";import"./index-zmhDRtRR.js";import"./index-7rdC2_fx.js";import"./index-Dnsu9ash.js";import"./index-cIs0y0zf.js";const se="_fieldSet_xs7ng_3",ce="_legend_xs7ng_18",pe="_fieldGroup_xs7ng_38",me="_field_xs7ng_3",ue="_content_xs7ng_131",Fe="_label_xs7ng_142",fe="_title_xs7ng_143",he="_description_xs7ng_183",ve="_separator_xs7ng_220",xe="_separatorLine_xs7ng_227",ge="_separatorContent_xs7ng_255",je="_error_xs7ng_261",be="_errorList_xs7ng_267",l={fieldSet:se,legend:ce,fieldGroup:pe,field:me,content:ue,label:Fe,title:fe,description:he,separator:ve,separatorLine:xe,separatorContent:ge,error:je,errorList:be};function ne({className:n,...i}){return e.jsx("fieldset",{"data-slot":"field-set",className:d(l.fieldSet,n),...i})}a(ne,"FieldSet");function ie({className:n,variant:i="legend",...t}){return e.jsx("legend",{"data-slot":"field-legend","data-variant":i,className:d(l.legend,n),...t})}a(ie,"FieldLegend");function _({className:n,...i}){return e.jsx("div",{"data-slot":"field-group",className:d(l.fieldGroup,n),...i})}a(_,"FieldGroup");function o({className:n,orientation:i="vertical",...t}){return e.jsx("div",{role:"group","data-slot":"field","data-orientation":i,className:d(l.field,n),...t})}a(o,"Field");function u({className:n,...i}){return e.jsx("div",{"data-slot":"field-content",className:d(l.content,n),...i})}a(u,"FieldContent");function r({className:n,...i}){return e.jsx(de,{"data-slot":"field-label",className:d(l.label,n),...i})}a(r,"FieldLabel");function N({className:n,...i}){return e.jsx("div",{"data-slot":"field-label",className:d(l.title,n),...i})}a(N,"FieldTitle");function c({className:n,...i}){return e.jsx("p",{"data-slot":"field-description",className:d(l.description,n),...i})}a(c,"FieldDescription");function ae({children:n,className:i,...t}){return e.jsxs("div",{"data-slot":"field-separator","data-content":!!n,className:d(l.separator,i),...t,children:[e.jsx("div",{className:l.separatorLine,"aria-hidden":"true"}),n&&e.jsx("span",{className:l.separatorContent,"data-slot":"field-separator-content",children:n})]})}a(ae,"FieldSeparator");function P({className:n,children:i,errors:t,...oe}){const C=te.useMemo(()=>{var E;if(i)return i;if(!(t!=null&&t.length))return null;const L=[...new Map(t.map(s=>[s==null?void 0:s.message,s])).values()];return L.length===1?(E=L[0])==null?void 0:E.message:e.jsx("ul",{className:l.errorList,children:L.map((s,re)=>(s==null?void 0:s.message)&&e.jsx("li",{children:s.message},re))})},[i,t]);return C?e.jsx("div",{role:"alert","data-slot":"field-error",className:d(l.error,n),...oe,children:C}):null}a(P,"FieldError");o.__docgenInfo={description:`Campo de formulário: junta rótulo, controle, descrição e erro.
Use \`data-invalid\` para o estado de erro e \`data-disabled\` para desabilitado.

@component
@param {FieldProps} props - Props nativas de \`<div>\`.
@param {"vertical" | "horizontal" | "responsive"} [props.orientation="vertical"] - Direção do campo.
@returns {React.ReactElement} O campo.

@example
<Field data-invalid={!!errors.email}>
  <FieldLabel htmlFor="email">E-mail</FieldLabel>
  <input id="email" aria-invalid={!!errors.email} />
  <FieldError errors={[errors.email]} />
</Field>`,methods:[],displayName:"Field",props:{orientation:{required:!1,tsType:{name:"union",raw:'"vertical" | "horizontal" | "responsive"',elements:[{name:"literal",value:'"vertical"'},{name:"literal",value:'"horizontal"'},{name:"literal",value:'"responsive"'}]},description:"Direção do campo. `responsive` empilha no estreito e fica lado a lado\nquando o `FieldGroup` tem pelo menos 28rem.",defaultValue:{value:'"vertical"',computed:!1}}}};u.__docgenInfo={description:`Coluna com rótulo e descrição, ao lado de um controle (checkbox, switch)
num \`Field\` horizontal.

@component
@param {FieldContentProps} props - Props nativas de \`<div>\`.
@returns {React.ReactElement} O conteúdo do campo.

@example
<Field orientation="horizontal">
  <Checkbox id="termos" />
  <FieldContent>
    <FieldLabel htmlFor="termos">Aceito os termos</FieldLabel>
    <FieldDescription>Leia antes de continuar.</FieldDescription>
  </FieldContent>
</Field>`,methods:[],displayName:"FieldContent"};c.__docgenInfo={description:`Texto de apoio do campo.

@component
@param {FieldDescriptionProps} props - Props nativas de \`<p>\`.
@returns {React.ReactElement} A descrição.

@example
<FieldDescription>Usaremos só para avisos da conta.</FieldDescription>`,methods:[],displayName:"FieldDescription"};P.__docgenInfo={description:`Mensagem de erro do campo (\`role="alert"\`). Mostra \`children\` ou as
mensagens de \`errors\`; com mais de uma mensagem, vira uma lista.
Não renderiza nada quando não há erro.

@component
@param {FieldErrorProps} props - Props nativas de \`<div>\`.
@param {Array<{ message?: string } | undefined>} [props.errors] - Erros a exibir.
@returns {React.ReactElement | null} A mensagem de erro, ou nada.

@example
<FieldError errors={[formState.errors.email]} />`,methods:[],displayName:"FieldError",props:{errors:{required:!1,tsType:{name:"Array",elements:[{name:"union",raw:"{ message?: string } | undefined",elements:[{name:"signature",type:"object",raw:"{ message?: string }",signature:{properties:[{key:"message",value:{name:"string",required:!1}}]}},{name:"undefined"}]}],raw:"Array<{ message?: string } | undefined>"},description:"Erros (ex.: do react-hook-form). Mensagens repetidas aparecem uma vez."}}};_.__docgenInfo={description:`Empilha vários \`Field\`. Também é o contêiner que decide quando um
\`Field\` com \`orientation="responsive"\` fica lado a lado.

@component
@param {FieldGroupProps} props - Props nativas de \`<div>\`.
@returns {React.ReactElement} O grupo de campos.

@example
<FieldGroup>
  <Field>...</Field>
  <Field>...</Field>
</FieldGroup>`,methods:[],displayName:"FieldGroup"};r.__docgenInfo={description:`Rótulo do campo (usa o \`Label\` do DS). Quando envolve um \`Field\`, vira um cartão
selecionável que destaca o item marcado.

@component
@param {FieldLabelProps} props - Props do \`Label\`.
@param {string} [props.htmlFor] - Id do controle associado.
@returns {React.ReactElement} O rótulo.

@example
<FieldLabel htmlFor="nome">Nome</FieldLabel>`,methods:[],displayName:"FieldLabel"};ie.__docgenInfo={description:`Título de um \`FieldSet\`.

@component
@param {FieldLegendProps} props - Props nativas de \`<legend>\`.
@param {"legend" | "label"} [props.variant="legend"] - Tamanho de título ou de rótulo.
@returns {React.ReactElement} A legenda.

@example
<FieldLegend variant="label">Notificações</FieldLegend>`,methods:[],displayName:"FieldLegend",props:{variant:{required:!1,tsType:{name:"union",raw:'"legend" | "label"',elements:[{name:"literal",value:'"legend"'},{name:"literal",value:'"label"'}]},description:"`legend` é o título do conjunto; `label` tem o tamanho de um rótulo.",defaultValue:{value:'"legend"',computed:!1}}}};ae.__docgenInfo={description:`Linha divisória entre campos, com texto opcional no meio.

@component
@param {FieldSeparatorProps} props - Props nativas de \`<div>\`.
@param {React.ReactNode} [props.children] - Texto exibido no meio da linha.
@returns {React.ReactElement} O separador.

@example
<FieldSeparator>ou continue com</FieldSeparator>`,methods:[],displayName:"FieldSeparator",props:{children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};ne.__docgenInfo={description:`Agrupa campos relacionados num \`<fieldset>\`.

@component
@param {FieldSetProps} props - Props nativas de \`<fieldset>\`.
@returns {React.ReactElement} O conjunto de campos.

@example
<FieldSet>
  <FieldLegend>Endereço</FieldLegend>
  <FieldGroup>...</FieldGroup>
</FieldSet>`,methods:[],displayName:"FieldSet"};N.__docgenInfo={description:`Título do campo quando não há um controle para associar (ex.: grupo de
opções). Tem o mesmo visual do \`FieldLabel\`.

@component
@param {FieldTitleProps} props - Props nativas de \`<div>\`.
@returns {React.ReactElement} O título.

@example
<FieldTitle>Plano</FieldTitle>`,methods:[],displayName:"FieldTitle"};const He={title:"Components/inputs/Field",component:o,tags:["autodocs"],argTypes:{orientation:{options:["vertical","horizontal","responsive"],control:{type:"radio"},description:"Direção do campo. `responsive` fica lado a lado quando o FieldGroup tem 28rem ou mais"},"data-invalid":{control:{type:"boolean"},description:"Marca o campo como inválido (rótulo em vermelho)"},"data-disabled":{control:{type:"boolean"},description:"Esmaece o rótulo quando o controle está desabilitado"}},decorators:[n=>e.jsx("div",{style:{width:"100%",maxWidth:420},children:e.jsx(n,{})})]},F={args:{orientation:"vertical"},render:a(n=>e.jsxs(o,{...n,children:[e.jsx(r,{htmlFor:"field-nome",children:"Nome completo"}),e.jsx(p,{id:"field-nome",placeholder:"Maria Silva"}),e.jsx(c,{children:"Como aparece no seu documento."})]}),"render")},f={render:a(()=>e.jsxs(o,{"data-invalid":!0,children:[e.jsx(r,{htmlFor:"field-email",children:"E-mail"}),e.jsx(p,{id:"field-email",type:"email",defaultValue:"maria@","aria-invalid":!0}),e.jsx(P,{errors:[{message:"Informe um e-mail válido."}]})]}),"render")},h={render:a(()=>e.jsxs(o,{"data-invalid":!0,children:[e.jsx(r,{htmlFor:"field-senha",children:"Senha"}),e.jsx(p,{id:"field-senha",type:"password",defaultValue:"123","aria-invalid":!0}),e.jsx(P,{errors:[{message:"Use pelo menos 8 caracteres."},{message:"Inclua um número e uma letra."},{message:"Use pelo menos 8 caracteres."}]})]}),"render")},v={render:a(()=>e.jsxs(o,{orientation:"horizontal",children:[e.jsxs(u,{children:[e.jsx(r,{htmlFor:"field-notificacoes",children:"Notificações"}),e.jsx(c,{children:"Avisos por e-mail sobre seus projetos."})]}),e.jsx(S,{id:"field-notificacoes",defaultChecked:!0})]}),"render")},x={render:a(()=>e.jsxs(o,{"data-disabled":!0,children:[e.jsx(r,{htmlFor:"field-empresa",children:"Empresa"}),e.jsx(p,{id:"field-empresa",defaultValue:"Acme",disabled:!0}),e.jsx(c,{children:"Definida pelo administrador da conta."})]}),"render")},g={render:a(()=>e.jsxs(_,{children:[e.jsxs(o,{orientation:"responsive",children:[e.jsxs(u,{children:[e.jsx(r,{htmlFor:"field-cargo",children:"Cargo"}),e.jsx(c,{children:"Aparece no seu perfil."})]}),e.jsx(p,{id:"field-cargo",placeholder:"Designer"})]}),e.jsxs(o,{orientation:"responsive",children:[e.jsxs(u,{children:[e.jsx(r,{htmlFor:"field-idioma",children:"Idioma"}),e.jsx(c,{children:"Idioma da interface."})]}),e.jsxs(ee,{id:"field-idioma",defaultValue:"pt",children:[e.jsx(m,{value:"pt",children:"Português"}),e.jsx(m,{value:"en",children:"Inglês"}),e.jsx(m,{value:"es",children:"Espanhol"})]})]})]}),"render")},j={render:a(()=>e.jsxs(_,{children:[e.jsx(r,{htmlFor:"field-plano-pro",children:e.jsxs(o,{orientation:"horizontal",children:[e.jsxs(u,{children:[e.jsx(N,{children:"Plano Pro"}),e.jsx(c,{children:"Projetos ilimitados e suporte."})]}),e.jsx(S,{id:"field-plano-pro",defaultChecked:!0})]})}),e.jsx(r,{htmlFor:"field-plano-time",children:e.jsxs(o,{orientation:"horizontal",children:[e.jsxs(u,{children:[e.jsx(N,{children:"Plano Time"}),e.jsx(c,{children:"Para equipes de até 20 pessoas."})]}),e.jsx(S,{id:"field-plano-time"})]})})]}),"render")},b={render:a(()=>e.jsx("form",{onSubmit:a(n=>n.preventDefault(),"onSubmit"),children:e.jsxs(ne,{children:[e.jsx(ie,{children:"Endereço de cobrança"}),e.jsx(c,{children:"Usado na nota fiscal."}),e.jsxs(_,{children:[e.jsxs(o,{children:[e.jsx(r,{htmlFor:"field-rua",children:"Rua"}),e.jsx(p,{id:"field-rua",placeholder:"Av. Paulista, 1000"})]}),e.jsxs("div",{style:{display:"flex",gap:16},children:[e.jsxs(o,{children:[e.jsx(r,{htmlFor:"field-cidade",children:"Cidade"}),e.jsx(p,{id:"field-cidade",placeholder:"São Paulo"})]}),e.jsxs(o,{children:[e.jsx(r,{htmlFor:"field-uf",children:"Estado"}),e.jsxs(ee,{id:"field-uf",defaultValue:"SP",children:[e.jsx(m,{value:"SP",children:"SP"}),e.jsx(m,{value:"RJ",children:"RJ"}),e.jsx(m,{value:"MG",children:"MG"})]})]})]}),e.jsx(ae,{children:"ou"}),e.jsxs(o,{orientation:"horizontal",children:[e.jsx(r,{htmlFor:"field-mesmo",children:"Usar o endereço da empresa"}),e.jsx(S,{id:"field-mesmo"})]}),e.jsxs(o,{orientation:"horizontal",children:[e.jsx(y,{type:"submit",children:"Salvar"}),e.jsx(y,{type:"button",variant:"outline",children:"Cancelar"})]})]})]})}),"render")};var D,R,I;F.parameters={...F.parameters,docs:{...(D=F.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    orientation: "vertical"
  },
  render: args => <Field {...args}>
      <FieldLabel htmlFor="field-nome">Nome completo</FieldLabel>
      <Input id="field-nome" placeholder="Maria Silva" />
      <FieldDescription>Como aparece no seu documento.</FieldDescription>
    </Field>
}`,...(I=(R=F.parameters)==null?void 0:R.docs)==null?void 0:I.source}}};var G,T,O;f.parameters={...f.parameters,docs:{...(G=f.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: () => <Field data-invalid>
      <FieldLabel htmlFor="field-email">E-mail</FieldLabel>
      <Input id="field-email" type="email" defaultValue="maria@" aria-invalid />
      <FieldError errors={[{
      message: "Informe um e-mail válido."
    }]} />
    </Field>
}`,...(O=(T=f.parameters)==null?void 0:T.docs)==null?void 0:O.source}}};var z,q,w;h.parameters={...h.parameters,docs:{...(z=h.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: () => <Field data-invalid>
      <FieldLabel htmlFor="field-senha">Senha</FieldLabel>
      <Input id="field-senha" type="password" defaultValue="123" aria-invalid />
      <FieldError errors={[{
      message: "Use pelo menos 8 caracteres."
    }, {
      message: "Inclua um número e uma letra."
    }, {
      message: "Use pelo menos 8 caracteres."
    }]} />
    </Field>
}`,...(w=(q=h.parameters)==null?void 0:q.docs)==null?void 0:w.source}}};var A,M,V;v.parameters={...v.parameters,docs:{...(A=v.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => <Field orientation="horizontal">
      <FieldContent>
        <FieldLabel htmlFor="field-notificacoes">Notificações</FieldLabel>
        <FieldDescription>
          Avisos por e-mail sobre seus projetos.
        </FieldDescription>
      </FieldContent>
      <Switch id="field-notificacoes" defaultChecked />
    </Field>
}`,...(V=(M=v.parameters)==null?void 0:M.docs)==null?void 0:V.source}}};var U,k,B;x.parameters={...x.parameters,docs:{...(U=x.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => <Field data-disabled>
      <FieldLabel htmlFor="field-empresa">Empresa</FieldLabel>
      <Input id="field-empresa" defaultValue="Acme" disabled />
      <FieldDescription>Definida pelo administrador da conta.</FieldDescription>
    </Field>
}`,...(B=(k=x.parameters)==null?void 0:k.docs)==null?void 0:B.source}}};var J,H,Q;g.parameters={...g.parameters,docs:{...(J=g.parameters)==null?void 0:J.docs,source:{originalSource:`{
  render: () => <FieldGroup>
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel htmlFor="field-cargo">Cargo</FieldLabel>
          <FieldDescription>Aparece no seu perfil.</FieldDescription>
        </FieldContent>
        <Input id="field-cargo" placeholder="Designer" />
      </Field>
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel htmlFor="field-idioma">Idioma</FieldLabel>
          <FieldDescription>Idioma da interface.</FieldDescription>
        </FieldContent>
        <NativeSelect id="field-idioma" defaultValue="pt">
          <NativeSelectOption value="pt">Português</NativeSelectOption>
          <NativeSelectOption value="en">Inglês</NativeSelectOption>
          <NativeSelectOption value="es">Espanhol</NativeSelectOption>
        </NativeSelect>
      </Field>
    </FieldGroup>
}`,...(Q=(H=g.parameters)==null?void 0:H.docs)==null?void 0:Q.source}}};var W,K,X;j.parameters={...j.parameters,docs:{...(W=j.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => <FieldGroup>
      <FieldLabel htmlFor="field-plano-pro">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Plano Pro</FieldTitle>
            <FieldDescription>Projetos ilimitados e suporte.</FieldDescription>
          </FieldContent>
          <Switch id="field-plano-pro" defaultChecked />
        </Field>
      </FieldLabel>
      <FieldLabel htmlFor="field-plano-time">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Plano Time</FieldTitle>
            <FieldDescription>Para equipes de até 20 pessoas.</FieldDescription>
          </FieldContent>
          <Switch id="field-plano-time" />
        </Field>
      </FieldLabel>
    </FieldGroup>
}`,...(X=(K=j.parameters)==null?void 0:K.docs)==null?void 0:X.source}}};var Y,Z,$;b.parameters={...b.parameters,docs:{...(Y=b.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  render: () => <form onSubmit={event => event.preventDefault()}>
      <FieldSet>
        <FieldLegend>Endereço de cobrança</FieldLegend>
        <FieldDescription>Usado na nota fiscal.</FieldDescription>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="field-rua">Rua</FieldLabel>
            <Input id="field-rua" placeholder="Av. Paulista, 1000" />
          </Field>
          <div style={{
          display: "flex",
          gap: 16
        }}>
            <Field>
              <FieldLabel htmlFor="field-cidade">Cidade</FieldLabel>
              <Input id="field-cidade" placeholder="São Paulo" />
            </Field>
            <Field>
              <FieldLabel htmlFor="field-uf">Estado</FieldLabel>
              <NativeSelect id="field-uf" defaultValue="SP">
                <NativeSelectOption value="SP">SP</NativeSelectOption>
                <NativeSelectOption value="RJ">RJ</NativeSelectOption>
                <NativeSelectOption value="MG">MG</NativeSelectOption>
              </NativeSelect>
            </Field>
          </div>
          <FieldSeparator>ou</FieldSeparator>
          <Field orientation="horizontal">
            <FieldLabel htmlFor="field-mesmo">
              Usar o endereço da empresa
            </FieldLabel>
            <Switch id="field-mesmo" />
          </Field>
          <Field orientation="horizontal">
            <Button type="submit">Salvar</Button>
            <Button type="button" variant="outline">
              Cancelar
            </Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
}`,...($=(Z=b.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};const Qe=["Default","Invalid","MultipleErrors","Horizontal","Disabled","Responsive","ChoiceCard","Form"];export{j as ChoiceCard,F as Default,x as Disabled,b as Form,v as Horizontal,f as Invalid,h as MultipleErrors,g as Responsive,Qe as __namedExportsOrder,He as default};
