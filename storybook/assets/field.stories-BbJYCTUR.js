var le=Object.defineProperty;var n=(i,a)=>le(i,"name",{value:a,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{r as te}from"./index-BTKtewIM.js";import{c as d}from"./clsx-DBe7CcG5.js";import{L as de}from"./index-DePpGCrP.js";import{I as p}from"./index-ssOxDQiJ.js";import{S}from"./index-CfHHJJy4.js";import{N as ee,a as m}from"./index-CrGGdkb0.js";import{B as E}from"./index-DuU9YlST.js";import"./index-CyvmFZYu.js";import"./index-CX8MsQtg.js";import"./index-Is_GtufT.js";import"./index-DMcmHG7z.js";import"./index-DkaQ5Psy.js";import"./index-Dmcs-aFu.js";import"./index-DwpnCU7Y.js";import"./index-LmH21IaA.js";import"./index-Bfhmg5QY.js";import"./index-B6ywGUSK.js";import"./chevron-down-B8D3wiAL.js";import"./createLucideIcon-BG9rLDXY.js";const se="_fieldSet_wkhw7_3",ce="_legend_wkhw7_18",pe="_fieldGroup_wkhw7_38",me="_field_wkhw7_3",ue="_content_wkhw7_129",Fe="_label_wkhw7_140",he="_title_wkhw7_141",fe="_description_wkhw7_181",ve="_separator_wkhw7_217",xe="_separatorLine_wkhw7_224",ge="_separatorContent_wkhw7_232",je="_error_wkhw7_244",be="_errorList_wkhw7_250",l={fieldSet:se,legend:ce,fieldGroup:pe,field:me,content:ue,label:Fe,title:he,description:fe,separator:ve,separatorLine:xe,separatorContent:ge,error:je,errorList:be};function ie({className:i,...a}){return e.jsx("fieldset",{"data-slot":"field-set",className:d(l.fieldSet,i),...a})}n(ie,"FieldSet");function ae({className:i,variant:a="legend",...t}){return e.jsx("legend",{"data-slot":"field-legend","data-variant":a,className:d(l.legend,i),...t})}n(ae,"FieldLegend");function _({className:i,...a}){return e.jsx("div",{"data-slot":"field-group",className:d(l.fieldGroup,i),...a})}n(_,"FieldGroup");function o({className:i,orientation:a="vertical",...t}){return e.jsx("div",{role:"group","data-slot":"field","data-orientation":a,className:d(l.field,i),...t})}n(o,"Field");function u({className:i,...a}){return e.jsx("div",{"data-slot":"field-content",className:d(l.content,i),...a})}n(u,"FieldContent");function r({className:i,...a}){return e.jsx(de,{"data-slot":"field-label",className:d(l.label,i),...a})}n(r,"FieldLabel");function N({className:i,...a}){return e.jsx("div",{"data-slot":"field-label",className:d(l.title,i),...a})}n(N,"FieldTitle");function c({className:i,...a}){return e.jsx("p",{"data-slot":"field-description",className:d(l.description,i),...a})}n(c,"FieldDescription");function ne({children:i,className:a,...t}){return e.jsxs("div",{"data-slot":"field-separator","data-content":!!i,className:d(l.separator,a),...t,children:[e.jsx("div",{className:l.separatorLine,"aria-hidden":"true"}),i&&e.jsx("span",{className:l.separatorContent,"data-slot":"field-separator-content",children:i})]})}n(ne,"FieldSeparator");function P({className:i,children:a,errors:t,...oe}){const w=te.useMemo(()=>{var C;if(a)return a;if(!(t!=null&&t.length))return null;const L=[...new Map(t.map(s=>[s==null?void 0:s.message,s])).values()];return L.length===1?(C=L[0])==null?void 0:C.message:e.jsx("ul",{className:l.errorList,children:L.map((s,re)=>(s==null?void 0:s.message)&&e.jsx("li",{children:s.message},re))})},[a,t]);return w?e.jsx("div",{role:"alert","data-slot":"field-error",className:d(l.error,i),...oe,children:w}):null}n(P,"FieldError");o.__docgenInfo={description:`Campo de formulário: junta rótulo, controle, descrição e erro.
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
<FieldLabel htmlFor="nome">Nome</FieldLabel>`,methods:[],displayName:"FieldLabel"};ae.__docgenInfo={description:`Título de um \`FieldSet\`.

@component
@param {FieldLegendProps} props - Props nativas de \`<legend>\`.
@param {"legend" | "label"} [props.variant="legend"] - Tamanho de título ou de rótulo.
@returns {React.ReactElement} A legenda.

@example
<FieldLegend variant="label">Notificações</FieldLegend>`,methods:[],displayName:"FieldLegend",props:{variant:{required:!1,tsType:{name:"union",raw:'"legend" | "label"',elements:[{name:"literal",value:'"legend"'},{name:"literal",value:'"label"'}]},description:"`legend` é o título do conjunto; `label` tem o tamanho de um rótulo.",defaultValue:{value:'"legend"',computed:!1}}}};ne.__docgenInfo={description:`Linha divisória entre campos, com texto opcional no meio.

@component
@param {FieldSeparatorProps} props - Props nativas de \`<div>\`.
@param {React.ReactNode} [props.children] - Texto exibido no meio da linha.
@returns {React.ReactElement} O separador.

@example
<FieldSeparator>ou continue com</FieldSeparator>`,methods:[],displayName:"FieldSeparator",props:{children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};ie.__docgenInfo={description:`Agrupa campos relacionados num \`<fieldset>\`.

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
<FieldTitle>Plano</FieldTitle>`,methods:[],displayName:"FieldTitle"};const Ue={title:"Components/inputs/Field",component:o,tags:["autodocs"],argTypes:{orientation:{options:["vertical","horizontal","responsive"],control:{type:"radio"},description:"Direção do campo. `responsive` fica lado a lado quando o FieldGroup tem 28rem ou mais"},"data-invalid":{control:{type:"boolean"},description:"Marca o campo como inválido (rótulo em vermelho)"},"data-disabled":{control:{type:"boolean"},description:"Esmaece o rótulo quando o controle está desabilitado"}},decorators:[i=>e.jsx("div",{style:{width:"100%",maxWidth:420},children:e.jsx(i,{})})]},F={args:{orientation:"vertical"},render:n(i=>e.jsxs(o,{...i,children:[e.jsx(r,{htmlFor:"field-nome",children:"Nome completo"}),e.jsx(p,{id:"field-nome",placeholder:"Maria Silva"}),e.jsx(c,{children:"Como aparece no seu documento."})]}),"render")},h={render:n(()=>e.jsxs(o,{"data-invalid":!0,children:[e.jsx(r,{htmlFor:"field-email",children:"E-mail"}),e.jsx(p,{id:"field-email",type:"email",defaultValue:"maria@","aria-invalid":!0}),e.jsx(P,{errors:[{message:"Informe um e-mail válido."}]})]}),"render")},f={render:n(()=>e.jsxs(o,{"data-invalid":!0,children:[e.jsx(r,{htmlFor:"field-senha",children:"Senha"}),e.jsx(p,{id:"field-senha",type:"password",defaultValue:"123","aria-invalid":!0}),e.jsx(P,{errors:[{message:"Use pelo menos 8 caracteres."},{message:"Inclua um número e uma letra."},{message:"Use pelo menos 8 caracteres."}]})]}),"render")},v={render:n(()=>e.jsxs(o,{orientation:"horizontal",children:[e.jsxs(u,{children:[e.jsx(r,{htmlFor:"field-notificacoes",children:"Notificações"}),e.jsx(c,{children:"Avisos por e-mail sobre seus projetos."})]}),e.jsx(S,{id:"field-notificacoes",defaultChecked:!0})]}),"render")},x={render:n(()=>e.jsxs(o,{"data-disabled":!0,children:[e.jsx(r,{htmlFor:"field-empresa",children:"Empresa"}),e.jsx(p,{id:"field-empresa",defaultValue:"Acme",disabled:!0}),e.jsx(c,{children:"Definida pelo administrador da conta."})]}),"render")},g={render:n(()=>e.jsxs(_,{children:[e.jsxs(o,{orientation:"responsive",children:[e.jsxs(u,{children:[e.jsx(r,{htmlFor:"field-cargo",children:"Cargo"}),e.jsx(c,{children:"Aparece no seu perfil."})]}),e.jsx(p,{id:"field-cargo",placeholder:"Designer"})]}),e.jsxs(o,{orientation:"responsive",children:[e.jsxs(u,{children:[e.jsx(r,{htmlFor:"field-idioma",children:"Idioma"}),e.jsx(c,{children:"Idioma da interface."})]}),e.jsxs(ee,{id:"field-idioma",defaultValue:"pt",children:[e.jsx(m,{value:"pt",children:"Português"}),e.jsx(m,{value:"en",children:"Inglês"}),e.jsx(m,{value:"es",children:"Espanhol"})]})]})]}),"render")},j={render:n(()=>e.jsxs(_,{children:[e.jsx(r,{htmlFor:"field-plano-pro",children:e.jsxs(o,{orientation:"horizontal",children:[e.jsxs(u,{children:[e.jsx(N,{children:"Plano Pro"}),e.jsx(c,{children:"Projetos ilimitados e suporte."})]}),e.jsx(S,{id:"field-plano-pro",defaultChecked:!0})]})}),e.jsx(r,{htmlFor:"field-plano-time",children:e.jsxs(o,{orientation:"horizontal",children:[e.jsxs(u,{children:[e.jsx(N,{children:"Plano Time"}),e.jsx(c,{children:"Para equipes de até 20 pessoas."})]}),e.jsx(S,{id:"field-plano-time"})]})})]}),"render")},b={render:n(()=>e.jsx("form",{onSubmit:n(i=>i.preventDefault(),"onSubmit"),children:e.jsxs(ie,{children:[e.jsx(ae,{children:"Endereço de cobrança"}),e.jsx(c,{children:"Usado na nota fiscal."}),e.jsxs(_,{children:[e.jsxs(o,{children:[e.jsx(r,{htmlFor:"field-rua",children:"Rua"}),e.jsx(p,{id:"field-rua",placeholder:"Av. Paulista, 1000"})]}),e.jsxs("div",{style:{display:"flex",gap:16},children:[e.jsxs(o,{children:[e.jsx(r,{htmlFor:"field-cidade",children:"Cidade"}),e.jsx(p,{id:"field-cidade",placeholder:"São Paulo"})]}),e.jsxs(o,{children:[e.jsx(r,{htmlFor:"field-uf",children:"Estado"}),e.jsxs(ee,{id:"field-uf",defaultValue:"SP",children:[e.jsx(m,{value:"SP",children:"SP"}),e.jsx(m,{value:"RJ",children:"RJ"}),e.jsx(m,{value:"MG",children:"MG"})]})]})]}),e.jsx(ne,{children:"ou"}),e.jsxs(o,{orientation:"horizontal",children:[e.jsx(r,{htmlFor:"field-mesmo",children:"Usar o endereço da empresa"}),e.jsx(S,{id:"field-mesmo"})]}),e.jsxs(o,{orientation:"horizontal",children:[e.jsx(E,{type:"submit",children:"Salvar"}),e.jsx(E,{type:"button",variant:"outline",children:"Cancelar"})]})]})]})}),"render")};var y,D,R;F.parameters={...F.parameters,docs:{...(y=F.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    orientation: "vertical"
  },
  render: args => <Field {...args}>
      <FieldLabel htmlFor="field-nome">Nome completo</FieldLabel>
      <Input id="field-nome" placeholder="Maria Silva" />
      <FieldDescription>Como aparece no seu documento.</FieldDescription>
    </Field>
}`,...(R=(D=F.parameters)==null?void 0:D.docs)==null?void 0:R.source}}};var I,G,T;h.parameters={...h.parameters,docs:{...(I=h.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => <Field data-invalid>
      <FieldLabel htmlFor="field-email">E-mail</FieldLabel>
      <Input id="field-email" type="email" defaultValue="maria@" aria-invalid />
      <FieldError errors={[{
      message: "Informe um e-mail válido."
    }]} />
    </Field>
}`,...(T=(G=h.parameters)==null?void 0:G.docs)==null?void 0:T.source}}};var k,O,z;f.parameters={...f.parameters,docs:{...(k=f.parameters)==null?void 0:k.docs,source:{originalSource:`{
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
}`,...(z=(O=f.parameters)==null?void 0:O.docs)==null?void 0:z.source}}};var q,A,M;v.parameters={...v.parameters,docs:{...(q=v.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: () => <Field orientation="horizontal">
      <FieldContent>
        <FieldLabel htmlFor="field-notificacoes">Notificações</FieldLabel>
        <FieldDescription>
          Avisos por e-mail sobre seus projetos.
        </FieldDescription>
      </FieldContent>
      <Switch id="field-notificacoes" defaultChecked />
    </Field>
}`,...(M=(A=v.parameters)==null?void 0:A.docs)==null?void 0:M.source}}};var V,U,B;x.parameters={...x.parameters,docs:{...(V=x.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => <Field data-disabled>
      <FieldLabel htmlFor="field-empresa">Empresa</FieldLabel>
      <Input id="field-empresa" defaultValue="Acme" disabled />
      <FieldDescription>Definida pelo administrador da conta.</FieldDescription>
    </Field>
}`,...(B=(U=x.parameters)==null?void 0:U.docs)==null?void 0:B.source}}};var J,H,Q;g.parameters={...g.parameters,docs:{...(J=g.parameters)==null?void 0:J.docs,source:{originalSource:`{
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
}`,...($=(Z=b.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};const Be=["Default","Invalid","MultipleErrors","Horizontal","Disabled","Responsive","ChoiceCard","Form"];export{j as ChoiceCard,F as Default,x as Disabled,b as Form,v as Horizontal,h as Invalid,f as MultipleErrors,g as Responsive,Be as __namedExportsOrder,Ue as default};
