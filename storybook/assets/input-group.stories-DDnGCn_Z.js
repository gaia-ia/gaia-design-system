var X=Object.defineProperty;var o=(e,t)=>X(e,"name",{value:t,configurable:!0});import{j as n}from"./jsx-runtime-CI4hjjks.js";import{K as Y}from"./index-zpgda96b.js";import{B as Z}from"./index-0JKWWUE9.js";import{c as l}from"./clsx-DBe7CcG5.js";import{S as v}from"./search-FrTk6WGH.js";import{C as nn}from"./copy-DwGaZh36.js";import{M as J}from"./mail-wPEcwW-q.js";import{I as en}from"./info-FmO7D4rV.js";import{A as on}from"./arrow-up-BOs93d_z.js";import"./index-BTKtewIM.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-BKa2ZyKm.js";const rn="_inputGroup_l7how_2",tn="_control_l7how_76",an="_input_l7how_2",pn="_textarea_l7how_105",un="_addon_l7how_114",sn="_button_l7how_188",ln="_text_l7how_105",u={inputGroup:rn,control:tn,input:an,textarea:pn,addon:un,button:sn,text:ln};function a({className:e,...t}){return n.jsx("div",{"data-slot":"input-group",role:"group",className:l(u.inputGroup,e),...t})}o(a,"InputGroup");function r({className:e,align:t="inline-start",onClick:i,...j}){return n.jsx("div",{role:"group","data-slot":"input-group-addon","data-align":t,className:l(u.addon,e),onClick:o(d=>{var A,y;i==null||i(d),!d.target.closest("button")&&((y=(A=d.currentTarget.parentElement)==null?void 0:A.querySelector("[data-slot='input-group-control']"))==null||y.focus())},"onClick"),...j})}o(r,"InputGroupAddon");function f({className:e,type:t="button",variant:i="ghost",size:j="xs",...d}){return n.jsx(Z,{type:t,variant:i,size:j,className:l(u.button,e),...d})}o(f,"InputGroupButton");function s({className:e,...t}){return n.jsx("span",{className:l(u.text,e),...t})}o(s,"InputGroupText");function p({className:e,...t}){return n.jsx("input",{"data-slot":"input-group-control",className:l(u.control,u.input,e),...t})}o(p,"InputGroupInput");function Q({className:e,...t}){return n.jsx("textarea",{"data-slot":"input-group-control",className:l(u.control,u.textarea,e),...t})}o(Q,"InputGroupTextarea");a.__docgenInfo={description:`Campo com complementos: ícones, textos, botões ou atalhos dentro da mesma
borda do input. Segue a API do \`InputGroup\` do shadcn/ui.

@component
@param {InputGroupProps} props - Props nativas de \`<div>\`.
@returns {React.ReactElement} O grupo do campo.

@example
<InputGroup>
  <InputGroupInput placeholder="Buscar..." />
  <InputGroupAddon>
    <SearchIcon />
  </InputGroupAddon>
</InputGroup>`,methods:[],displayName:"InputGroup"};r.__docgenInfo={description:`Complemento do \`InputGroup\` (ícone, texto, botão, kbd). Clicar nele leva o
foco para o campo, exceto quando o clique é num botão.

@component
@param {InputGroupAddonProps} props - Props nativas de \`<div>\`.
@param {"inline-start" | "inline-end" | "block-start" | "block-end"} [props.align="inline-start"] - Posição do complemento.
@returns {React.ReactElement} O complemento.

@example
<InputGroupAddon align="inline-end">
  <InputGroupText>.com.br</InputGroupText>
</InputGroupAddon>`,methods:[],displayName:"InputGroupAddon",props:{align:{required:!1,tsType:{name:"union",raw:`| "inline-start"
| "inline-end"
| "block-start"
| "block-end"`,elements:[{name:"literal",value:'"inline-start"'},{name:"literal",value:'"inline-end"'},{name:"literal",value:'"block-start"'},{name:"literal",value:'"block-end"'}]},description:"Posição do complemento: nas laterais (inline) ou acima/abaixo (block).",defaultValue:{value:'"inline-start"',computed:!1}}}};f.__docgenInfo={description:`Botão compacto para usar dentro de um \`InputGroupAddon\`. Por padrão é
\`ghost\`, tamanho \`xs\` e \`type="button"\`.

@component
@param {InputGroupButtonProps} props - Props do \`Button\`.
@param {"xs" | "sm" | "icon-xs" | "icon-sm"} [props.size="xs"] - Tamanho do botão.
@param {"default" | "outline" | "secondary" | "ghost" | "destructive" | "link"} [props.variant="ghost"] - Estilo visual.
@returns {React.ReactElement} O botão.

@example
<InputGroupButton size="icon-xs" aria-label="Copiar">
  <CopyIcon />
</InputGroupButton>`,methods:[],displayName:"InputGroupButton",props:{size:{required:!1,tsType:{name:"union",raw:'"xs" | "sm" | "icon-xs" | "icon-sm"',elements:[{name:"literal",value:'"xs"'},{name:"literal",value:'"sm"'},{name:"literal",value:'"icon-xs"'},{name:"literal",value:'"icon-sm"'}]},description:"",defaultValue:{value:'"xs"',computed:!1}},type:{defaultValue:{value:'"button"',computed:!1},required:!1},variant:{defaultValue:{value:'"ghost"',computed:!1},required:!1}}};p.__docgenInfo={description:`\`<input>\` sem borda própria, para usar dentro de um \`InputGroup\`.

@component
@param {InputGroupInputProps} props - Props nativas de \`<input>\`.
@returns {React.ReactElement} O campo.

@example
<InputGroupInput type="email" placeholder="voce@empresa.com" />`,methods:[],displayName:"InputGroupInput"};s.__docgenInfo={description:`Texto de apoio dentro de um \`InputGroupAddon\` (prefixo, sufixo, unidade).

@component
@param {InputGroupTextProps} props - Props nativas de \`<span>\`.
@returns {React.ReactElement} O texto.

@example
<InputGroupText>R$</InputGroupText>`,methods:[],displayName:"InputGroupText"};Q.__docgenInfo={description:`\`<textarea>\` sem borda própria, para usar dentro de um \`InputGroup\`.

@component
@param {InputGroupTextareaProps} props - Props nativas de \`<textarea>\`.
@returns {React.ReactElement} A área de texto.

@example
<InputGroup>
  <InputGroupTextarea placeholder="Escreva uma mensagem" />
  <InputGroupAddon align="block-end">
    <InputGroupButton variant="default">Enviar</InputGroupButton>
  </InputGroupAddon>
</InputGroup>`,methods:[],displayName:"InputGroupTextarea"};const yn={title:"Components/inputs/InputGroup",component:r,tags:["autodocs"],argTypes:{align:{options:["inline-start","inline-end","block-start","block-end"],control:{type:"radio"},description:"Posição do complemento: nas laterais (inline) ou acima/abaixo do campo (block)"}},decorators:[e=>n.jsx("div",{style:{width:"100%",maxWidth:380},children:n.jsx(e,{})})]},c={args:{align:"inline-start"},render:o(e=>n.jsxs(a,{children:[n.jsx(p,{placeholder:"Buscar...","aria-label":"Buscar"}),n.jsx(r,{...e,children:n.jsx(v,{})})]}),"render")},m={render:o(()=>n.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[n.jsxs(a,{children:[n.jsx(r,{children:n.jsx(s,{children:"R$"})}),n.jsx(p,{placeholder:"0,00","aria-label":"Valor"}),n.jsx(r,{align:"inline-end",children:n.jsx(s,{children:"BRL"})})]}),n.jsxs(a,{children:[n.jsx(r,{children:n.jsx(s,{children:"https://"})}),n.jsx(p,{placeholder:"meusite","aria-label":"Site"}),n.jsx(r,{align:"inline-end",children:n.jsx(s,{children:".com.br"})})]})]}),"render")},I={render:o(()=>n.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[n.jsxs(a,{children:[n.jsx(p,{readOnly:!0,defaultValue:"https://exemplo.com/convite/8f2a","aria-label":"Link de convite"}),n.jsx(r,{align:"inline-end",children:n.jsx(f,{size:"icon-xs","aria-label":"Copiar link",children:n.jsx(nn,{})})})]}),n.jsxs(a,{children:[n.jsx(r,{children:n.jsx(J,{})}),n.jsx(p,{type:"email",placeholder:"voce@empresa.com","aria-label":"E-mail"}),n.jsx(r,{align:"inline-end",children:n.jsx(f,{variant:"secondary",children:"Assinar"})})]})]}),"render")},x={render:o(()=>n.jsxs(a,{children:[n.jsx(r,{children:n.jsx(v,{})}),n.jsx(p,{placeholder:"Buscar comandos","aria-label":"Buscar"}),n.jsx(r,{align:"inline-end",children:n.jsx(Y,{children:"⌘K"})})]}),"render")},G={render:o(()=>n.jsxs(a,{children:[n.jsx(p,{id:"ig-nome",placeholder:"Maria Silva"}),n.jsxs(r,{align:"block-start",children:[n.jsx("label",{htmlFor:"ig-nome",children:"Nome completo"}),n.jsx(en,{style:{marginLeft:"auto"}})]})]}),"render")},h={render:o(()=>n.jsxs(a,{children:[n.jsx(Q,{placeholder:"Pergunte qualquer coisa...","aria-label":"Mensagem"}),n.jsxs(r,{align:"block-end",children:[n.jsx(s,{children:"0/280"}),n.jsx(f,{variant:"default",size:"icon-xs","aria-label":"Enviar",style:{marginLeft:"auto"},children:n.jsx(on,{})})]})]}),"render")},g={render:o(()=>n.jsxs(a,{children:[n.jsx(r,{children:n.jsx(J,{})}),n.jsx(p,{type:"email",defaultValue:"maria@","aria-invalid":!0,"aria-label":"E-mail"})]}),"render")},b={render:o(()=>n.jsxs(a,{"data-disabled":"true",children:[n.jsx(r,{children:n.jsx(v,{})}),n.jsx(p,{placeholder:"Buscar...","aria-label":"Buscar",disabled:!0})]}),"render")};var B,_,T;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    align: "inline-start"
  },
  render: args => <InputGroup>
      <InputGroupInput placeholder="Buscar..." aria-label="Buscar" />
      <InputGroupAddon {...args}>
        <SearchIcon />
      </InputGroupAddon>
    </InputGroup>
}`,...(T=(_=c.parameters)==null?void 0:_.docs)==null?void 0:T.source}}};var S,k,P;m.parameters={...m.parameters,docs:{...(S=m.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 16
  }}>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>R$</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput placeholder="0,00" aria-label="Valor" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>BRL</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput placeholder="meusite" aria-label="Site" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.com.br</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
}`,...(P=(k=m.parameters)==null?void 0:k.docs)==null?void 0:P.source}}};var E,R,N;I.parameters={...I.parameters,docs:{...(E=I.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 16
  }}>
      <InputGroup>
        <InputGroupInput readOnly defaultValue="https://exemplo.com/convite/8f2a" aria-label="Link de convite" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label="Copiar link">
            <CopyIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <MailIcon />
        </InputGroupAddon>
        <InputGroupInput type="email" placeholder="voce@empresa.com" aria-label="E-mail" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="secondary">Assinar</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
}`,...(N=(R=I.parameters)==null?void 0:R.docs)==null?void 0:N.source}}};var w,q,V;x.parameters={...x.parameters,docs:{...(w=x.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: () => <InputGroup>
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput placeholder="Buscar comandos" aria-label="Buscar" />
      <InputGroupAddon align="inline-end">
        <Kbd>⌘K</Kbd>
      </InputGroupAddon>
    </InputGroup>
}`,...(V=(q=x.parameters)==null?void 0:q.docs)==null?void 0:V.source}}};var C,D,K;G.parameters={...G.parameters,docs:{...(C=G.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => <InputGroup>
      <InputGroupInput id="ig-nome" placeholder="Maria Silva" />
      <InputGroupAddon align="block-start">
        <label htmlFor="ig-nome">Nome completo</label>
        <InfoIcon style={{
        marginLeft: "auto"
      }} />
      </InputGroupAddon>
    </InputGroup>
}`,...(K=(D=G.parameters)==null?void 0:D.docs)==null?void 0:K.source}}};var L,M,O;h.parameters={...h.parameters,docs:{...(L=h.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => <InputGroup>
      <InputGroupTextarea placeholder="Pergunte qualquer coisa..." aria-label="Mensagem" />
      <InputGroupAddon align="block-end">
        <InputGroupText>0/280</InputGroupText>
        <InputGroupButton variant="default" size="icon-xs" aria-label="Enviar" style={{
        marginLeft: "auto"
      }}>
          <ArrowUpIcon />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
}`,...(O=(M=h.parameters)==null?void 0:M.docs)==null?void 0:O.source}}};var z,W,$;g.parameters={...g.parameters,docs:{...(z=g.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: () => <InputGroup>
      <InputGroupAddon>
        <MailIcon />
      </InputGroupAddon>
      <InputGroupInput type="email" defaultValue="maria@" aria-invalid aria-label="E-mail" />
    </InputGroup>
}`,...($=(W=g.parameters)==null?void 0:W.docs)==null?void 0:$.source}}};var F,U,H;b.parameters={...b.parameters,docs:{...(F=b.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => <InputGroup data-disabled="true">
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput placeholder="Buscar..." aria-label="Buscar" disabled />
    </InputGroup>
}`,...(H=(U=b.parameters)==null?void 0:U.docs)==null?void 0:H.source}}};const Bn=["Default","WithText","WithButton","WithKbd","BlockStart","Textarea","Invalid","Disabled"];export{G as BlockStart,c as Default,b as Disabled,g as Invalid,h as Textarea,I as WithButton,x as WithKbd,m as WithText,Bn as __namedExportsOrder,yn as default};
