var k=Object.defineProperty;var o=(r,e)=>k(r,"name",{value:e,configurable:!0});import{j as n}from"./jsx-runtime-CI4hjjks.js";import{c as J}from"./clsx-DBe7CcG5.js";import{r as q}from"./index-BTKtewIM.js";import{c as K}from"./index-Dmcs-aFu.js";import{P as O}from"./index-CyvmFZYu.js";import"./index-CX8MsQtg.js";import"./index-Is_GtufT.js";var v="Progress",f=100,[Q,vr]=K(v),[Y,Z]=Q(v),L=q.forwardRef((r,e)=>{const{__scopeProgress:t,value:s=null,max:a,getValueLabel:X=rr,...F}=r;(a||a===0)&&!b(a)&&console.error(er(`${a}`,"Progress"));const p=b(a)?a:f;s!==null&&!h(s,p)&&console.error(ar(`${s}`,"Progress"));const i=h(s,p)?s:null,W=g(i)?X(i,p):void 0;return n.jsx(Y,{scope:t,value:i,max:p,children:n.jsx(O.div,{"aria-valuemax":p,"aria-valuemin":0,"aria-valuenow":g(i)?i:void 0,"aria-valuetext":W,role:"progressbar","data-state":H(i,p),"data-value":i??void 0,"data-max":p,...F,ref:e})})});L.displayName=v;var G="ProgressIndicator",U=q.forwardRef((r,e)=>{const{__scopeProgress:t,...s}=r,a=Z(G,t);return n.jsx(O.div,{"data-state":H(a.value,a.max),"data-value":a.value??void 0,"data-max":a.max,...s,ref:e})});U.displayName=G;function rr(r,e){return`${Math.round(r/e*100)}%`}o(rr,"defaultGetValueLabel");function H(r,e){return r==null?"indeterminate":r===e?"complete":"loading"}o(H,"getProgressState");function g(r){return typeof r=="number"}o(g,"isNumber");function b(r){return g(r)&&!isNaN(r)&&r>0}o(b,"isValidMaxNumber");function h(r,e){return g(r)&&!isNaN(r)&&r<=e&&r>=0}o(h,"isValidValueNumber");function er(r,e){return`Invalid prop \`max\` of value \`${r}\` supplied to \`${e}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${f}\`.`}o(er,"getInvalidMaxError");function ar(r,e){return`Invalid prop \`value\` of value \`${r}\` supplied to \`${e}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${f} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`}o(ar,"getInvalidValueError");var sr=L,or=U;const tr="_progress_nfwzz_2",nr="_indicator_nfwzz_11",y={progress:tr,indicator:nr};function P({className:r,value:e,max:t=100,...s}){const a=t>0?(e??0)/t*100:0;return n.jsx(sr,{"data-slot":"progress",className:J(y.progress,r),value:e,max:t,...s,children:n.jsx(or,{"data-slot":"progress-indicator",className:y.indicator,style:{transform:`translateX(-${100-a}%)`}})})}o(P,"Progress");function x({size:r,currentStep:e=1,color:t,style:s,...a}){return n.jsx(P,{value:Math.min(Math.max(e,0),r),max:r,style:t?{...s,"--progress-color":t}:s,...a})}o(x,"ProgressBar");x.displayName="ProgressBar";P.__docgenInfo={description:`Barra de progresso no padrão shadcn (Radix Progress).

@component
@param {ProgressProps} props - Props do Radix \`Progress.Root\`.
@param {number | null} [props.value] - Valor atual, de 0 a \`max\`.
@param {number} [props.max=100] - Valor máximo.
@param {string} [props.className] - Classes extras do trilho.
@returns {React.ReactElement} O trilho com o indicador.

@example
<Progress value={60} />`,methods:[],displayName:"Progress",props:{max:{defaultValue:{value:"100",computed:!1},required:!1}}};x.__docgenInfo={description:`Barra de progresso por etapas (ex.: onboarding, fluxo em passos).
Usa o \`Progress\` com \`value={currentStep}\` e \`max={size}\`.

@component
@param {ProgressBarProps} props - Props do \`ProgressBar\`.
@param {number} props.size - Total de etapas.
@param {number} [props.currentStep=1] - Etapa atual.
@param {string} [props.color] - Cor do preenchimento. Padrão: \`var(--primary)\`; uma cor própria precisa de 3:1 sobre o trilho (WCAG 1.4.11).
@param {string} [props.className] - Classes extras do trilho.
@returns {React.ReactElement} A barra de progresso.

@example
<ProgressBar size={5} currentStep={3} />`,methods:[],displayName:"ProgressBar",props:{size:{required:!0,tsType:{name:"number"},description:""},currentStep:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"1",computed:!1}},color:{required:!1,tsType:{name:"string"},description:"Cor do preenchimento. Padrão: `var(--primary)`."},className:{required:!1,tsType:{name:"string"},description:""}}};const fr={title:"Components/general/ProgressBar",component:x,tags:["autodocs"],argTypes:{size:{control:{type:"number",min:1,max:10},description:"Número total de etapas da barra de progresso"},currentStep:{control:{type:"number",min:0,max:10},description:"Etapa atual da barra de progresso"},color:{control:{type:"color"},description:"Cor do preenchimento. Padrão: `var(--primary)` sobre o trilho `--primary-soft`. Uma cor própria precisa manter 3:1 sobre o trilho."}}},l={args:{size:5,currentStep:2}},d={args:{size:5,currentStep:0}},m={args:{size:10,currentStep:5}},u={args:{size:5,currentStep:5}},c={render:o(()=>n.jsx("div",{style:{width:320},children:n.jsx(P,{value:66,"aria-label":"Progresso do envio"})}),"render")};var S,N,_;l.parameters={...l.parameters,docs:{...(S=l.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    size: 5,
    currentStep: 2
  }
}`,...(_=(N=l.parameters)==null?void 0:N.docs)==null?void 0:_.source}}};var z,E,R;d.parameters={...d.parameters,docs:{...(z=d.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    size: 5,
    currentStep: 0
  }
}`,...(R=(E=d.parameters)==null?void 0:E.docs)==null?void 0:R.source}}};var C,I,$;m.parameters={...m.parameters,docs:{...(C=m.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    size: 10,
    currentStep: 5
  }
}`,...($=(I=m.parameters)==null?void 0:I.docs)==null?void 0:$.source}}};var j,V,w;u.parameters={...u.parameters,docs:{...(j=u.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    size: 5,
    currentStep: 5
  }
}`,...(w=(V=u.parameters)==null?void 0:V.docs)==null?void 0:w.source}}};var B,T,A,M,D;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => <div style={{
    width: 320
  }}>
      <Progress value={66} aria-label="Progresso do envio" />
    </div>
}`,...(A=(T=c.parameters)==null?void 0:T.docs)==null?void 0:A.source},description:{story:"`Progress`: mesma barra com a API do shadcn (`value` de 0 a 100).",...(D=(M=c.parameters)==null?void 0:M.docs)==null?void 0:D.description}}};const Pr=["Default","Empty","Halfway","Complete","ShadcnProgress"];export{u as Complete,l as Default,d as Empty,m as Halfway,c as ShadcnProgress,Pr as __namedExportsOrder,fr as default};
