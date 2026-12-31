var No=Object.defineProperty;var n=(e,r)=>No(e,"name",{value:r,configurable:!0});import{j as o}from"./jsx-runtime-CI4hjjks.js";import{B as f}from"./index-0JKWWUE9.js";import{c as N}from"./clsx-DBe7CcG5.js";import{S as Do}from"./index-Bavf9wUj.js";import{u as q,S as Oo}from"./index-BKa2ZyKm.js";import{r as u}from"./index-BTKtewIM.js";import{d as wo,u as Fo,b as Vo,c as L,a as Uo}from"./dom-D5clMmLg.js";import{u as ho}from"./use-fieldset-disabled-jateXM4L.js";import{c as xo}from"./index-CVxSsH6X.js";import{P as M}from"./index-DnXgWLmA.js";import{c as Co,a as qo,R as Lo}from"./index-rGLrgXZg.js";import{u as _o}from"./index-zmhDRtRR.js";import{u as Mo}from"./index-7rdC2_fx.js";import{u as Xo}from"./index-BbBQQHoS.js";import{u as Jo}from"./use-sync-after-form-reset-CVV6CA9P.js";import{u as Wo}from"./index-Dnsu9ash.js";import{u as Ho}from"./index-cIs0y0zf.js";import{A as Ko,a as Zo}from"./arrow-right-DR8OFfV-.js";import{P as Qo}from"./plus-BMaMLS0j.js";import{M as Yo}from"./minus-BlmdWnVe.js";import{C as $o}from"./copy-DwGaZh36.js";import{T as oe,a as ee,b as te}from"./text-align-start-B6CD9wM8.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-Dpt15Cmv.js";import"./index-CX8MsQtg.js";import"./array-C4T5nVsL.js";import"./index-Bnli3EYL.js";import"./index-DyE7fsaP.js";var re=Object.defineProperty,b=n((e,r)=>re(e,"name",{value:r,configurable:!0}),"__name"),jo="Radio",[ne,Io]=xo(jo),[ae,X]=ne(jo);function So(e){const{__scopeRadio:r,checked:a=!1,resetChecked:i,children:p,disabled:s,form:t,name:c,onCheck:d,required:x,value:G="on",internal_do_not_use_render:R}=e,[v]=u.useState(a),[l,C]=u.useState(null),m=ho(l),I=s||m,[S,_]=u.useState(null),[P,j]=u.useState(null),B=Wo(),E=l?!!t||!!l.closest("form"):!B,g={checked:a,resetChecked:i??v,disabled:I,required:x,name:c,form:t,value:G,control:l,setControl:C,userClick:P,onUserClick:j,isFormControl:E,bubbleInput:S,setBubbleInput:_,onCheck:b(()=>d==null?void 0:d(),"onCheck")};return o.jsx(ae,{scope:r,...g,children:Po(R)?R(g):p})}n(So,"RadioProvider");b(So,"RadioProvider");var ie="RadioTrigger",se=u.forwardRef(b(n(function({__scopeRadio:r,onClick:a,...i},p){const{checked:s,disabled:t,value:c,setControl:d,onCheck:x,onUserClick:G,isFormControl:R,bubbleInput:v}=X(ie,r),l=q(p,d);return o.jsx(M.button,{type:"button",role:"radio","aria-checked":s,"data-state":ko(s),"data-disabled":t?"":void 0,disabled:t,value:c,...i,ref:l,onClick:L(a,C=>{const m=C.isPropagationStopped();s||(G({hasConsumerStoppedPropagation:m}),x()),v&&R&&(m||C.stopPropagation())})})},"RadioTrigger2"),"RadioTrigger")),ue="RadioBubbleInput",le=u.forwardRef(b(n(function({__scopeRadio:r,onClick:a,...i},p){const{control:s,checked:t,resetChecked:c,required:d,disabled:x,name:G,value:R,form:v,bubbleInput:l,setBubbleInput:C,userClick:m}=X(ue,r),I=q(p,C),S=Ho(s),_=u.useRef(!1),P=u.useRef(t),j=u.useRef(m),B=u.useRef(null);u.useEffect(()=>{const g=l;if(!g)return;const A=Uo(g).HTMLInputElement.prototype,k=Object.getOwnPropertyDescriptor(A,"checked").set;if(!k)return;const y=P.current!==t;P.current=t;const zo=m!==null&&m!==j.current;if(j.current=m,zo)B.current=y?null:m,y&&k.call(g,t),g.dispatchEvent(new Event("click",{bubbles:!m.hasConsumerStoppedPropagation}));else if(y){const Y=B.current;B.current=null;const To=t&&Y!==null;_.current=!0,k.call(g,t),g.dispatchEvent(new Event("click",{bubbles:!(To&&Y.hasConsumerStoppedPropagation)})),_.current=!1}},[l,t,m]);const E=_o(()=>{l&&(l.checked=t)});return Jo(l,v,E),o.jsx(M.input,{type:"radio","aria-hidden":!0,defaultChecked:l?c:t,required:d,disabled:x,name:G,value:R,form:v,...i,tabIndex:-1,ref:I,onClick:L(a,g=>{_.current&&g.stopPropagation()}),style:{...i.style,...S,position:"absolute",pointerEvents:"none",opacity:0,margin:0,transform:"translateX(-100%)"}})},"RadioBubbleInput2"),"RadioBubbleInput"));function Po(e){return typeof e=="function"}n(Po,"isFunction");b(Po,"isFunction");function ko(e){return e?"checked":"unchecked"}n(ko,"getState");b(ko,"getState");var J="RadioGroup",[pe,Qe]=xo(J,[Co,Io]),yo=Co(),W=Io(),[ce,Eo]=pe(J),de=u.forwardRef(b(n(function(r,a){const{__scopeRadioGroup:i,name:p,form:s,defaultValue:t,value:c,required:d=!1,disabled:x=!1,orientation:G,dir:R,loop:v=!0,onValueChange:l,...C}=r,m=yo(i),I=Xo(R),[S,_]=Mo({prop:c,defaultProp:t??null,onChange:l,caller:J}),[P]=u.useState(S),j=c===void 0?t??null:P,[B,E]=u.useState(null),g=ho(B),A=x||g,Q=q(a,E),k=_o(()=>_(j));return u.useEffect(()=>{const y=s&&B?wo(B).getElementById(s):B==null?void 0:B.closest("form");if(Fo(y))return Vo(y,k)},[B,s,k]),o.jsx(ce,{scope:i,name:p,form:s,required:d,disabled:A,value:S,resetValue:j,onValueChange:_,orientation:G,children:o.jsx(qo,{asChild:!0,...m,dir:I,loop:v,children:o.jsx(M.div,{role:"radiogroup","aria-required":d,"aria-orientation":G,"data-orientation":G,"aria-disabled":A||void 0,"data-disabled":A?"":void 0,dir:I,...C,ref:Q})})})},"RadioGroup2"),"RadioGroup")),me="RadioGroupItemProvider",$="RadioGroupItemTrigger";function Ao(e){const{__scopeRadioGroup:r,value:a,disabled:i,children:p,internal_do_not_use_render:s}=e,t=Eo(me,r),c=W(r),d=t.disabled||i;return o.jsx(So,{...c,checked:t.value===a,resetChecked:t.resetValue===a,disabled:d,required:t.required,name:t.name,form:t.form,value:a,onCheck:n(()=>t.onValueChange(a),"onCheck"),internal_do_not_use_render:s,children:p})}n(Ao,"RadioGroupItemProvider");b(Ao,"RadioGroupItemProvider");var fe=u.forwardRef(b(n(function(r,a){const{__scopeRadioGroup:i,...p}=r,s=yo(i),t=W(i),{orientation:c}=Eo($,i),{checked:d,disabled:x}=X($,t.__scopeRadio),G=u.useRef(null),R=q(a,G);return o.jsx(Lo,{asChild:!0,...s,focusable:!x,active:d,onRovingFocus:n(v=>{var l;switch(v){case"prev":case"next":{(l=G.current)==null||l.click();break}}},"onRovingFocus"),children:o.jsx(se,{...t,"data-orientation":c,...p,ref:R,onKeyDown:L(p.onKeyDown,v=>{v.key==="Enter"&&v.preventDefault()})})})},"RadioGroupItemTrigger2"),"RadioGroupItemTrigger")),ve=u.forwardRef(b(n(function(r,a){const{__scopeRadioGroup:i,value:p,disabled:s,...t}=r;return o.jsx(Ao,{__scopeRadioGroup:i,value:p,disabled:s,internal_do_not_use_render:n(({isFormControl:c})=>o.jsxs(o.Fragment,{children:[o.jsx(fe,{...t,ref:a,__scopeRadioGroup:i}),c&&o.jsx(Be,{__scopeRadioGroup:i})]}),"internal_do_not_use_render")})},"RadioGroupItem2"),"RadioGroupItem")),Be=u.forwardRef(b(n(function(r,a){const{__scopeRadioGroup:i,...p}=r,s=W(i);return o.jsx(le,{...s,...p,ref:a})},"RadioGroupItemBubbleInput2"),"RadioGroupItemBubbleInput"));const ge="_group_1se0j_3",Ge="_text_1se0j_59",be="_separator_1se0j_82",Re="_root_1se0j_104",he="_item_1se0j_109",D={group:ge,text:Ge,separator:be,root:Re,item:he},h=n(({className:e,orientation:r="horizontal",...a})=>o.jsx("div",{role:"group","data-slot":"button-group","data-orientation":r,className:N(D.group,e),...a}),"ButtonGroup");h.displayName="ButtonGroup";const H=n(({className:e,asChild:r=!1,...a})=>{const i=r?Oo:"div";return o.jsx(i,{"data-slot":"button-group-text",className:N(D.text,e),...a})},"ButtonGroupText");H.displayName="ButtonGroupText";const K=n(({className:e,orientation:r="vertical",...a})=>o.jsx(Do,{"data-slot":"button-group-separator",orientation:r,className:N(D.separator,e),...a}),"ButtonGroupSeparator");K.displayName="ButtonGroupSeparator";const Z=n(({className:e,...r})=>o.jsx(de,{"data-slot":"button-group-root",className:N(D.root,e),...r}),"ButtonGroupRoot");Z.displayName="ButtonGroupRoot";const T=n(({className:e,...r})=>o.jsx(ve,{"data-slot":"button-group-item",className:N(D.item,e),...r}),"ButtonGroupItem");T.displayName="ButtonGroupItem";h.__docgenInfo={description:`Agrupa botões, campos e selects lado a lado, juntando as bordas, como o
\`ButtonGroup\` do shadcn/ui.

@component
@param {ButtonGroupProps} props - Props de uma \`div\`.
@param {"horizontal" | "vertical"} [props.orientation="horizontal"] - Direção do grupo.
@returns {JSX.Element} Um \`div\` com \`role="group"\`.

@example
<ButtonGroup aria-label="Formatação">
  <Button variant="outline">Negrito</Button>
  <Button variant="outline">Itálico</Button>
</ButtonGroup>`,methods:[],displayName:"ButtonGroup",props:{orientation:{defaultValue:{value:'"horizontal"',computed:!1},required:!1}}};H.__docgenInfo={description:`Texto ou rótulo dentro de um \`ButtonGroup\` (ex.: prefixo de um campo).

@component
@param {ButtonGroupTextProps} props - Props de uma \`div\`.
@param {boolean} [props.asChild=false] - Renderiza o filho como raiz via Radix \`Slot\`.
@returns {JSX.Element} O bloco de texto.

@example
<ButtonGroup>
  <ButtonGroupText>https://</ButtonGroupText>
  <Input placeholder="site.com" />
</ButtonGroup>`,methods:[],displayName:"ButtonGroupText",props:{asChild:{defaultValue:{value:"false",computed:!1},required:!1}}};K.__docgenInfo={description:`Linha divisória entre itens de um \`ButtonGroup\`.

@component
@param {ButtonGroupSeparatorProps} props - Props do \`Separator\` do Radix.
@param {"horizontal" | "vertical"} [props.orientation="vertical"] - Direção da linha.
@returns {JSX.Element} O separador.

@example
<ButtonGroup>
  <Button variant="secondary">Copiar</Button>
  <ButtonGroupSeparator />
  <Button variant="secondary">Colar</Button>
</ButtonGroup>`,methods:[],displayName:"ButtonGroupSeparator",props:{orientation:{defaultValue:{value:'"vertical"',computed:!1},required:!1}}};Z.__docgenInfo={description:'Grupo de opções exclusivas com cara de botão (radio group do Radix).\n\n@deprecated Use `ButtonGroup` com `Button`, ou um `ToggleGroup`.\n\n@component\n@param {ButtonGroupRootProps} props - Props do `RadioGroup.Root` do Radix (`value`, `onValueChange`…).\n@returns {JSX.Element} O radio group.\n\n@example\n<ButtonGroupRoot value={selected} onValueChange={setSelected}>\n  <ButtonGroupItem value="1">Um</ButtonGroupItem>\n  <ButtonGroupItem value="2">Dois</ButtonGroupItem>\n</ButtonGroupRoot>',methods:[],displayName:"ButtonGroupRoot"};T.__docgenInfo={description:'Opção de um `ButtonGroupRoot`.\n\n@deprecated Use `ButtonGroup` com `Button`, ou um `ToggleGroup`.\n\n@component\n@param {ButtonGroupItemProps} props - Props do `RadioGroup.Item` do Radix (`value`, `disabled`…).\n@returns {JSX.Element} A opção.\n\n@example\n<ButtonGroupItem value="maca">Maçã</ButtonGroupItem>',methods:[],displayName:"ButtonGroupItem"};const Ye={title:"Components/buttons/ButtonGroup",component:h,tags:["autodocs"],argTypes:{orientation:{options:["horizontal","vertical"],control:{type:"radio"},description:"Direção do grupo"}},args:{orientation:"horizontal"}},O={render:n(e=>o.jsxs(h,{"aria-label":"Navegação",...e,children:[o.jsx(f,{variant:"outline",size:"icon","aria-label":"Voltar",children:o.jsx(Ko,{})}),o.jsx(f,{variant:"outline",children:"Arquivar"}),o.jsx(f,{variant:"outline",children:"Denunciar"}),o.jsx(f,{variant:"outline",size:"icon","aria-label":"Avançar",children:o.jsx(Zo,{})})]}),"render")},w={args:{orientation:"vertical"},render:n(e=>o.jsxs(h,{"aria-label":"Zoom",...e,children:[o.jsx(f,{variant:"outline",size:"icon","aria-label":"Aumentar",children:o.jsx(Qo,{})}),o.jsx(f,{variant:"outline",size:"icon","aria-label":"Diminuir",children:o.jsx(Yo,{})})]}),"render")},F={render:n(e=>o.jsxs(h,{"aria-label":"Área de transferência",...e,children:[o.jsx(f,{variant:"secondary",children:"Copiar"}),o.jsx(K,{}),o.jsx(f,{variant:"secondary",children:"Colar"})]}),"render")},V={render:n(e=>o.jsxs(h,{"aria-label":"Link",...e,children:[o.jsx(H,{children:"https://exemplo.com/convite"}),o.jsx(f,{variant:"outline",size:"icon","aria-label":"Copiar link",children:o.jsx($o,{})})]}),"render")},U={render:n(e=>o.jsxs(h,{"aria-label":"Editor",...e,children:[o.jsxs(h,{"aria-label":"Alinhamento",children:[o.jsx(f,{variant:"outline",size:"icon","aria-label":"À esquerda",children:o.jsx(oe,{})}),o.jsx(f,{variant:"outline",size:"icon","aria-label":"Centralizar",children:o.jsx(ee,{})}),o.jsx(f,{variant:"outline",size:"icon","aria-label":"À direita",children:o.jsx(te,{})})]}),o.jsxs(h,{"aria-label":"Ações",children:[o.jsx(f,{variant:"outline",children:"Desfazer"}),o.jsx(f,{variant:"outline",children:"Refazer"})]})]}),"render")},z={name:"Legado: ButtonGroupRoot",render:n(()=>o.jsxs(Z,{defaultValue:"option1","aria-label":"Opções",children:[o.jsx(T,{value:"option1",children:"Opção 1"}),o.jsx(T,{value:"option2",children:"Opção 2"}),o.jsx(T,{value:"option3",children:"Opção 3"})]}),"render")};var oo,eo,to;O.parameters={...O.parameters,docs:{...(oo=O.parameters)==null?void 0:oo.docs,source:{originalSource:`{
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
}`,...(to=(eo=O.parameters)==null?void 0:eo.docs)==null?void 0:to.source}}};var ro,no,ao;w.parameters={...w.parameters,docs:{...(ro=w.parameters)==null?void 0:ro.docs,source:{originalSource:`{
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
}`,...(ao=(no=w.parameters)==null?void 0:no.docs)==null?void 0:ao.source}}};var io,so,uo;F.parameters={...F.parameters,docs:{...(io=F.parameters)==null?void 0:io.docs,source:{originalSource:`{
  render: args => <ButtonGroup aria-label="Área de transferência" {...args}>
      <Button variant="secondary">Copiar</Button>
      <ButtonGroupSeparator />
      <Button variant="secondary">Colar</Button>
    </ButtonGroup>
}`,...(uo=(so=F.parameters)==null?void 0:so.docs)==null?void 0:uo.source}}};var lo,po,co;V.parameters={...V.parameters,docs:{...(lo=V.parameters)==null?void 0:lo.docs,source:{originalSource:`{
  render: args => <ButtonGroup aria-label="Link" {...args}>
      <ButtonGroupText>https://exemplo.com/convite</ButtonGroupText>
      <Button variant="outline" size="icon" aria-label="Copiar link">
        <Copy />
      </Button>
    </ButtonGroup>
}`,...(co=(po=V.parameters)==null?void 0:po.docs)==null?void 0:co.source}}};var mo,fo,vo;U.parameters={...U.parameters,docs:{...(mo=U.parameters)==null?void 0:mo.docs,source:{originalSource:`{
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
}`,...(vo=(fo=U.parameters)==null?void 0:fo.docs)==null?void 0:vo.source}}};var Bo,go,Go,bo,Ro;z.parameters={...z.parameters,docs:{...(Bo=z.parameters)==null?void 0:Bo.docs,source:{originalSource:`{
  name: "Legado: ButtonGroupRoot",
  render: () => <ButtonGroupRoot defaultValue="option1" aria-label="Opções">
      <ButtonGroupItem value="option1">Opção 1</ButtonGroupItem>
      <ButtonGroupItem value="option2">Opção 2</ButtonGroupItem>
      <ButtonGroupItem value="option3">Opção 3</ButtonGroupItem>
    </ButtonGroupRoot>
}`,...(Go=(go=z.parameters)==null?void 0:go.docs)==null?void 0:Go.source},description:{story:"API antiga (radio group com cara de botão). Prefira `ButtonGroup` + `Button`.",...(Ro=(bo=z.parameters)==null?void 0:bo.docs)==null?void 0:Ro.description}}};const $e=["Default","Vertical","WithSeparator","WithText","Nested","LegacyRadioGroup"];export{O as Default,z as LegacyRadioGroup,U as Nested,w as Vertical,F as WithSeparator,V as WithText,$e as __namedExportsOrder,Ye as default};
