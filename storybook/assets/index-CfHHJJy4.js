var I=Object.defineProperty;var k=(t,a)=>I(t,"name",{value:a,configurable:!0});import{j as r}from"./jsx-runtime-CI4hjjks.js";import{r as c}from"./index-BTKtewIM.js";import{c as B}from"./index-DkaQ5Psy.js";import{u as y}from"./index-Is_GtufT.js";import{c as A}from"./index-Dmcs-aFu.js";import{u as U}from"./index-DwpnCU7Y.js";import{u as M}from"./index-Bfhmg5QY.js";import{u as W}from"./index-B6ywGUSK.js";import{P as _}from"./index-CyvmFZYu.js";import{B as q}from"./index-DMcmHG7z.js";import{c as H}from"./clsx-DBe7CcG5.js";var b="Switch",[V,de]=A(b),[O,F]=V(b),R=c.forwardRef((t,a)=>{const{__scopeSwitch:e,name:n,checked:s,defaultChecked:d,required:i,disabled:o,value:p="on",onCheckedChange:S,form:l,...v}=t,[h,m]=c.useState(null),x=y(a,f=>m(f)),g=c.useRef(!1),C=h?l||!!h.closest("form"):!0,[u,T]=U({prop:s,defaultProp:d??!1,onChange:S,caller:b});return r.jsxs(O,{scope:e,checked:u,disabled:o,children:[r.jsx(_.button,{type:"button",role:"switch","aria-checked":u,"aria-required":i,"data-state":j(u),"data-disabled":o?"":void 0,disabled:o,value:p,...v,ref:x,onClick:B(t.onClick,f=>{T(z=>!z),C&&(g.current=f.isPropagationStopped(),g.current||f.stopPropagation())})}),C&&r.jsx(E,{control:h,bubbles:!g.current,name:n,value:p,checked:u,required:i,disabled:o,form:l,style:{transform:"translateX(-100%)"}})]})});R.displayName=b;var P="SwitchThumb",N=c.forwardRef((t,a)=>{const{__scopeSwitch:e,...n}=t,s=F(P,e);return r.jsx(_.span,{"data-state":j(s.checked),"data-disabled":s.disabled?"":void 0,...n,ref:a})});N.displayName=P;var L="SwitchBubbleInput",E=c.forwardRef(({__scopeSwitch:t,control:a,checked:e,bubbles:n=!0,...s},d)=>{const i=c.useRef(null),o=y(i,d),p=M(e),S=W(a);return c.useEffect(()=>{const l=i.current;if(!l)return;const v=window.HTMLInputElement.prototype,m=Object.getOwnPropertyDescriptor(v,"checked").set;if(p!==e&&m){const x=new Event("click",{bubbles:n});m.call(l,e),l.dispatchEvent(x)}},[p,e,n]),r.jsx("input",{type:"checkbox","aria-hidden":!0,defaultChecked:e,...s,tabIndex:-1,ref:o,style:{...s.style,...S,position:"absolute",pointerEvents:"none",opacity:0,margin:0}})});E.displayName=L;function j(t){return t?"checked":"unchecked"}k(j,"getState");var D=R,X=N;const $="_root_mn2fg_2",G="_thumb_mn2fg_55",J="_field_mn2fg_75",K="_field_label_mn2fg_81",w={root:$,thumb:G,field:J,field_label:K};function Q({className:t,size:a="default",label:e,id:n,...s}){const d=c.useId(),i=n??d,o=r.jsx(D,{"data-slot":"switch","data-size":a,className:H(w.root,t),id:e?i:n,...s,children:r.jsx(X,{"data-slot":"switch-thumb",className:w.thumb})});return e?r.jsxs("span",{className:w.field,"data-slot":"switch-field",children:[o,r.jsx(q,{as:"label",htmlFor:i,variant:"small_body",className:w.field_label,children:e})]}):o}k(Q,"Switch");Q.__docgenInfo={description:`A styled wrapper around {@link https://www.radix-ui.com/primitives/docs/components/switch | Radix UI Switch}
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
- Uses \`clsx\` to merge internal and external class names.`,methods:[],displayName:"Switch",props:{size:{required:!1,tsType:{name:"union",raw:'"sm" | "default"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"default"'}]},description:"",defaultValue:{value:'"default"',computed:!1}},label:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Visible text rendered as a `<label>` associated with the switch (accessible name).\nWhen omitted, provide `aria-label` or `aria-labelledby` instead."}}};export{Q as S};
