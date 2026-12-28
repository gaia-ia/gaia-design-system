var A=Object.defineProperty;var a=(o,r)=>A(o,"name",{value:r,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{c as n}from"./clsx-DBe7CcG5.js";import{B as p}from"./index-DuU9YlST.js";import"./index-BTKtewIM.js";import"./index-Is_GtufT.js";const H="_card_9zxqv_3",F="_header_9zxqv_17",E="_title_9zxqv_29",b="_description_9zxqv_37",O="_action_9zxqv_42",q="_content_9zxqv_49",I="_footer_9zxqv_53",t={card:H,header:F,title:E,description:b,action:O,content:q,footer:I};function i({className:o,...r}){return e.jsx("div",{"data-slot":"card",className:n(t.card,o),...r})}a(i,"Card");function l({className:o,...r}){return e.jsx("div",{"data-slot":"card-header",className:n(t.header,o),...r})}a(l,"CardHeader");function m({className:o,...r}){return e.jsx("div",{"data-slot":"card-title",className:n(t.title,o),...r})}a(m,"CardTitle");function C({className:o,...r}){return e.jsx("div",{"data-slot":"card-description",className:n(t.description,o),...r})}a(C,"CardDescription");function y({className:o,...r}){return e.jsx("div",{"data-slot":"card-action",className:n(t.action,o),...r})}a(y,"CardAction");function B({className:o,...r}){return e.jsx("div",{"data-slot":"card-content",className:n(t.content,o),...r})}a(B,"CardContent");function z({className:o,...r}){return e.jsx("div",{"data-slot":"card-footer",className:n(t.footer,o),...r})}a(z,"CardFooter");i.__docgenInfo={description:`Superfície que agrupa conteúdo relacionado, no padrão shadcn. Pode ser
usado com as partes (\`CardHeader\`, \`CardContent\`…) ou com conteúdo solto.

@component
@param {CardProps} props - Props de \`<div>\`.
@param {string} [props.className] - Classes extras.
@returns {React.ReactElement} O card.

@example
<Card>
  <CardHeader>
    <CardTitle>Plano</CardTitle>
    <CardDescription>Uso deste mês</CardDescription>
    <CardAction><Button size="sm">Editar</Button></CardAction>
  </CardHeader>
  <CardContent>…</CardContent>
  <CardFooter>…</CardFooter>
</Card>

@example
<Card className="meu-card">
  <p>Conteúdo solto</p>
</Card>`,methods:[],displayName:"Card"};y.__docgenInfo={description:`Ação no canto superior direito do cabeçalho (botão, menu).

@component
@param {CardActionProps} props - Props de \`<div>\`.
@returns {React.ReactElement} O contêiner da ação.
@example
<CardAction><Button variant="ghost" size="icon-sm">…</Button></CardAction>`,methods:[],displayName:"CardAction"};B.__docgenInfo={description:`Corpo do card.

@component
@param {CardContentProps} props - Props de \`<div>\`.
@returns {React.ReactElement} O conteúdo.
@example
<CardContent>…</CardContent>`,methods:[],displayName:"CardContent"};C.__docgenInfo={description:`Texto de apoio abaixo do título.

@component
@param {CardDescriptionProps} props - Props de \`<div>\`.
@returns {React.ReactElement} A descrição.
@example
<CardDescription>Uso deste mês</CardDescription>`,methods:[],displayName:"CardDescription"};z.__docgenInfo={description:`Rodapé do card, em linha (botões, totais).

@component
@param {CardFooterProps} props - Props de \`<div>\`.
@returns {React.ReactElement} O rodapé.
@example
<CardFooter><Button>Salvar</Button></CardFooter>`,methods:[],displayName:"CardFooter"};l.__docgenInfo={description:`Cabeçalho do card: título, descrição e ação opcional à direita.

@component
@param {CardHeaderProps} props - Props de \`<div>\`.
@returns {React.ReactElement} O cabeçalho.
@example
<CardHeader><CardTitle>Plano</CardTitle></CardHeader>`,methods:[],displayName:"CardHeader"};m.__docgenInfo={description:`Título do card.

@component
@param {CardTitleProps} props - Props de \`<div>\`.
@returns {React.ReactElement} O título.
@example
<CardTitle>Plano</CardTitle>`,methods:[],displayName:"CardTitle"};const G={title:"Components/general/Card",component:i,tags:["autodocs"],argTypes:{children:{control:{type:"text"},description:"Conteúdo do card"},className:{control:{type:"text"},description:"Classes extras"}},decorators:[o=>e.jsx("div",{style:{maxWidth:380},children:e.jsx(o,{})})]},d={args:{children:"Conteúdo do card"}},s={render:a(o=>e.jsxs(i,{...o,children:[e.jsxs(l,{children:[e.jsx(m,{children:"Plano Pro"}),e.jsx(C,{children:"Uso de créditos deste mês"}),e.jsx(y,{children:e.jsx(p,{variant:"link",size:"sm",children:"Detalhes"})})]}),e.jsx(B,{children:e.jsx("p",{children:"Você usou 1.240 de 2.000 créditos. O ciclo renova em 12 dias."})}),e.jsxs(z,{children:[e.jsx(p,{variant:"outline",children:"Cancelar"}),e.jsx(p,{children:"Fazer upgrade"})]})]}),"render")},c={render:a(o=>e.jsx(i,{...o,children:e.jsxs(l,{children:[e.jsx(m,{children:"Notificações"}),e.jsx(C,{children:"Você tem 3 mensagens não lidas."})]})}),"render")};var u,x,h,_,v;d.parameters={...d.parameters,docs:{...(u=d.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    children: "Conteúdo do card"
  }
}`,...(h=(x=d.parameters)==null?void 0:x.docs)==null?void 0:h.source},description:{story:"Uso antigo: conteúdo solto dentro do Card.",...(v=(_=d.parameters)==null?void 0:_.docs)==null?void 0:v.description}}};var f,g,j,P,N;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: args => <Card {...args}>
      <CardHeader>
        <CardTitle>Plano Pro</CardTitle>
        <CardDescription>Uso de créditos deste mês</CardDescription>
        <CardAction>
          <Button variant="link" size="sm">
            Detalhes
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>Você usou 1.240 de 2.000 créditos. O ciclo renova em 12 dias.</p>
      </CardContent>
      <CardFooter>
        <Button variant="outline">Cancelar</Button>
        <Button>Fazer upgrade</Button>
      </CardFooter>
    </Card>
}`,...(j=(g=s.parameters)==null?void 0:g.docs)==null?void 0:j.source},description:{story:"API composta do shadcn: cabeçalho, ação, conteúdo e rodapé.",...(N=(P=s.parameters)==null?void 0:P.docs)==null?void 0:N.description}}};var R,T,D;c.parameters={...c.parameters,docs:{...(R=c.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: args => <Card {...args}>
      <CardHeader>
        <CardTitle>Notificações</CardTitle>
        <CardDescription>Você tem 3 mensagens não lidas.</CardDescription>
      </CardHeader>
    </Card>
}`,...(D=(T=c.parameters)==null?void 0:T.docs)==null?void 0:D.source}}};const J=["Default","Composto","SoCabecalho"];export{s as Composto,d as Default,c as SoCabecalho,J as __namedExportsOrder,G as default};
