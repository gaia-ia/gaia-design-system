var s=Object.defineProperty;var l=(a,e)=>s(a,"name",{value:e,configurable:!0});import{j as o}from"./jsx-runtime-CI4hjjks.js";import{c as i}from"./clsx-DBe7CcG5.js";import{r as m}from"./index-BTKtewIM.js";import{P as b}from"./index-DnXgWLmA.js";var c=Object.defineProperty,d=l((a,e)=>c(a,"name",{value:e,configurable:!0}),"__name"),f=m.forwardRef(d(l(function(e,n){return o.jsx(b.label,{...e,ref:n,onMouseDown:l(t=>{var r;t.target.closest("button, input, select, textarea")||((r=e.onMouseDown)==null||r.call(e,t),!t.defaultPrevented&&t.detail>1&&t.preventDefault())},"onMouseDown")})},"Label2"),"Label"));const p="_label_1bfd3_1",u={label:p};function h({className:a,...e}){return o.jsx(f,{"data-slot":"label",className:i(u.label,a),...e})}l(h,"Label");h.__docgenInfo={description:`Accessible label for a form control (Radix \`Label\`).

Dims itself when the associated control is disabled: a control inside the
label, right before or right after it, or an ancestor with
\`data-disabled="true"\`.

@component
@param {LabelProps} props - Props of Radix \`Label.Root\` (a \`label\` element).
@param {string} [props.htmlFor] - Id of the labelled control.
@param {string} [props.className] - Additional CSS class names.
@returns {JSX.Element} The label.

@example
<Label htmlFor="email">E-mail</Label>
<Input id="email" type="email" />`,methods:[],displayName:"Label"};export{h as L};
