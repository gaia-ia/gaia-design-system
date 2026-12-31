var j=Object.defineProperty;var t=(o,e)=>j(o,"name",{value:e,configurable:!0});import{j as a}from"./jsx-runtime-CI4hjjks.js";import{r as d}from"./index-BTKtewIM.js";import{B as D}from"./index-DMcmHG7z.js";import{c as N}from"./clsx-DBe7CcG5.js";import{M as O}from"./minus-BlmdWnVe.js";import{C as q}from"./check-zsCJ3mx7.js";import"./createLucideIcon-BG9rLDXY.js";const M="_container_t6sda_1",R="_checkbox_box_t6sda_28",b={container:M,checkbox_box:R},i=t(({label:o,id:e,value:c,checked:l,className:I,indeterminate:p=!1,...S})=>{const h=d.useRef(null),V=p?O:q;return d.useEffect(()=>{var u;const m=(u=h.current)==null?void 0:u.nextElementSibling;m&&(m.indeterminate=p)}),a.jsxs(D,{className:N(b.container,I),variant:"label",as:"label",htmlFor:e,children:[a.jsx("div",{ref:h,className:b.checkbox_box,"aria-hidden":"true",children:a.jsx(V,{size:12,strokeWidth:3})}),a.jsx("input",{type:"checkbox","data-slot":"checkbox",id:e,value:c,checked:l,...S}),o]})},"Checkbox");i.displayName="Checkbox";i.__docgenInfo={description:`A styled checkbox component with a custom visual box and a label using the \`Body\` typography component.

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
/>`,methods:[],displayName:"Checkbox",props:{indeterminate:{defaultValue:{value:"false",computed:!1},required:!1}}};const w=t((o,e)=>{const[c,l]=d.useState(e.args.checked||!1);return a.jsx(o,{args:{...e.args,checked:c,onChange:t(()=>l(!c),"onChange")}})},"CheckboxDecorator"),J={title:"Components/inputs/Checkbox",component:i,tags:["autodocs"],decorators:[w],argTypes:{indeterminate:{control:{type:"boolean"},description:'Marcado em parte, como um "selecionar todos" com só alguns'},label:{control:{type:"text"},description:"O texto a ser exibido ao lado do checkbox",defaultValue:"Eu concordo com os termos"},id:{control:{type:"text"},description:"ID único para o elemento input",defaultValue:"checkbox-example"},value:{control:{type:"text"},description:"Valor do checkbox quando selecionado",defaultValue:"checked"},checked:{control:{type:"boolean"},description:"Estado de marcação do checkbox",defaultValue:!1},onChange:{action:"changed",description:"Função chamada quando o checkbox é alterado"},disabled:{control:{type:"boolean"},description:"Desabilita o checkbox",defaultValue:!1}}},n={args:{label:"Eu concordo com os termos",id:"checkbox-example",value:"checked",checked:!1}},s={args:{label:"Opção selecionada",id:"checkbox-checked",value:"checked",checked:!0}},r={args:{label:"Selecionar todos",id:"checkbox-indeterminate",value:"all",checked:!1,indeterminate:!0}};var k,x,f;n.parameters={...n.parameters,docs:{...(k=n.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    label: "Eu concordo com os termos",
    id: "checkbox-example",
    value: "checked",
    checked: false
  }
}`,...(f=(x=n.parameters)==null?void 0:x.docs)==null?void 0:f.source}}};var g,y,C;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    label: "Opção selecionada",
    id: "checkbox-checked",
    value: "checked",
    checked: true
  }
}`,...(C=(y=s.parameters)==null?void 0:y.docs)==null?void 0:C.source}}};var v,_,E;r.parameters={...r.parameters,docs:{...(v=r.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    label: "Selecionar todos",
    id: "checkbox-indeterminate",
    value: "all",
    checked: false,
    indeterminate: true
  }
}`,...(E=(_=r.parameters)==null?void 0:_.docs)==null?void 0:E.source}}};const L=["Default","Checked","Indeterminate"];export{s as Checked,n as Default,r as Indeterminate,L as __namedExportsOrder,J as default};
