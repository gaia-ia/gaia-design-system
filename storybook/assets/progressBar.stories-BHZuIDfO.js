var ar=Object.defineProperty;var a=(r,e)=>ar(r,"name",{value:e,configurable:!0});import{j as p}from"./jsx-runtime-CI4hjjks.js";import{c as sr}from"./clsx-DBe7CcG5.js";import{r as W}from"./index-BTKtewIM.js";import{c as or}from"./index-CVxSsH6X.js";import{P as k}from"./index-DnXgWLmA.js";import"./index-CX8MsQtg.js";import"./index-BKa2ZyKm.js";var tr=Object.defineProperty,n=a((r,e)=>tr(r,"name",{value:e,configurable:!0}),"__name"),J="Progress",h=100,[nr,Er]=or(J),[ir,pr]=nr(J),lr=W.forwardRef(n(a(function(e,t){const{__scopeProgress:i,value:o=null,max:s,getValueLabel:Z=K,...rr}=e;(s||s===0)&&!f(s)&&console.error(Q(`${s}`,"Progress"));const l=f(s)?s:h;o!==null&&!x(o,l)&&console.error(Y(`${o}`,"Progress"));const d=x(o,l)?o:null,er=u(d)?Z(d,l):void 0;return p.jsx(ir,{scope:i,value:d,max:l,children:p.jsx(k.div,{"aria-valuemax":l,"aria-valuemin":0,"aria-valuenow":u(d)?d:void 0,"aria-valuetext":er,role:"progressbar","data-state":y(d,l),"data-value":d??void 0,"data-max":l,...rr,ref:t})})},"Progress2"),"Progress")),dr="ProgressIndicator",cr=W.forwardRef(n(a(function(e,t){const{__scopeProgress:i,...o}=e,s=pr(dr,i);return p.jsx(k.div,{"data-state":y(s.value,s.max),"data-value":s.value??void 0,"data-max":s.max,...o,ref:t})},"ProgressIndicator2"),"ProgressIndicator"));function K(r,e){return`${Math.round(r/e*100)}%`}a(K,"defaultGetValueLabel");n(K,"defaultGetValueLabel");function y(r,e){return r==null?"indeterminate":r===e?"complete":"loading"}a(y,"getProgressState");n(y,"getProgressState");function u(r){return typeof r=="number"}a(u,"isNumber");n(u,"isNumber");function f(r){return u(r)&&!isNaN(r)&&r>0}a(f,"isValidMaxNumber");n(f,"isValidMaxNumber");function x(r,e){return u(r)&&!isNaN(r)&&r<=e&&r>=0}a(x,"isValidValueNumber");n(x,"isValidValueNumber");function Q(r,e){return`Invalid prop \`max\` of value \`${r}\` supplied to \`${e}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${h}\`.`}a(Q,"getInvalidMaxError");n(Q,"getInvalidMaxError");function Y(r,e){return`Invalid prop \`value\` of value \`${r}\` supplied to \`${e}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${h} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`}a(Y,"getInvalidValueError");n(Y,"getInvalidValueError");const mr="_progress_14weh_2",ur="_indicator_14weh_11",N={progress:mr,indicator:ur};function E({className:r,value:e,max:t=100,...i}){const o=e==null,s=t>0&&!o?e/t*100:0;return p.jsx(lr,{"data-slot":"progress",className:sr(N.progress,r),value:e,max:t,...i,children:p.jsx(cr,{"data-slot":"progress-indicator",className:N.indicator,style:o?void 0:{transform:`translateX(-${100-s}%)`}})})}a(E,"Progress");function S({size:r,currentStep:e=1,color:t,style:i,...o}){return p.jsx(E,{value:e===null?null:Math.min(Math.max(e,0),r),max:r,style:t?{...i,"--progress-color":t}:i,...o})}a(S,"ProgressBar");S.displayName="ProgressBar";E.__docgenInfo={description:`Barra de progresso no padrão shadcn (Radix Progress).

@component
@param {ProgressProps} props - Props do Radix \`Progress.Root\`.
@param {number | null} [props.value] - Valor atual, de 0 a \`max\`.
@param {number} [props.max=100] - Valor máximo.
@param {string} [props.aria-label] - Nome da barra para leitores de tela. Obrigatório, salvo com \`aria-labelledby\`.
@param {string} [props.className] - Classes extras do trilho.
@returns {React.ReactElement} O trilho com o indicador.

@example
<Progress aria-label="Envio do arquivo" value={60} />`,methods:[],displayName:"Progress",props:{max:{defaultValue:{value:"100",computed:!1},required:!1}}};S.__docgenInfo={description:`Barra de progresso por etapas (ex.: onboarding, fluxo em passos).
Usa o \`Progress\` com \`value={currentStep}\` e \`max={size}\`.

@component
@param {ProgressBarProps} props - Props do \`ProgressBar\`.
@param {number} props.size - Total de etapas.
@param {number} [props.currentStep=1] - Etapa atual.
@param {string} [props.color] - Cor do preenchimento. Padrão: \`var(--primary)\`; uma cor própria precisa de 3:1 sobre o trilho (WCAG 1.4.11).
@param {string} [props.aria-label] - Nome da barra para leitores de tela. Obrigatório, salvo com \`aria-labelledby\`.
@param {string} [props.className] - Classes extras do trilho.
@returns {React.ReactElement} A barra de progresso.

@example
<ProgressBar aria-label="Etapas do cadastro" size={5} currentStep={3} />`,methods:[],displayName:"ProgressBar",props:{size:{required:!0,tsType:{name:"number"},description:""},currentStep:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:"Passo atual. `null` mostra uma espera sem previsão.",defaultValue:{value:"1",computed:!1}},color:{required:!1,tsType:{name:"string"},description:"Cor do preenchimento. Padrão: `var(--primary)`."},className:{required:!1,tsType:{name:"string"},description:""}}};const Sr={title:"Components/general/ProgressBar",component:S,tags:["autodocs"],argTypes:{size:{control:{type:"number",min:1,max:10},description:"Número total de etapas da barra de progresso"},currentStep:{control:{type:"number",min:0,max:10},description:"Etapa atual da barra de progresso"},color:{control:{type:"color"},description:"Cor do preenchimento. Padrão: `var(--primary)` sobre o trilho `--primary-soft`. Uma cor própria precisa manter 3:1 sobre o trilho."}}},g={args:{"aria-label":"Etapas do cadastro",size:5,currentStep:2}},v={args:{"aria-label":"Etapas do cadastro",size:5,currentStep:0}},b={args:{"aria-label":"Etapas do cadastro",size:10,currentStep:5}},P={args:{"aria-label":"Etapas do cadastro",size:5,currentStep:5}},c={args:{"aria-label":"Etapas do cadastro",size:5,currentStep:null}},m={render:a(()=>p.jsx("div",{style:{width:320},children:p.jsx(E,{value:66,"aria-label":"Progresso do envio"})}),"render")};var _,I,V;g.parameters={...g.parameters,docs:{...(_=g.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    "aria-label": "Etapas do cadastro",
    size: 5,
    currentStep: 2
  }
}`,...(V=(I=g.parameters)==null?void 0:I.docs)==null?void 0:V.source}}};var z,C,R;v.parameters={...v.parameters,docs:{...(z=v.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    "aria-label": "Etapas do cadastro",
    size: 5,
    currentStep: 0
  }
}`,...(R=(C=v.parameters)==null?void 0:C.docs)==null?void 0:R.source}}};var j,$,w;b.parameters={...b.parameters,docs:{...(j=b.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    "aria-label": "Etapas do cadastro",
    size: 10,
    currentStep: 5
  }
}`,...(w=($=b.parameters)==null?void 0:$.docs)==null?void 0:w.source}}};var M,B,T;P.parameters={...P.parameters,docs:{...(M=P.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    "aria-label": "Etapas do cadastro",
    size: 5,
    currentStep: 5
  }
}`,...(T=(B=P.parameters)==null?void 0:B.docs)==null?void 0:T.source}}};var A,O,q,D,L;c.parameters={...c.parameters,docs:{...(A=c.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    "aria-label": "Etapas do cadastro",
    size: 5,
    currentStep: null
  }
}`,...(q=(O=c.parameters)==null?void 0:O.docs)==null?void 0:q.source},description:{story:"Espera sem previsão: `currentStep={null}`.",...(L=(D=c.parameters)==null?void 0:D.docs)==null?void 0:L.description}}};var G,U,H,X,F;m.parameters={...m.parameters,docs:{...(G=m.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: () => <div style={{
    width: 320
  }}>
      <Progress value={66} aria-label="Progresso do envio" />
    </div>
}`,...(H=(U=m.parameters)==null?void 0:U.docs)==null?void 0:H.source},description:{story:"`Progress`: mesma barra com a API do shadcn (`value` de 0 a 100).",...(F=(X=m.parameters)==null?void 0:X.docs)==null?void 0:F.description}}};const Nr=["Default","Empty","Halfway","Complete","Indeterminate","ShadcnProgress"];export{P as Complete,g as Default,v as Empty,b as Halfway,c as Indeterminate,m as ShadcnProgress,Nr as __namedExportsOrder,Sr as default};
