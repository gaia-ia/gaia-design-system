import{j as e}from"./jsx-runtime-CI4hjjks.js";import{r as b}from"./index-BTKtewIM.js";import{B as i}from"./index-DMcmHG7z.js";import{c as y}from"./clsx-DBe7CcG5.js";const g="_container_155do_1",v="_label_155do_8",x="_required_155do_14",j="_input_container_wrapper_155do_19",q="_input_container_155do_19",w="_hint_155do_104",I="_error_155do_108",n={container:g,label:v,required:x,input_container_wrapper:j,input_container:q,hint:w,error:I},d=b.forwardRef(({label:s,id:r,error:t,hint:a,required:o,className:c,"aria-describedby":m,"aria-invalid":u,...h},_)=>{const p=a?`${r}-hint`:void 0,l=t?`${r}-error`:void 0,f=[m,l,p].filter(Boolean).join(" ")||void 0;return e.jsxs("div",{className:y(n.container,c),children:[s&&e.jsxs(i,{as:"label",htmlFor:r,className:n.label,variant:"label",children:[s,o&&e.jsx("span",{className:n.required,"aria-hidden":"true",children:"*"})]}),e.jsxs("div",{className:n.input_container_wrapper,children:[e.jsx("div",{className:n.input_container,"data-input-container":!0,children:e.jsx("input",{ref:_,"data-slot":"input",id:r,required:o,"aria-invalid":u??(t?!0:void 0),"aria-describedby":f,...h})}),a&&e.jsx(i,{variant:"caption",className:n.hint,id:p,children:a}),t&&e.jsx(i,{variant:"caption",className:n.error,id:l,role:"alert",children:t})]})]})});d.displayName="Input";d.__docgenInfo={description:`A styled text input component with support for label, hint, and error messaging.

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
