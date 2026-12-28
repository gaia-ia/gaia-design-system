var Z=Object.defineProperty;var s=(r,M)=>Z(r,"name",{value:M,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{B as a}from"./index-Ccbg4xlF.js";import{c as q}from"./createLucideIcon-BG9rLDXY.js";import"./index-BTKtewIM.js";import"./clsx-DBe7CcG5.js";import"./index-Is_GtufT.js";/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",key:"3c2336"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],G=q("badge-check",F),P=["default","secondary","destructive","outline","ghost","link","success","warning","info"],$={title:"Components/general/Badge",component:a,tags:["autodocs"],argTypes:{children:{control:{type:"text"},description:"Texto exibido dentro do badge"},variant:{options:P,control:{type:"radio"},description:"Estilo visual. As do shadcn (default, secondary, destructive, outline, ghost, link) e as de status em versão suave (success, warning, info)."},asChild:{control:{type:"boolean"},description:"Renderiza o filho (ex.: um link) no lugar do `<span>`"}},args:{children:"Badge",variant:"default"}},t={},i={args:{variant:"secondary"}},c={args:{variant:"destructive",children:"Erro"}},d={args:{variant:"outline"}},n={render:s(()=>e.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:P.map(r=>e.jsx(a,{variant:r,children:r},r))}),"render")},o={render:s(()=>e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[e.jsx(a,{variant:"success",children:"Ativo"}),e.jsx(a,{variant:"warning",children:"Pendente"}),e.jsx(a,{variant:"info",children:"Em análise"}),e.jsx(a,{variant:"destructive",children:"Cancelado"})]}),"render")},p={render:s(()=>e.jsxs(a,{variant:"secondary",children:[e.jsx(G,{}),"Verificado"]}),"render")},l={render:s(()=>e.jsx(a,{asChild:!0,variant:"outline",children:e.jsx("a",{href:"#notificacoes",children:"3 notificações"})}),"render")};var m,u,g;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(g=(u=t.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var v,f,h;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    variant: "secondary"
  }
}`,...(h=(f=i.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};var x,y,B;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    variant: "destructive",
    children: "Erro"
  }
}`,...(B=(y=c.parameters)==null?void 0:y.docs)==null?void 0:B.source}}};var S,j,C;d.parameters={...d.parameters,docs:{...(S=d.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    variant: "outline"
  }
}`,...(C=(j=d.parameters)==null?void 0:j.docs)==null?void 0:C.source}}};var k,w,A,E,V;n.parameters={...n.parameters,docs:{...(k=n.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 8,
    flexWrap: "wrap"
  }}>
      {VARIANTS.map(variant => <Badge key={variant} variant={variant}>
          {variant}
        </Badge>)}
    </div>
}`,...(A=(w=n.parameters)==null?void 0:w.docs)==null?void 0:A.source},description:{story:"Todas as variantes lado a lado, para comparar.",...(V=(E=n.parameters)==null?void 0:E.docs)==null?void 0:V.description}}};var b,I,T,D,R;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 8,
    flexWrap: "wrap"
  }}>
      <Badge variant="success">Ativo</Badge>
      <Badge variant="warning">Pendente</Badge>
      <Badge variant="info">Em análise</Badge>
      <Badge variant="destructive">Cancelado</Badge>
    </div>
}`,...(T=(I=o.parameters)==null?void 0:I.docs)==null?void 0:T.source},description:{story:"Status em versão suave, para tabelas e listas.",...(R=(D=o.parameters)==null?void 0:D.docs)==null?void 0:R.description}}};var W,_,L;p.parameters={...p.parameters,docs:{...(W=p.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => <Badge variant="secondary">
      <BadgeCheck />
      Verificado
    </Badge>
}`,...(L=(_=p.parameters)==null?void 0:_.docs)==null?void 0:L.source}}};var N,O,z;l.parameters={...l.parameters,docs:{...(N=l.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => <Badge asChild variant="outline">
      <a href="#notificacoes">3 notificações</a>
    </Badge>
}`,...(z=(O=l.parameters)==null?void 0:O.docs)==null?void 0:z.source}}};const ee=["Default","Secondary","Destructive","Outline","Variantes","Status","ComIcone","ComoLink"];export{p as ComIcone,l as ComoLink,t as Default,c as Destructive,d as Outline,i as Secondary,o as Status,n as Variantes,ee as __namedExportsOrder,$ as default};
