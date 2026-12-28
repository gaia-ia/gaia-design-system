var P=Object.defineProperty;var t=(a,n)=>P(a,"name",{value:n,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{c as o}from"./clsx-DBe7CcG5.js";import{S as R}from"./index-Is_GtufT.js";import{c as f}from"./createLucideIcon-BG9rLDXY.js";import{B as q}from"./index-DuU9YlST.js";import{P as L}from"./plus-BMaMLS0j.js";import"./index-BTKtewIM.js";/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["circle",{cx:"11.5",cy:"14.5",r:"2.5",key:"1bq0ko"}],["path",{d:"M13.3 16.3 15 18",key:"2quom7"}]],X=f("file-search",J);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=[["polyline",{points:"22 12 16 12 14 15 10 15 8 12 2 12",key:"o97t9d"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}]],v=f("inbox",A);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=[["path",{d:"M12 22v-9",key:"x3hkom"}],["path",{d:"M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z",key:"2ntwy6"}],["path",{d:"M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13",key:"1pmm1c"}],["path",{d:"M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z",key:"12ttoo"}]],W=f("package-open",B),O="_empty_109me_1",$="_header_109me_24",F="_media_109me_32",Q="_title_109me_58",Y="_description_109me_66",G="_content_109me_87",s={empty:O,header:$,media:F,title:Q,description:Y,content:G};function i({className:a,...n}){return e.jsx("div",{"data-slot":"empty",className:o(s.empty,a),...n})}t(i,"Empty");function p({className:a,...n}){return e.jsx("div",{"data-slot":"empty-header",className:o(s.header,a),...n})}t(p,"EmptyHeader");function r({className:a,variant:n="default",...E}){return e.jsx("div",{"data-slot":"empty-icon","data-variant":n,className:o(s.media,a),...E})}t(r,"EmptyMedia");function d({className:a,asChild:n=!1,...E}){const V=n?R:"div";return e.jsx(V,{"data-slot":"empty-title",className:o(s.title,a),...E})}t(d,"EmptyTitle");function c({className:a,...n}){return e.jsx("div",{"data-slot":"empty-description",className:o(s.description,a),...n})}t(c,"EmptyDescription");function I({className:a,...n}){return e.jsx("div",{"data-slot":"empty-content",className:o(s.content,a),...n})}t(I,"EmptyContent");i.__docgenInfo={description:`Root container for an empty state. Renders a centered, dashed-border block
intended to wrap a header, optional media, and call-to-action content.

@component
@param {React.ComponentProps<"div">} props - Native \`<div>\` props.
@returns {JSX.Element} The empty state container.

@example
<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon"><Inbox /></EmptyMedia>
    <EmptyTitle>No messages yet</EmptyTitle>
    <EmptyDescription>You'll see new messages here.</EmptyDescription>
  </EmptyHeader>
</Empty>`,methods:[],displayName:"Empty"};I.__docgenInfo={description:`Content section of the \`Empty\` state — use it to host action buttons or
supplementary controls below the header.

@component
@param {React.ComponentProps<"div">} props - Native \`<div>\` props.
@returns {JSX.Element} The empty state content.`,methods:[],displayName:"EmptyContent"};c.__docgenInfo={description:`Description for the \`Empty\` state. Renders muted secondary text and styles
any inline anchors with an underline and primary-colored hover.

@component
@param {React.ComponentProps<"div">} props - Native \`<div>\` props.
@returns {JSX.Element} The empty state description.`,methods:[],displayName:"EmptyDescription"};p.__docgenInfo={description:`Header section of an \`Empty\` state. Stacks the media, title, and description
vertically and constrains them to a readable max-width.

@component
@param {React.ComponentProps<"div">} props - Native \`<div>\` props.
@returns {JSX.Element} The empty state header.`,methods:[],displayName:"EmptyHeader"};r.__docgenInfo={description:`Media slot for the \`Empty\` header — typically an icon or illustration.

The \`icon\` variant renders a 2.5rem rounded square with a muted background,
matching shadcn's compact icon treatment. The \`default\` variant is a
transparent wrapper for larger custom artwork.

@component
@param {EmptyMediaProps} props - Component props.
@param {"default" | "icon"} [props.variant="default"] - Visual treatment.
@returns {JSX.Element} The media slot.`,methods:[],displayName:"EmptyMedia",props:{variant:{required:!1,tsType:{name:"union",raw:'"default" | "icon"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"icon"'}]},description:"",defaultValue:{value:'"default"',computed:!1}}}};d.__docgenInfo={description:`Title for the \`Empty\` state. Renders as a small heading using the heading
font family.

@component
@param {React.ComponentProps<"div">} props - Native \`<div>\` props.
@param {boolean} [props.asChild=false] - Render the child element instead
  (e.g. an \`<h2>\`), keeping the title styles — for a real heading level.
@returns {JSX.Element} The empty state title.`,methods:[],displayName:"EmptyTitle",props:{asChild:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}};const K="_panel_1arlo_6",U={panel:K},Z=t(a=>e.jsx("div",{className:U.panel,children:e.jsx(a,{})}),"EmptyDecorator"),pe={title:"Components/general/Empty",component:r,tags:["autodocs"],decorators:[Z],argTypes:{variant:{options:["default","icon"],control:{type:"radio"},description:"Tratamento visual do slot de mídia: `icon` para um quadrado arredondado com fundo suave, `default` para artes maiores sem fundo"}}},m={args:{variant:"icon"},render:t(a=>e.jsx(i,{children:e.jsxs(p,{children:[e.jsx(r,{...a,children:e.jsx(v,{})}),e.jsx(d,{children:"Nenhuma mensagem por aqui"}),e.jsx(c,{children:"Quando você receber novas mensagens, elas aparecerão neste espaço."})]})}),"render")},l={args:{variant:"icon"},render:t(a=>e.jsxs(i,{children:[e.jsxs(p,{children:[e.jsx(r,{...a,children:e.jsx(W,{})}),e.jsx(d,{children:"Sem produtos cadastrados"}),e.jsx(c,{children:"Cadastre seu primeiro produto para começar a vender."})]}),e.jsx(I,{children:e.jsxs(q,{onClick:t(()=>window.alert("Criar produto"),"onClick"),children:[e.jsx(L,{size:16}),"Criar produto"]})})]}),"render")},u={args:{variant:"icon"},render:t(a=>e.jsx(i,{children:e.jsxs(p,{children:[e.jsx(r,{...a,children:e.jsx(X,{})}),e.jsx(d,{children:"Nenhum resultado encontrado"}),e.jsx(c,{children:"Tente ajustar os filtros ou refazer sua busca."})]})}),"render")},y={args:{variant:"default"},render:t(a=>e.jsx(i,{children:e.jsxs(p,{children:[e.jsx(r,{...a,children:e.jsx(v,{size:48,color:"var(--muted-foreground)"})}),e.jsx(d,{children:"Tudo limpo por aqui"}),e.jsx(c,{children:"Você está em dia. Vamos descansar um pouco."})]})}),"render")},h={args:{variant:"icon"},render:t(a=>e.jsx(i,{children:e.jsxs(p,{children:[e.jsx(r,{...a,children:e.jsx(v,{})}),e.jsx(d,{children:"Sua caixa de entrada está vazia"}),e.jsxs(c,{children:["Saiba mais em"," ",e.jsx("a",{href:"#configuracoes",children:"configurações de notificação"})," para começar a receber atualizações."]})]})}),"render")};var x,g,j;m.parameters={...m.parameters,docs:{...(x=m.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    variant: "icon"
  },
  render: args => <Empty>
      <EmptyHeader>
        <EmptyMedia {...args}>
          <Inbox />
        </EmptyMedia>
        <EmptyTitle>Nenhuma mensagem por aqui</EmptyTitle>
        <EmptyDescription>
          Quando você receber novas mensagens, elas aparecerão neste espaço.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
}`,...(j=(g=m.parameters)==null?void 0:g.docs)==null?void 0:j.source}}};var _,T,N;l.parameters={...l.parameters,docs:{...(_=l.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    variant: "icon"
  },
  render: args => <Empty>
      <EmptyHeader>
        <EmptyMedia {...args}>
          <PackageOpen />
        </EmptyMedia>
        <EmptyTitle>Sem produtos cadastrados</EmptyTitle>
        <EmptyDescription>
          Cadastre seu primeiro produto para começar a vender.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={() => window.alert("Criar produto")}>
          <Plus size={16} />
          Criar produto
        </Button>
      </EmptyContent>
    </Empty>
}`,...(N=(T=l.parameters)==null?void 0:T.docs)==null?void 0:N.source}}};var k,M,b;u.parameters={...u.parameters,docs:{...(k=u.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    variant: "icon"
  },
  render: args => <Empty>
      <EmptyHeader>
        <EmptyMedia {...args}>
          <FileSearch />
        </EmptyMedia>
        <EmptyTitle>Nenhum resultado encontrado</EmptyTitle>
        <EmptyDescription>
          Tente ajustar os filtros ou refazer sua busca.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
}`,...(b=(M=u.parameters)==null?void 0:M.docs)==null?void 0:b.source}}};var C,S,D;y.parameters={...y.parameters,docs:{...(C=y.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    variant: "default"
  },
  render: args => <Empty>
      <EmptyHeader>
        <EmptyMedia {...args}>
          <Inbox size={48} color="var(--muted-foreground)" />
        </EmptyMedia>
        <EmptyTitle>Tudo limpo por aqui</EmptyTitle>
        <EmptyDescription>
          Você está em dia. Vamos descansar um pouco.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
}`,...(D=(S=y.parameters)==null?void 0:S.docs)==null?void 0:D.source}}};var H,w,z;h.parameters={...h.parameters,docs:{...(H=h.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    variant: "icon"
  },
  render: args => <Empty>
      <EmptyHeader>
        <EmptyMedia {...args}>
          <Inbox />
        </EmptyMedia>
        <EmptyTitle>Sua caixa de entrada está vazia</EmptyTitle>
        <EmptyDescription>
          Saiba mais em{" "}
          <a href="#configuracoes">configurações de notificação</a> para começar
          a receber atualizações.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
}`,...(z=(w=h.parameters)==null?void 0:w.docs)==null?void 0:z.source}}};const de=["Default","WithAction","IconVariant","DefaultVariant","WithLink"];export{m as Default,y as DefaultVariant,u as IconVariant,l as WithAction,h as WithLink,de as __namedExportsOrder,pe as default};
