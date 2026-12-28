var X=Object.defineProperty;var o=(e,t)=>X(e,"name",{value:t,configurable:!0});import{j as n}from"./jsx-runtime-CI4hjjks.js";import{B as Y}from"./index-DuU9YlST.js";import{c as l}from"./clsx-DBe7CcG5.js";import{S as v}from"./search-FrTk6WGH.js";import{C as Z}from"./copy-DwGaZh36.js";import{M as J}from"./mail-wPEcwW-q.js";import{K as nn}from"./index-B-N547S3.js";import{I as en}from"./info-FmO7D4rV.js";import{c as on}from"./createLucideIcon-BG9rLDXY.js";import"./index-BTKtewIM.js";import"./index-Is_GtufT.js";/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rn=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],tn=on("arrow-up",rn),an="_inputGroup_e26pc_2",pn="_control_e26pc_76",un="_input_e26pc_2",sn="_textarea_e26pc_105",ln="_addon_e26pc_114",dn="_button_e26pc_188",cn="_text_e26pc_105",u={inputGroup:an,control:pn,input:un,textarea:sn,addon:ln,button:dn,text:cn};function a({className:e,...t}){return n.jsx("div",{"data-slot":"input-group",role:"group",className:l(u.inputGroup,e),...t})}o(a,"InputGroup");function r({className:e,align:t="inline-start",onClick:i,...j}){return n.jsx("div",{role:"group","data-slot":"input-group-addon","data-align":t,className:l(u.addon,e),onClick:o(d=>{var A,y;i==null||i(d),!d.target.closest("button")&&((y=(A=d.currentTarget.parentElement)==null?void 0:A.querySelector("[data-slot='input-group-control']"))==null||y.focus())},"onClick"),...j})}o(r,"InputGroupAddon");function f({className:e,type:t="button",variant:i="ghost",size:j="xs",...d}){return n.jsx(Y,{type:t,variant:i,size:j,className:l(u.button,e),...d})}o(f,"InputGroupButton");function s({className:e,...t}){return n.jsx("span",{className:l(u.text,e),...t})}o(s,"InputGroupText");function p({className:e,...t}){return n.jsx("input",{"data-slot":"input-group-control",className:l(u.control,u.input,e),...t})}o(p,"InputGroupInput");function Q({className:e,...t}){return n.jsx("textarea",{"data-slot":"input-group-control",className:l(u.control,u.textarea,e),...t})}o(Q,"InputGroupTextarea");a.__docgenInfo={description:`Campo com complementos: ícones, textos, botões ou atalhos dentro da mesma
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
</InputGroup>`,methods:[],displayName:"InputGroupTextarea"};const _n={title:"Components/inputs/InputGroup",component:r,tags:["autodocs"],argTypes:{align:{options:["inline-start","inline-end","block-start","block-end"],control:{type:"radio"},description:"Posição do complemento: nas laterais (inline) ou acima/abaixo do campo (block)"}},decorators:[e=>n.jsx("div",{style:{width:"100%",maxWidth:380},children:n.jsx(e,{})})]},c={args:{align:"inline-start"},render:o(e=>n.jsxs(a,{children:[n.jsx(p,{placeholder:"Buscar...","aria-label":"Buscar"}),n.jsx(r,{...e,children:n.jsx(v,{})})]}),"render")},m={render:o(()=>n.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[n.jsxs(a,{children:[n.jsx(r,{children:n.jsx(s,{children:"R$"})}),n.jsx(p,{placeholder:"0,00","aria-label":"Valor"}),n.jsx(r,{align:"inline-end",children:n.jsx(s,{children:"BRL"})})]}),n.jsxs(a,{children:[n.jsx(r,{children:n.jsx(s,{children:"https://"})}),n.jsx(p,{placeholder:"meusite","aria-label":"Site"}),n.jsx(r,{align:"inline-end",children:n.jsx(s,{children:".com.br"})})]})]}),"render")},I={render:o(()=>n.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[n.jsxs(a,{children:[n.jsx(p,{readOnly:!0,defaultValue:"https://exemplo.com/convite/8f2a","aria-label":"Link de convite"}),n.jsx(r,{align:"inline-end",children:n.jsx(f,{size:"icon-xs","aria-label":"Copiar link",children:n.jsx(Z,{})})})]}),n.jsxs(a,{children:[n.jsx(r,{children:n.jsx(J,{})}),n.jsx(p,{type:"email",placeholder:"voce@empresa.com","aria-label":"E-mail"}),n.jsx(r,{align:"inline-end",children:n.jsx(f,{variant:"secondary",children:"Assinar"})})]})]}),"render")},x={render:o(()=>n.jsxs(a,{children:[n.jsx(r,{children:n.jsx(v,{})}),n.jsx(p,{placeholder:"Buscar comandos","aria-label":"Buscar"}),n.jsx(r,{align:"inline-end",children:n.jsx(nn,{children:"⌘K"})})]}),"render")},G={render:o(()=>n.jsxs(a,{children:[n.jsx(p,{id:"ig-nome",placeholder:"Maria Silva"}),n.jsxs(r,{align:"block-start",children:[n.jsx("label",{htmlFor:"ig-nome",children:"Nome completo"}),n.jsx(en,{style:{marginLeft:"auto"}})]})]}),"render")},h={render:o(()=>n.jsxs(a,{children:[n.jsx(Q,{placeholder:"Pergunte qualquer coisa...","aria-label":"Mensagem"}),n.jsxs(r,{align:"block-end",children:[n.jsx(s,{children:"0/280"}),n.jsx(f,{variant:"default",size:"icon-xs","aria-label":"Enviar",style:{marginLeft:"auto"},children:n.jsx(tn,{})})]})]}),"render")},g={render:o(()=>n.jsxs(a,{children:[n.jsx(r,{children:n.jsx(J,{})}),n.jsx(p,{type:"email",defaultValue:"maria@","aria-invalid":!0,"aria-label":"E-mail"})]}),"render")},b={render:o(()=>n.jsxs(a,{"data-disabled":"true",children:[n.jsx(r,{children:n.jsx(v,{})}),n.jsx(p,{placeholder:"Buscar...","aria-label":"Buscar",disabled:!0})]}),"render")};var _,B,T;c.parameters={...c.parameters,docs:{...(_=c.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    align: "inline-start"
  },
  render: args => <InputGroup>
      <InputGroupInput placeholder="Buscar..." aria-label="Buscar" />
      <InputGroupAddon {...args}>
        <SearchIcon />
      </InputGroupAddon>
    </InputGroup>
}`,...(T=(B=c.parameters)==null?void 0:B.docs)==null?void 0:T.source}}};var k,S,P;m.parameters={...m.parameters,docs:{...(k=m.parameters)==null?void 0:k.docs,source:{originalSource:`{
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
}`,...(P=(S=m.parameters)==null?void 0:S.docs)==null?void 0:P.source}}};var E,R,N;I.parameters={...I.parameters,docs:{...(E=I.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(N=(R=I.parameters)==null?void 0:R.docs)==null?void 0:N.source}}};var q,V,L;x.parameters={...x.parameters,docs:{...(q=x.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: () => <InputGroup>
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput placeholder="Buscar comandos" aria-label="Buscar" />
      <InputGroupAddon align="inline-end">
        <Kbd>⌘K</Kbd>
      </InputGroupAddon>
    </InputGroup>
}`,...(L=(V=x.parameters)==null?void 0:V.docs)==null?void 0:L.source}}};var M,C,D;G.parameters={...G.parameters,docs:{...(M=G.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => <InputGroup>
      <InputGroupInput id="ig-nome" placeholder="Maria Silva" />
      <InputGroupAddon align="block-start">
        <label htmlFor="ig-nome">Nome completo</label>
        <InfoIcon style={{
        marginLeft: "auto"
      }} />
      </InputGroupAddon>
    </InputGroup>
}`,...(D=(C=G.parameters)==null?void 0:C.docs)==null?void 0:D.source}}};var K,O,z;h.parameters={...h.parameters,docs:{...(K=h.parameters)==null?void 0:K.docs,source:{originalSource:`{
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
}`,...(z=(O=h.parameters)==null?void 0:O.docs)==null?void 0:z.source}}};var W,w,$;g.parameters={...g.parameters,docs:{...(W=g.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => <InputGroup>
      <InputGroupAddon>
        <MailIcon />
      </InputGroupAddon>
      <InputGroupInput type="email" defaultValue="maria@" aria-invalid aria-label="E-mail" />
    </InputGroup>
}`,...($=(w=g.parameters)==null?void 0:w.docs)==null?void 0:$.source}}};var F,U,H;b.parameters={...b.parameters,docs:{...(F=b.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => <InputGroup data-disabled="true">
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput placeholder="Buscar..." aria-label="Buscar" disabled />
    </InputGroup>
}`,...(H=(U=b.parameters)==null?void 0:U.docs)==null?void 0:H.source}}};const Bn=["Default","WithText","WithButton","WithKbd","BlockStart","Textarea","Invalid","Disabled"];export{G as BlockStart,c as Default,b as Disabled,g as Invalid,h as Textarea,I as WithButton,x as WithKbd,m as WithText,Bn as __namedExportsOrder,_n as default};
