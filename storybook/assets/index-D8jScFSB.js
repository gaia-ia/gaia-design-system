var L=Object.defineProperty;var d=(s,a)=>L(s,"name",{value:a,configurable:!0});import{j as c}from"./jsx-runtime-CI4hjjks.js";import{r as o}from"./index-BTKtewIM.js";import{B as G}from"./index-DMcmHG7z.js";import{c as X}from"./clsx-DBe7CcG5.js";import{a as $,c as q,d as J,u as K,b as Q}from"./dom-D5clMmLg.js";import{u as Y}from"./use-fieldset-disabled-jateXM4L.js";import{u as Z}from"./use-sync-after-form-reset-CVV6CA9P.js";import{u as M}from"./index-BKa2ZyKm.js";import{c as ee}from"./index-CVxSsH6X.js";import{u as H}from"./index-zmhDRtRR.js";import{u as te}from"./index-7rdC2_fx.js";import{u as ne}from"./index-Dnsu9ash.js";import{u as se}from"./index-cIs0y0zf.js";import{P as N}from"./index-DnXgWLmA.js";var ae=Object.defineProperty,x=d((s,a)=>ae(s,"name",{value:a,configurable:!0}),"__name"),B="Switch",[re,Be]=ee(B),[oe,U]=re(B);function O(s){const{__scopeSwitch:a,checked:i,children:r,defaultChecked:l,disabled:n,form:e,name:t,onCheckedChange:b,required:m,value:g="on",internal_do_not_use_render:w}=s,[f,S]=te({prop:i,defaultProp:l??!1,onChange:b,caller:B}),[u]=o.useState(f),R=i===void 0?l??!1:u,[k,P]=o.useState(null),C=Y(k),h=n||C,[v,_]=o.useState(null),[T,p]=o.useState(null),j=ne(),A=k?!!e||!!k.closest("form"):!j,y={checked:f,setChecked:S,disabled:h,control:k,setControl:P,name:t,form:e,value:g,userClick:T,onUserClick:p,required:m,resetChecked:R,isFormControl:A,bubbleInput:v,setBubbleInput:_};return c.jsx(oe,{scope:a,...y,children:W(w)?w(y):r})}d(O,"SwitchProvider");x(O,"SwitchProvider");var ie="SwitchTrigger",ce=o.forwardRef(x(d(function({__scopeSwitch:a,onClick:i,...r},l){const{control:n,form:e,value:t,disabled:b,checked:m,required:g,setControl:w,setChecked:f,onUserClick:S,isFormControl:u,bubbleInput:R,resetChecked:k}=U(ie,a),P=M(l,w),C=H(()=>f(k));return o.useEffect(()=>{const h=e&&n?J(n).getElementById(e):n==null?void 0:n.form;if(K(h))return Q(h,C)},[n,e,C]),c.jsx(N.button,{type:"button",role:"switch","aria-checked":m,"aria-required":g,"data-state":F(m),"data-disabled":b?"":void 0,disabled:b,value:t,...r,ref:P,onClick:q(i,h=>{const v=h.isPropagationStopped();S({requestedChecked:!m,hasConsumerStoppedPropagation:v}),f(_=>!_),R&&u&&(v||h.stopPropagation())})})},"SwitchTrigger2"),"SwitchTrigger")),le=o.forwardRef(x(d(function(a,i){const{__scopeSwitch:r,name:l,checked:n,defaultChecked:e,required:t,disabled:b,value:m,onCheckedChange:g,form:w,...f}=a;return c.jsx(O,{__scopeSwitch:r,checked:n,defaultChecked:e,disabled:b,required:t,onCheckedChange:g,name:l,form:w,value:m,internal_do_not_use_render:d(({isFormControl:S})=>c.jsxs(c.Fragment,{children:[c.jsx(ce,{...f,ref:i,__scopeSwitch:r}),S&&c.jsx(pe,{__scopeSwitch:r})]}),"internal_do_not_use_render")})},"Switch2"),"Switch")),de="SwitchThumb",ue=o.forwardRef(x(d(function(a,i){const{__scopeSwitch:r,...l}=a,n=U(de,r);return c.jsx(N.span,{"data-state":F(n.checked),"data-disabled":n.disabled?"":void 0,...l,ref:i})},"SwitchThumb2"),"SwitchThumb")),he="SwitchBubbleInput",pe=o.forwardRef(x(d(function({__scopeSwitch:a,onClick:i,...r},l){const{control:n,userClick:e,checked:t,resetChecked:b,required:m,disabled:g,name:w,value:f,form:S,bubbleInput:u,setBubbleInput:R}=U(he,a),k=M(l,R),P=se(n),C=o.useRef(!1),h=o.useRef(t),v=o.useRef(e),_=o.useRef(null);o.useEffect(()=>{const p=u;if(!p)return;const j=$(p).HTMLInputElement.prototype,y=Object.getOwnPropertyDescriptor(j,"checked").set;if(!y)return;const z=h.current!==t;h.current=t;const D=e!==null&&e!==v.current;if(v.current=e,D)_.current=z?null:e,z&&y.call(p,t),p.dispatchEvent(new Event("click",{bubbles:!e.hasConsumerStoppedPropagation}));else if(z){const E=_.current;_.current=null;const V=(E==null?void 0:E.requestedChecked)===t;C.current=!0,y.call(p,t),p.dispatchEvent(new Event("click",{bubbles:!(V&&E.hasConsumerStoppedPropagation)})),C.current=!1}},[u,t,e]);const T=H(()=>{u&&(u.checked=t)});return Z(u,S,T),c.jsx(N.input,{type:"checkbox","aria-hidden":!0,defaultChecked:u?b:t,required:m,disabled:g,name:w,value:f,form:S,...r,tabIndex:-1,ref:k,onClick:q(i,p=>{C.current&&p.stopPropagation()}),style:{...r.style,...P,position:"absolute",pointerEvents:"none",opacity:0,margin:0,transform:"translateX(-100%)"}})},"SwitchBubbleInput2"),"SwitchBubbleInput"));function W(s){return typeof s=="function"}d(W,"isFunction");x(W,"isFunction");function F(s){return s?"checked":"unchecked"}d(F,"getState");x(F,"getState");const me="_root_zsg5w_2",fe="_thumb_zsg5w_55",be="_field_zsg5w_75",we="_field_label_zsg5w_81",I={root:me,thumb:fe,field:be,field_label:we};function Se({className:s,size:a="default",label:i,id:r,...l}){const n=o.useId(),e=r??n,t=c.jsx(le,{"data-slot":"switch","data-size":a,className:X(I.root,s),id:i?e:r,...l,children:c.jsx(ue,{"data-slot":"switch-thumb",className:I.thumb})});return i?c.jsxs("span",{className:I.field,"data-slot":"switch-field",children:[t,c.jsx(G,{as:"label",htmlFor:e,variant:"small_body",className:I.field_label,children:i})]}):t}d(Se,"Switch");Se.__docgenInfo={description:`A styled wrapper around {@link https://www.radix-ui.com/primitives/docs/components/switch | Radix UI Switch}
that integrates project-specific styles and size variants.

This component extends all props from \`@radix-ui/react-switch\`'s \`SwitchPrimitive.Root\`
and adds a \`size\` prop for controlling visual appearance.

@typeParam SwitchProps - Extends all native Radix Switch root props.

@param props - Component props.
@param props.size - Visual size of the switch.
- \`"default"\`: Standard size (default).
- \`"sm"\`: Smaller variant.
@param props.className - Optional additional class names merged with the base styles.
@param props.checked - Controlled checked state.
@param props.defaultChecked - Uncontrolled initial checked state.
@param props.onCheckedChange - Callback fired when the checked state changes.
@param props.disabled - Whether the switch is disabled.
@param props.label - Visible text rendered as a \`<label>\` linked to the switch, giving it an
accessible name. Without it, pass \`aria-label\` or \`aria-labelledby\` — an unnamed switch is
announced only as "switch".

@returns A styled switch component with a thumb indicator.

@example
// Uncontrolled usage
import { Switch } from "./Switch";

export function NotificationsToggle() {
  return (
    <Switch
      label="Ativar notificações"
      defaultChecked
      onCheckedChange={(checked) => {
        console.log("Switch state:", checked);
      }}
    />
  );
}

@example
// Controlled usage
import { useState } from "react";
import { Switch } from "./Switch";

export function ControlledSwitch() {
  const [enabled, setEnabled] = useState(false);

  return (
    <Switch
      size="sm"
      aria-label="Modo escuro"
      checked={enabled}
      onCheckedChange={setEnabled}
    />
  );
}

@remarks
- All additional props (including \`aria-label\`/\`aria-labelledby\`) are forwarded to \`SwitchPrimitive.Root\`.
- When \`label\` is set, the root and label are wrapped in an inline \`<span data-slot="switch-field">\`.
- The \`data-slot\` and \`data-size\` attributes are applied for styling hooks.
- Styling is handled via \`styles.root\` and \`styles.thumb\`.
- Uses \`clsx\` to merge internal and external class names.`,methods:[],displayName:"Switch",props:{size:{required:!1,tsType:{name:"union",raw:'"sm" | "default"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"default"'}]},description:"",defaultValue:{value:'"default"',computed:!1}},label:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Visible text rendered as a `<label>` associated with the switch (accessible name).\nWhen omitted, provide `aria-label` or `aria-labelledby` instead."}}};export{Se as S};
