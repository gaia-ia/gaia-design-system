var Ro=Object.defineProperty;var n=(t,r)=>Ro(t,"name",{value:r,configurable:!0});import{j as o}from"./jsx-runtime-CI4hjjks.js";import{c as y}from"./clsx-DBe7CcG5.js";import{R as go}from"./index-DMDeDdh8.js";import{u as w,S as ho}from"./index-Is_GtufT.js";import{r as d}from"./index-BTKtewIM.js";import{c as E}from"./index-DkaQ5Psy.js";import{c as no}from"./index-Dmcs-aFu.js";import{P as N}from"./index-CyvmFZYu.js";import{c as io,R as bo,I as jo}from"./index-DsvgNfhl.js";import{u as yo}from"./index-DwpnCU7Y.js";import{u as _o}from"./index-8tXnoqaU.js";import{u as Io}from"./index-B6ywGUSK.js";import{u as Co}from"./index-Bfhmg5QY.js";import{P as So}from"./index-CRqn7NKM.js";import{B as p}from"./index-DuU9YlST.js";import{A as Ao,a as Po}from"./arrow-right-DR8OFfV-.js";import{P as No}from"./plus-BMaMLS0j.js";import{M as zo}from"./minus-BlmdWnVe.js";import{C as Eo}from"./copy-DwGaZh36.js";import{T as wo,a as Do,b as To}from"./text-align-start-B6CD9wM8.js";import"./index-CX8MsQtg.js";import"./index-CgpUccZ1.js";import"./index-CRXplATn.js";import"./index-LmH21IaA.js";import"./index-eiDu6-Zx.js";import"./createLucideIcon-BG9rLDXY.js";var D="Radio",[ko,so]=no(D),[Oo,qo]=ko(D),uo=d.forwardRef((t,r)=>{const{__scopeRadio:e,name:u,checked:a=!1,required:i,disabled:l,value:f="on",onCheck:c,form:x,...G}=t,[v,R]=d.useState(null),s=w(r,h=>R(h)),m=d.useRef(!1),g=v?x||!!v.closest("form"):!0;return o.jsxs(Oo,{scope:e,checked:a,disabled:l,children:[o.jsx(N.button,{type:"button",role:"radio","aria-checked":a,"data-state":mo(a),"data-disabled":l?"":void 0,disabled:l,value:f,...G,ref:s,onClick:E(t.onClick,h=>{a||c==null||c(),g&&(m.current=h.isPropagationStopped(),m.current||h.stopPropagation())})}),g&&o.jsx(co,{control:v,bubbles:!m.current,name:u,value:f,checked:a,required:i,disabled:l,form:x,style:{transform:"translateX(-100%)"}})]})});uo.displayName=D;var po="RadioIndicator",lo=d.forwardRef((t,r)=>{const{__scopeRadio:e,forceMount:u,...a}=t,i=qo(po,e);return o.jsx(So,{present:u||i.checked,children:o.jsx(N.span,{"data-state":mo(i.checked),"data-disabled":i.disabled?"":void 0,...a,ref:r})})});lo.displayName=po;var Lo="RadioBubbleInput",co=d.forwardRef(({__scopeRadio:t,control:r,checked:e,bubbles:u=!0,...a},i)=>{const l=d.useRef(null),f=w(l,i),c=Co(e),x=Io(r);return d.useEffect(()=>{const G=l.current;if(!G)return;const v=window.HTMLInputElement.prototype,s=Object.getOwnPropertyDescriptor(v,"checked").set;if(c!==e&&s){const m=new Event("click",{bubbles:u});s.call(G,e),G.dispatchEvent(m)}},[c,e,u]),o.jsx(N.input,{type:"radio","aria-hidden":!0,defaultChecked:e,...a,tabIndex:-1,ref:f,style:{...a.style,...x,position:"absolute",pointerEvents:"none",opacity:0,margin:0}})});co.displayName=Lo;function mo(t){return t?"checked":"unchecked"}n(mo,"getState");var Vo=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"],z="RadioGroup",[Mo,Ct]=no(z,[io,so]),vo=io(),Bo=so(),[Uo,Fo]=Mo(z),fo=d.forwardRef((t,r)=>{const{__scopeRadioGroup:e,name:u,defaultValue:a,value:i,required:l=!1,disabled:f=!1,orientation:c,dir:x,loop:G=!0,onValueChange:v,...R}=t,s=vo(e),m=_o(x),[g,h]=yo({prop:i,defaultProp:a??null,onChange:v,caller:z});return o.jsx(Uo,{scope:e,name:u,required:l,disabled:f,value:g,onValueChange:h,children:o.jsx(bo,{asChild:!0,...s,orientation:c,dir:m,loop:G,children:o.jsx(N.div,{role:"radiogroup","aria-required":l,"aria-orientation":c,"data-disabled":f?"":void 0,dir:m,...R,ref:r})})})});fo.displayName=z;var xo="RadioGroupItem",Go=d.forwardRef((t,r)=>{const{__scopeRadioGroup:e,disabled:u,...a}=t,i=Fo(xo,e),l=i.disabled||u,f=vo(e),c=Bo(e),x=d.useRef(null),G=w(r,x),v=i.value===a.value,R=d.useRef(!1);return d.useEffect(()=>{const s=n(g=>{Vo.includes(g.key)&&(R.current=!0)},"handleKeyDown"),m=n(()=>R.current=!1,"handleKeyUp");return document.addEventListener("keydown",s),document.addEventListener("keyup",m),()=>{document.removeEventListener("keydown",s),document.removeEventListener("keyup",m)}},[]),o.jsx(jo,{asChild:!0,...f,focusable:!l,active:v,children:o.jsx(uo,{disabled:l,required:i.required,checked:v,...c,...a,name:i.name,ref:G,onCheck:n(()=>i.onValueChange(a.value),"onCheck"),onKeyDown:E(s=>{s.key==="Enter"&&s.preventDefault()}),onFocus:E(a.onFocus,()=>{var s;R.current&&((s=x.current)==null||s.click())})})})});Go.displayName=xo;var Xo="RadioGroupIndicator",Jo=d.forwardRef((t,r)=>{const{__scopeRadioGroup:e,...u}=t,a=Bo(e);return o.jsx(lo,{...a,...u,ref:r})});Jo.displayName=Xo;var Ko=fo,Wo=Go;const Ho="_group_on46q_3",Zo="_text_on46q_59",Yo="_separator_on46q_82",$o="_root_on46q_104",Qo="_item_on46q_109",_={group:Ho,text:Zo,separator:Yo,root:$o,item:Qo},B=n(({className:t,orientation:r="horizontal",...e})=>o.jsx("div",{role:"group","data-slot":"button-group","data-orientation":r,className:y(_.group,t),...e}),"ButtonGroup");B.displayName="ButtonGroup";const T=n(({className:t,asChild:r=!1,...e})=>{const u=r?ho:"div";return o.jsx(u,{"data-slot":"button-group-text",className:y(_.text,t),...e})},"ButtonGroupText");T.displayName="ButtonGroupText";const k=n(({className:t,orientation:r="vertical",...e})=>o.jsx(go,{"data-slot":"button-group-separator",orientation:r,className:y(_.separator,t),...e}),"ButtonGroupSeparator");k.displayName="ButtonGroupSeparator";const O=n(({className:t,...r})=>o.jsx(Ko,{"data-slot":"button-group-root",className:y(_.root,t),...r}),"ButtonGroupRoot");O.displayName="ButtonGroupRoot";const j=n(({className:t,...r})=>o.jsx(Wo,{"data-slot":"button-group-item",className:y(_.item,t),...r}),"ButtonGroupItem");j.displayName="ButtonGroupItem";B.__docgenInfo={description:`Agrupa botões, campos e selects lado a lado, juntando as bordas, como o
\`ButtonGroup\` do shadcn/ui.

@component
@param {ButtonGroupProps} props - Props de uma \`div\`.
@param {"horizontal" | "vertical"} [props.orientation="horizontal"] - Direção do grupo.
@returns {JSX.Element} Um \`div\` com \`role="group"\`.

@example
<ButtonGroup aria-label="Formatação">
  <Button variant="outline">Negrito</Button>
  <Button variant="outline">Itálico</Button>
</ButtonGroup>`,methods:[],displayName:"ButtonGroup",props:{orientation:{defaultValue:{value:'"horizontal"',computed:!1},required:!1}}};T.__docgenInfo={description:`Texto ou rótulo dentro de um \`ButtonGroup\` (ex.: prefixo de um campo).

@component
@param {ButtonGroupTextProps} props - Props de uma \`div\`.
@param {boolean} [props.asChild=false] - Renderiza o filho como raiz via Radix \`Slot\`.
@returns {JSX.Element} O bloco de texto.

@example
<ButtonGroup>
  <ButtonGroupText>https://</ButtonGroupText>
  <Input placeholder="site.com" />
</ButtonGroup>`,methods:[],displayName:"ButtonGroupText",props:{asChild:{defaultValue:{value:"false",computed:!1},required:!1}}};k.__docgenInfo={description:`Linha divisória entre itens de um \`ButtonGroup\`.

@component
@param {ButtonGroupSeparatorProps} props - Props do \`Separator\` do Radix.
@param {"horizontal" | "vertical"} [props.orientation="vertical"] - Direção da linha.
@returns {JSX.Element} O separador.

@example
<ButtonGroup>
  <Button variant="secondary">Copiar</Button>
  <ButtonGroupSeparator />
  <Button variant="secondary">Colar</Button>
</ButtonGroup>`,methods:[],displayName:"ButtonGroupSeparator",props:{orientation:{defaultValue:{value:'"vertical"',computed:!1},required:!1}}};O.__docgenInfo={description:'Grupo de opções exclusivas com cara de botão (radio group do Radix).\n\n@deprecated Use `ButtonGroup` com `Button`, ou um `ToggleGroup`.\n\n@component\n@param {ButtonGroupRootProps} props - Props do `RadioGroup.Root` do Radix (`value`, `onValueChange`…).\n@returns {JSX.Element} O radio group.\n\n@example\n<ButtonGroupRoot value={selected} onValueChange={setSelected}>\n  <ButtonGroupItem value="1">Um</ButtonGroupItem>\n  <ButtonGroupItem value="2">Dois</ButtonGroupItem>\n</ButtonGroupRoot>',methods:[],displayName:"ButtonGroupRoot"};j.__docgenInfo={description:'Opção de um `ButtonGroupRoot`.\n\n@deprecated Use `ButtonGroup` com `Button`, ou um `ToggleGroup`.\n\n@component\n@param {ButtonGroupItemProps} props - Props do `RadioGroup.Item` do Radix (`value`, `disabled`…).\n@returns {JSX.Element} A opção.\n\n@example\n<ButtonGroupItem value="maca">Maçã</ButtonGroupItem>',methods:[],displayName:"ButtonGroupItem"};const St={title:"Components/buttons/ButtonGroup",component:B,tags:["autodocs"],argTypes:{orientation:{options:["horizontal","vertical"],control:{type:"radio"},description:"Direção do grupo"}},args:{orientation:"horizontal"}},I={render:n(t=>o.jsxs(B,{"aria-label":"Navegação",...t,children:[o.jsx(p,{variant:"outline",size:"icon","aria-label":"Voltar",children:o.jsx(Ao,{})}),o.jsx(p,{variant:"outline",children:"Arquivar"}),o.jsx(p,{variant:"outline",children:"Denunciar"}),o.jsx(p,{variant:"outline",size:"icon","aria-label":"Avançar",children:o.jsx(Po,{})})]}),"render")},C={args:{orientation:"vertical"},render:n(t=>o.jsxs(B,{"aria-label":"Zoom",...t,children:[o.jsx(p,{variant:"outline",size:"icon","aria-label":"Aumentar",children:o.jsx(No,{})}),o.jsx(p,{variant:"outline",size:"icon","aria-label":"Diminuir",children:o.jsx(zo,{})})]}),"render")},S={render:n(t=>o.jsxs(B,{"aria-label":"Área de transferência",...t,children:[o.jsx(p,{variant:"secondary",children:"Copiar"}),o.jsx(k,{}),o.jsx(p,{variant:"secondary",children:"Colar"})]}),"render")},A={render:n(t=>o.jsxs(B,{"aria-label":"Link",...t,children:[o.jsx(T,{children:"https://exemplo.com/convite"}),o.jsx(p,{variant:"outline",size:"icon","aria-label":"Copiar link",children:o.jsx(Eo,{})})]}),"render")},P={render:n(t=>o.jsxs(B,{"aria-label":"Editor",...t,children:[o.jsxs(B,{"aria-label":"Alinhamento",children:[o.jsx(p,{variant:"outline",size:"icon","aria-label":"À esquerda",children:o.jsx(wo,{})}),o.jsx(p,{variant:"outline",size:"icon","aria-label":"Centralizar",children:o.jsx(Do,{})}),o.jsx(p,{variant:"outline",size:"icon","aria-label":"À direita",children:o.jsx(To,{})})]}),o.jsxs(B,{"aria-label":"Ações",children:[o.jsx(p,{variant:"outline",children:"Desfazer"}),o.jsx(p,{variant:"outline",children:"Refazer"})]})]}),"render")},b={name:"Legado: ButtonGroupRoot",render:n(()=>o.jsxs(O,{defaultValue:"option1","aria-label":"Opções",children:[o.jsx(j,{value:"option1",children:"Opção 1"}),o.jsx(j,{value:"option2",children:"Opção 2"}),o.jsx(j,{value:"option3",children:"Opção 3"})]}),"render")};var q,L,V;I.parameters={...I.parameters,docs:{...(q=I.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: args => <ButtonGroup aria-label="Navegação" {...args}>
      <Button variant="outline" size="icon" aria-label="Voltar">
        <ArrowLeft />
      </Button>
      <Button variant="outline">Arquivar</Button>
      <Button variant="outline">Denunciar</Button>
      <Button variant="outline" size="icon" aria-label="Avançar">
        <ArrowRight />
      </Button>
    </ButtonGroup>
}`,...(V=(L=I.parameters)==null?void 0:L.docs)==null?void 0:V.source}}};var M,U,F;C.parameters={...C.parameters,docs:{...(M=C.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    orientation: "vertical"
  },
  render: args => <ButtonGroup aria-label="Zoom" {...args}>
      <Button variant="outline" size="icon" aria-label="Aumentar">
        <Plus />
      </Button>
      <Button variant="outline" size="icon" aria-label="Diminuir">
        <Minus />
      </Button>
    </ButtonGroup>
}`,...(F=(U=C.parameters)==null?void 0:U.docs)==null?void 0:F.source}}};var X,J,K;S.parameters={...S.parameters,docs:{...(X=S.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: args => <ButtonGroup aria-label="Área de transferência" {...args}>
      <Button variant="secondary">Copiar</Button>
      <ButtonGroupSeparator />
      <Button variant="secondary">Colar</Button>
    </ButtonGroup>
}`,...(K=(J=S.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};var W,H,Z;A.parameters={...A.parameters,docs:{...(W=A.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: args => <ButtonGroup aria-label="Link" {...args}>
      <ButtonGroupText>https://exemplo.com/convite</ButtonGroupText>
      <Button variant="outline" size="icon" aria-label="Copiar link">
        <Copy />
      </Button>
    </ButtonGroup>
}`,...(Z=(H=A.parameters)==null?void 0:H.docs)==null?void 0:Z.source}}};var Y,$,Q;P.parameters={...P.parameters,docs:{...(Y=P.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  render: args => <ButtonGroup aria-label="Editor" {...args}>
      <ButtonGroup aria-label="Alinhamento">
        <Button variant="outline" size="icon" aria-label="À esquerda">
          <AlignLeft />
        </Button>
        <Button variant="outline" size="icon" aria-label="Centralizar">
          <AlignCenter />
        </Button>
        <Button variant="outline" size="icon" aria-label="À direita">
          <AlignRight />
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Ações">
        <Button variant="outline">Desfazer</Button>
        <Button variant="outline">Refazer</Button>
      </ButtonGroup>
    </ButtonGroup>
}`,...(Q=($=P.parameters)==null?void 0:$.docs)==null?void 0:Q.source}}};var oo,to,eo,ro,ao;b.parameters={...b.parameters,docs:{...(oo=b.parameters)==null?void 0:oo.docs,source:{originalSource:`{
  name: "Legado: ButtonGroupRoot",
  render: () => <ButtonGroupRoot defaultValue="option1" aria-label="Opções">
      <ButtonGroupItem value="option1">Opção 1</ButtonGroupItem>
      <ButtonGroupItem value="option2">Opção 2</ButtonGroupItem>
      <ButtonGroupItem value="option3">Opção 3</ButtonGroupItem>
    </ButtonGroupRoot>
}`,...(eo=(to=b.parameters)==null?void 0:to.docs)==null?void 0:eo.source},description:{story:"API antiga (radio group com cara de botão). Prefira `ButtonGroup` + `Button`.",...(ao=(ro=b.parameters)==null?void 0:ro.docs)==null?void 0:ao.description}}};const At=["Default","Vertical","WithSeparator","WithText","Nested","LegacyRadioGroup"];export{I as Default,b as LegacyRadioGroup,P as Nested,C as Vertical,S as WithSeparator,A as WithText,At as __namedExportsOrder,St as default};
