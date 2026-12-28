var s=Object.defineProperty;var l=(e,a)=>s(e,"name",{value:a,configurable:!0});import{j as o}from"./jsx-runtime-CI4hjjks.js";import{c as i}from"./clsx-DBe7CcG5.js";import{r as m}from"./index-BTKtewIM.js";import{P as b}from"./index-CyvmFZYu.js";var d="Label",n=m.forwardRef((e,a)=>o.jsx(b.label,{...e,ref:a,onMouseDown:l(t=>{var r;t.target.closest("button, input, select, textarea")||((r=e.onMouseDown)==null||r.call(e,t),!t.defaultPrevented&&t.detail>1&&t.preventDefault())},"onMouseDown")}));n.displayName=d;var c=n;const f="_label_yu236_1",p={label:f};function u({className:e,...a}){return o.jsx(c,{"data-slot":"label",className:i(p.label,e),...a})}l(u,"Label");u.__docgenInfo={description:`Accessible label for a form control (Radix \`Label\`).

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
<Input id="email" type="email" />`,methods:[],displayName:"Label"};export{u as L};
