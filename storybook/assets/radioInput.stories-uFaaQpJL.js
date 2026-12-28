var W=Object.defineProperty;var p=(n,a)=>W(n,"name",{value:a,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{r as A}from"./index-BTKtewIM.js";import{B as d}from"./index-DMcmHG7z.js";import{c as k}from"./clsx-DBe7CcG5.js";const M="_container_nbw3c_1",P="_label_nbw3c_8",$="_required_nbw3c_14",C="_input_container_wrapper_nbw3c_19",T="_error_nbw3c_26",D="_hint_nbw3c_31",H="_input_container_nbw3c_19",F="_option_nbw3c_42",o={container:M,label:P,required:$,input_container_wrapper:C,error:T,hint:D,input_container:H,option:F},g=p(({label:n,error:a,hint:r,required:t,name:h,options:i,className:s})=>{const l=A.useId(),v=n?`${l}-label`:void 0,_=a?`${l}-error`:void 0,y=r?`${l}-hint`:void 0,B=[_,y].filter(Boolean).join(" ")||void 0;return e.jsxs("div",{className:k(o.container,s),"data-slot":"radio-group",role:"radiogroup","aria-labelledby":v,"aria-describedby":B,"aria-required":t||void 0,"aria-invalid":a?!0:void 0,children:[n&&e.jsxs(d,{id:v,className:o.label,variant:"label",children:[n,t&&e.jsx("span",{className:o.required,"aria-hidden":"true",children:"*"})]}),e.jsxs("div",{className:o.input_container_wrapper,children:[a&&e.jsx(d,{variant:"caption",className:o.error,id:_,children:a}),e.jsx("div",{className:o.input_container,children:i==null?void 0:i.map(({label:E,...b},V)=>{const x=b.id??`${l}-option-${V}`;return e.jsx("div",{className:o.option,children:e.jsxs(d,{htmlFor:x,as:"label",children:[e.jsx("input",{type:"radio","data-slot":"radio-group-item",required:t,...b,id:x,name:h}),E]})},b.value)})}),r&&e.jsx(d,{variant:"caption",className:o.hint,id:y,children:r})]})]})},"RadioInput");g.displayName="RadioInput";g.__docgenInfo={description:`A grouped radio input component that renders a labeled list of radio buttons.

Each option is rendered with an individual \`<input type="radio" />\` and its label, inside a
\`role="radiogroup"\` named by \`label\` and described by \`error\`/\`hint\`. Option ids are generated
per instance (\`useId\`), so two groups with the same values never collide.
Supports showing an overall field label, optional hint, and error message.
Leverages the \`Body\` component for consistent typography.

@component
@param {RadioInputProps} props - Props to configure the radio input group.
@param {string} props.name - Shared \`name\` attribute to group radio buttons.
@param {string} [props.label] - Optional label for the entire radio group.
@param {string} [props.error] - Optional error message displayed above the options.
@param {string} [props.hint] - Optional helper text displayed below the options.
@param {boolean} [props.required] - Whether the field is required; marks the group and radios as required and adds a visual asterisk.
@param {Option[]} props.options - An array of radio options (label/value and standard input attributes).
@param {string} [props.className] - Optional class name for the outer wrapper.
@returns {JSX.Element} A styled group of radio inputs.

@example
<RadioInput
  name="status"
  label="Status"
  required
  options={[
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
  ]}
  error="Please select a status"
/>`,methods:[],displayName:"RadioInput"};const J=p((n,a)=>{const[r,t]=A.useState(""),i=(Array.isArray(a.args.options)?a.args.options:[]).map(s=>({...s,checked:s.value===r,onChange:p(()=>t(s.value),"onChange")}));return e.jsx(n,{args:{...a.args,options:i}})},"RadioInputDecorator"),Q={title:"Components/inputs/RadioInput",component:g,tags:["autodocs"],decorators:[J],argTypes:{label:{control:{type:"text"},description:"Rótulo principal do grupo de opções",defaultValue:"Selecione uma opção"},name:{control:{type:"text"},description:"Nome do grupo de botões radio (importante para agrupamento)",defaultValue:"radio-group"},required:{control:{type:"boolean"},description:"Indica se o campo é obrigatório",defaultValue:!1},error:{control:{type:"text"},description:"Mensagem de erro a ser exibida abaixo do label"},hint:{control:{type:"text"},description:"Texto de dica/ajuda exibido abaixo das opções"},options:{control:"object",description:"Array de opções com propriedades label e value"}}},c={args:{label:"Selecione uma opção",name:"radio-group",required:!0,options:[{label:"Opção 1",value:"option1"},{label:"Opção 2",value:"option2"},{label:"Opção 3",value:"option3"}]}},u={args:{label:"Método de pagamento",name:"payment-method",hint:"Você poderá alterar essa opção mais tarde",options:[{label:"Cartão de crédito",value:"credit-card"},{label:"Boleto bancário",value:"bank-slip"},{label:"Pix",value:"pix"}]}},m={args:{label:"Período de entrega",name:"delivery-time",error:"Selecione pelo menos uma opção",required:!0,options:[{label:"Manhã",value:"morning"},{label:"Tarde",value:"afternoon"},{label:"Noite",value:"night"}]}};var f,w,I;c.parameters={...c.parameters,docs:{...(f=c.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    label: "Selecione uma opção",
    name: "radio-group",
    required: true,
    options: [{
      label: "Opção 1",
      value: "option1"
    }, {
      label: "Opção 2",
      value: "option2"
    }, {
      label: "Opção 3",
      value: "option3"
    }]
  }
}`,...(I=(w=c.parameters)==null?void 0:w.docs)==null?void 0:I.source}}};var j,N,S;u.parameters={...u.parameters,docs:{...(j=u.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    label: "Método de pagamento",
    name: "payment-method",
    hint: "Você poderá alterar essa opção mais tarde",
    options: [{
      label: "Cartão de crédito",
      value: "credit-card"
    }, {
      label: "Boleto bancário",
      value: "bank-slip"
    }, {
      label: "Pix",
      value: "pix"
    }]
  }
}`,...(S=(N=u.parameters)==null?void 0:N.docs)==null?void 0:S.source}}};var O,q,R;m.parameters={...m.parameters,docs:{...(O=m.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    label: "Período de entrega",
    name: "delivery-time",
    error: "Selecione pelo menos uma opção",
    required: true,
    options: [{
      label: "Manhã",
      value: "morning"
    }, {
      label: "Tarde",
      value: "afternoon"
    }, {
      label: "Noite",
      value: "night"
    }]
  }
}`,...(R=(q=m.parameters)==null?void 0:q.docs)==null?void 0:R.source}}};const U=["Default","WithHint","WithError"];export{c as Default,m as WithError,u as WithHint,U as __namedExportsOrder,Q as default};
