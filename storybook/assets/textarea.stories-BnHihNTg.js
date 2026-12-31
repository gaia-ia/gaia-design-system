import{j as e}from"./jsx-runtime-CI4hjjks.js";import{r as H}from"./index-BTKtewIM.js";import{B as l}from"./index-DMcmHG7z.js";import{c as S}from"./clsx-DBe7CcG5.js";const W="_container_1y706_1",I="_label_1y706_8",A="_required_1y706_14",C="_input_container_wrapper_1y706_19",D="_input_container_1y706_19",R="_hint_1y706_84",$="_error_1y706_88",r={container:W,label:I,required:A,input_container_wrapper:C,input_container:D,hint:R,error:$},c=H.forwardRef(({label:d,id:t,error:a,hint:o,required:p,className:T,rows:j=4,"aria-describedby":w,"aria-invalid":N,...E},B)=>{const u=o?`${t}-hint`:void 0,m=a?`${t}-error`:void 0,L=[w,m,u].filter(Boolean).join(" ")||void 0;return e.jsxs("div",{className:S(r.container,T),children:[d&&e.jsxs(l,{as:"label",htmlFor:t,className:r.label,variant:"label",children:[d,p&&e.jsx("span",{className:r.required,"aria-hidden":"true",children:"*"})]}),e.jsxs("div",{className:r.input_container_wrapper,children:[e.jsx("div",{className:r.input_container,"data-input-container":!0,children:e.jsx("textarea",{ref:B,"data-slot":"textarea",id:t,rows:j,required:p,"aria-invalid":N??(a?!0:void 0),"aria-describedby":L,...E})}),o&&e.jsx(l,{variant:"caption",className:r.hint,id:u,children:o}),a&&e.jsx(l,{variant:"caption",className:r.error,id:m,role:"alert",children:a})]})]})});c.displayName="Textarea";c.__docgenInfo={description:`A custom styled \`<textarea>\` component with label, hint, and error support.

@component
@param {TextareaProps} props - The props to configure the textarea field.
\`rows\` defaults to 4; the ref is forwarded to the \`<textarea>\`.
@returns {JSX.Element} A styled textarea input component with accessibility features.

@example
<Textarea
  id="bio"
  label="Biography"
  placeholder="Tell us about yourself..."
  hint="You can write up to 500 characters."
  required
  value={bio}
  onChange={(e) => setBio(e.target.value)}
/>`,methods:[],displayName:"Textarea",props:{label:{required:!1,tsType:{name:"string"},description:""},id:{required:!0,tsType:{name:"string"},description:""},error:{required:!1,tsType:{name:"string"},description:""},hint:{required:!1,tsType:{name:"string"},description:""},rows:{defaultValue:{value:"4",computed:!1},required:!1}}};const V={title:"Components/inputs/Textarea",component:c,tags:["autodocs"],argTypes:{label:{control:{type:"text"}},id:{control:{type:"text"}},error:{control:{type:"text"}},hint:{control:{type:"text"}}}},n={args:{label:"Label",id:"input-id",required:!0}},i={args:{label:"Label",id:"input-id",required:!0,hint:"Hint message"}},s={args:{label:"Label",id:"input-id",required:!0,error:"Error message"}};var _,h,x;n.parameters={...n.parameters,docs:{...(_=n.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    label: "Label",
    id: "input-id",
    required: true
  }
}`,...(x=(h=n.parameters)==null?void 0:h.docs)==null?void 0:x.source}}};var b,y,f;i.parameters={...i.parameters,docs:{...(b=i.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    label: "Label",
    id: "input-id",
    required: true,
    hint: "Hint message"
  }
}`,...(f=(y=i.parameters)==null?void 0:y.docs)==null?void 0:f.source}}};var g,q,v;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    label: "Label",
    id: "input-id",
    required: true,
    error: "Error message"
  }
}`,...(v=(q=s.parameters)==null?void 0:q.docs)==null?void 0:v.source}}};const X=["Default","WithHint","WithError"];export{n as Default,s as WithError,i as WithHint,X as __namedExportsOrder,V as default};
