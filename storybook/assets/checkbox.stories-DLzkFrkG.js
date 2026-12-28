var g=Object.defineProperty;var t=(o,e)=>g(o,"name",{value:e,configurable:!0});import{j as c}from"./jsx-runtime-CI4hjjks.js";import{r as f}from"./index-BTKtewIM.js";import{B as y}from"./index-DMcmHG7z.js";import{c as C}from"./clsx-DBe7CcG5.js";import{C as _}from"./check-zsCJ3mx7.js";import"./createLucideIcon-BG9rLDXY.js";const v="_container_1nsbo_1",E="_checkbox_box_1nsbo_26",d={container:v,checkbox_box:E},l=t(({label:o,id:e,value:a,checked:r,className:k,...x})=>c.jsxs(y,{className:C(d.container,k),variant:"label",as:"label",htmlFor:e,children:[c.jsx("div",{className:d.checkbox_box,"aria-hidden":"true",children:c.jsx(_,{size:12,strokeWidth:3})}),c.jsx("input",{type:"checkbox","data-slot":"checkbox",id:e,value:a,checked:r,...x}),o]}),"Checkbox");l.displayName="Checkbox";l.__docgenInfo={description:`A styled checkbox component with a custom visual box and a label using the \`Body\` typography component.

Renders a visually enhanced checkbox with a \`Check\` icon overlay, hidden behind the native HTML input for accessibility and form compatibility.

@component
@param {CheckboxProps} props - Props to configure the checkbox input and label.
@param {string} props.label - Text label shown alongside the checkbox.
@param {string} props.id - Unique ID used to bind the label and input.
@param {string} props.value - Value of the checkbox input.
@param {boolean} [props.checked] - Whether the checkbox is currently checked.
@param {string} [props.className] - Optional additional class name applied to the outer label container.
@returns {JSX.Element} A styled and accessible checkbox element.

@example
<Checkbox
  id="accept-terms"
  label="I agree to the terms"
  value="accepted"
  checked={isChecked}
  onChange={(e) => setChecked(e.target.checked)}
/>`,methods:[],displayName:"Checkbox"};const j=t((o,e)=>{const[a,r]=f.useState(e.args.checked||!1);return c.jsx(o,{args:{...e.args,checked:a,onChange:t(()=>r(!a),"onChange")}})},"CheckboxDecorator"),w={title:"Components/inputs/Checkbox",component:l,tags:["autodocs"],decorators:[j],argTypes:{label:{control:{type:"text"},description:"O texto a ser exibido ao lado do checkbox",defaultValue:"Eu concordo com os termos"},id:{control:{type:"text"},description:"ID único para o elemento input",defaultValue:"checkbox-example"},value:{control:{type:"text"},description:"Valor do checkbox quando selecionado",defaultValue:"checked"},checked:{control:{type:"boolean"},description:"Estado de marcação do checkbox",defaultValue:!1},onChange:{action:"changed",description:"Função chamada quando o checkbox é alterado"},disabled:{control:{type:"boolean"},description:"Desabilita o checkbox",defaultValue:!1}}},n={args:{label:"Eu concordo com os termos",id:"checkbox-example",value:"checked",checked:!1}},s={args:{label:"Opção selecionada",id:"checkbox-checked",value:"checked",checked:!0}};var i,h,p;n.parameters={...n.parameters,docs:{...(i=n.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    label: "Eu concordo com os termos",
    id: "checkbox-example",
    value: "checked",
    checked: false
  }
}`,...(p=(h=n.parameters)==null?void 0:h.docs)==null?void 0:p.source}}};var b,m,u;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    label: "Opção selecionada",
    id: "checkbox-checked",
    value: "checked",
    checked: true
  }
}`,...(u=(m=s.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};const B=["Default","Checked"];export{s as Checked,n as Default,B as __namedExportsOrder,w as default};
