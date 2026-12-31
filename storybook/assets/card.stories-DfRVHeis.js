var H=Object.defineProperty;var n=(o,r)=>H(o,"name",{value:r,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{B as p}from"./index-0JKWWUE9.js";import{c as a}from"./clsx-DBe7CcG5.js";import"./index-BTKtewIM.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-BKa2ZyKm.js";const F="_card_nqp8t_3",E="_header_nqp8t_17",b="_title_nqp8t_29",O="_description_nqp8t_37",q="_action_nqp8t_42",I="_content_nqp8t_49",S="_footer_nqp8t_53",t={card:F,header:E,title:b,description:O,action:q,content:I,footer:S};function i({className:o,...r}){return e.jsx("div",{"data-slot":"card",className:a(t.card,o),...r})}n(i,"Card");function l({className:o,...r}){return e.jsx("div",{"data-slot":"card-header",className:a(t.header,o),...r})}n(l,"CardHeader");function m({className:o,...r}){return e.jsx("div",{"data-slot":"card-title",className:a(t.title,o),...r})}n(m,"CardTitle");function C({className:o,...r}){return e.jsx("div",{"data-slot":"card-description",className:a(t.description,o),...r})}n(C,"CardDescription");function y({className:o,...r}){return e.jsx("div",{"data-slot":"card-action",className:a(t.action,o),...r})}n(y,"CardAction");function B({className:o,...r}){return e.jsx("div",{"data-slot":"card-content",className:a(t.content,o),...r})}n(B,"CardContent");function A({className:o,...r}){return e.jsx("div",{"data-slot":"card-footer",className:a(t.footer,o),...r})}n(A,"CardFooter");i.__docgenInfo={description:`Superfície que agrupa conteúdo relacionado, no padrão shadcn. Pode ser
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
<CardDescription>Uso deste mês</CardDescription>`,methods:[],displayName:"CardDescription"};A.__docgenInfo={description:`Rodapé do card, em linha (botões, totais).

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
<CardTitle>Plano</CardTitle>`,methods:[],displayName:"CardTitle"};const J={title:"Components/general/Card",component:i,tags:["autodocs"],argTypes:{children:{control:{type:"text"},description:"Conteúdo do card"},className:{control:{type:"text"},description:"Classes extras"}},decorators:[o=>e.jsx("div",{style:{maxWidth:380},children:e.jsx(o,{})})]},d={args:{children:"Conteúdo do card"}},s={render:n(o=>e.jsxs(i,{...o,children:[e.jsxs(l,{children:[e.jsx(m,{children:"Plano Pro"}),e.jsx(C,{children:"Uso de créditos deste mês"}),e.jsx(y,{children:e.jsx(p,{variant:"link",size:"sm",children:"Detalhes"})})]}),e.jsx(B,{children:e.jsx("p",{children:"Você usou 1.240 de 2.000 créditos. O ciclo renova em 12 dias."})}),e.jsxs(A,{children:[e.jsx(p,{variant:"outline",children:"Cancelar"}),e.jsx(p,{children:"Fazer upgrade"})]})]}),"render")},c={render:n(o=>e.jsx(i,{...o,children:e.jsxs(l,{children:[e.jsx(m,{children:"Notificações"}),e.jsx(C,{children:"Você tem 3 mensagens não lidas."})]})}),"render")};var u,h,x,_,f;d.parameters={...d.parameters,docs:{...(u=d.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    children: "Conteúdo do card"
  }
}`,...(x=(h=d.parameters)==null?void 0:h.docs)==null?void 0:x.source},description:{story:"Uso antigo: conteúdo solto dentro do Card.",...(f=(_=d.parameters)==null?void 0:_.docs)==null?void 0:f.description}}};var g,j,v,P,N;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
}`,...(v=(j=s.parameters)==null?void 0:j.docs)==null?void 0:v.source},description:{story:"API composta do shadcn: cabeçalho, ação, conteúdo e rodapé.",...(N=(P=s.parameters)==null?void 0:P.docs)==null?void 0:N.description}}};var R,T,D;c.parameters={...c.parameters,docs:{...(R=c.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: args => <Card {...args}>
      <CardHeader>
        <CardTitle>Notificações</CardTitle>
        <CardDescription>Você tem 3 mensagens não lidas.</CardDescription>
      </CardHeader>
    </Card>
}`,...(D=(T=c.parameters)==null?void 0:T.docs)==null?void 0:D.source}}};const K=["Default","Composto","SoCabecalho"];export{s as Composto,d as Default,c as SoCabecalho,K as __namedExportsOrder,J as default};
