import{j as e}from"./jsx-runtime-CI4hjjks.js";import{r as b}from"./index-BTKtewIM.js";import{B as i}from"./index-DMcmHG7z.js";import{c as y}from"./clsx-DBe7CcG5.js";const x="_container_xapj3_1",g="_label_xapj3_8",j="_required_xapj3_14",v="_input_container_wrapper_xapj3_19",q="_input_container_xapj3_19",w="_hint_xapj3_102",I="_error_xapj3_106",n={container:x,label:g,required:j,input_container_wrapper:v,input_container:q,hint:w,error:I},d=b.forwardRef(({label:s,id:r,error:a,hint:t,required:o,className:c,"aria-describedby":m,"aria-invalid":u,...h},_)=>{const p=t?`${r}-hint`:void 0,l=a?`${r}-error`:void 0,f=[m,l,p].filter(Boolean).join(" ")||void 0;return e.jsxs("div",{className:y(n.container,c),children:[s&&e.jsxs(i,{as:"label",htmlFor:r,className:n.label,variant:"label",children:[s,o&&e.jsx("span",{className:n.required,"aria-hidden":"true",children:"*"})]}),e.jsxs("div",{className:n.input_container_wrapper,children:[e.jsx("div",{className:n.input_container,"data-input-container":!0,children:e.jsx("input",{ref:_,"data-slot":"input",id:r,required:o,"aria-invalid":u??(a?!0:void 0),"aria-describedby":f,...h})}),t&&e.jsx(i,{variant:"caption",className:n.hint,id:p,children:t}),a&&e.jsx(i,{variant:"caption",className:n.error,id:l,children:a})]})]})});d.displayName="Input";d.__docgenInfo={description:`A styled text input component with support for label, hint, and error messaging.

Wraps a native \`<input>\` element and displays associated label text, optional hint below the field,
and error messages when present. Uses the \`Body\` component for consistent typography and styling.

@component
@param {InputProps} props - Props for configuring the input field.
The ref is forwarded to the \`<input>\`.
@param {string} props.id - A unique identifier used for the \`id\` and \`htmlFor\` attributes to link input and label.
@param {string} [props.label] - Optional label displayed above the input field.
@param {string} [props.error] - Optional error message displayed below the input field.
@param {string} [props.hint] - Optional hint text displayed below the input and above the error (if any).
@param {boolean} [props.required] - If true, marks the native input as required and appends a visual asterisk to the label.
@param {string} [props.className] - Optional class name for styling the outermost container.
@returns {JSX.Element} A complete, styled, accessible input field.

@example
<Input
  id="email"
  label="Email address"
  type="email"
  placeholder="you@example.com"
  required
  hint="We’ll never share your email."
  error={formErrors.email}
/>`,methods:[],displayName:"Input",props:{label:{required:!1,tsType:{name:"string"},description:""},id:{required:!0,tsType:{name:"string"},description:""},error:{required:!1,tsType:{name:"string"},description:""},hint:{required:!1,tsType:{name:"string"},description:""}}};export{d as I};
