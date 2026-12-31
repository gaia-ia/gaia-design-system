var W=Object.defineProperty;var p=(r,a)=>W(r,"name",{value:a,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{r as A}from"./index-BTKtewIM.js";import{B as d}from"./index-DMcmHG7z.js";import{c as k}from"./clsx-DBe7CcG5.js";const M="_container_1680x_1",P="_label_1680x_8",$="_required_1680x_14",C="_input_container_wrapper_1680x_19",T="_error_1680x_26",D="_hint_1680x_31",H="_input_container_1680x_19",F="_option_1680x_42",o={container:M,label:P,required:$,input_container_wrapper:C,error:T,hint:D,input_container:H,option:F},g=p(({label:r,error:a,hint:n,required:t,name:h,options:i,className:s})=>{const l=A.useId(),v=r?`${l}-label`:void 0,_=a?`${l}-error`:void 0,x=n?`${l}-hint`:void 0,B=[_,x].filter(Boolean).join(" ")||void 0;return e.jsxs("div",{className:k(o.container,s),"data-slot":"radio-group",role:"radiogroup","aria-labelledby":v,"aria-describedby":B,"aria-required":t||void 0,"aria-invalid":a?!0:void 0,children:[r&&e.jsxs(d,{id:v,className:o.label,variant:"label",children:[r,t&&e.jsx("span",{className:o.required,"aria-hidden":"true",children:"*"})]}),e.jsxs("div",{className:o.input_container_wrapper,children:[e.jsx("div",{className:o.input_container,children:i==null?void 0:i.map(({label:E,...b},V)=>{const y=b.id??`${l}-option-${V}`;return e.jsx("div",{className:o.option,children:e.jsxs(d,{htmlFor:y,as:"label",children:[e.jsx("input",{type:"radio","data-slot":"radio-group-item",required:t,...b,id:y,name:h}),E]})},b.value)})}),n&&e.jsx(d,{variant:"caption",className:o.hint,id:x,children:n}),a&&e.jsx(d,{variant:"caption",className:o.error,id:_,role:"alert",children:a})]})]})},"RadioInput");g.displayName="RadioInput";g.__docgenInfo={description:`A grouped radio input component that renders a labeled list of radio buttons.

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
/>`,methods:[],displayName:"RadioInput"};const J=p((r,a)=>{const[n,t]=A.useState(""),i=(Array.isArray(a.args.options)?a.args.options:[]).map(s=>({...s,checked:s.value===n,onChange:p(()=>t(s.value),"onChange")}));return e.jsx(r,{args:{...a.args,options:i}})},"RadioInputDecorator"),Q={title:"Components/inputs/RadioInput",component:g,tags:["autodocs"],decorators:[J],argTypes:{label:{control:{type:"text"},description:"Rótulo principal do grupo de opções",defaultValue:"Selecione uma opção"},name:{control:{type:"text"},description:"Nome do grupo de botões radio (importante para agrupamento)",defaultValue:"radio-group"},required:{control:{type:"boolean"},description:"Indica se o campo é obrigatório",defaultValue:!1},error:{control:{type:"text"},description:"Mensagem de erro a ser exibida abaixo do label"},hint:{control:{type:"text"},description:"Texto de dica/ajuda exibido abaixo das opções"},options:{control:"object",description:"Array de opções com propriedades label e value"}}},c={args:{label:"Selecione uma opção",name:"radio-group",required:!0,options:[{label:"Opção 1",value:"option1"},{label:"Opção 2",value:"option2"},{label:"Opção 3",value:"option3"}]}},u={args:{label:"Método de pagamento",name:"payment-method",hint:"Você poderá alterar essa opção mais tarde",options:[{label:"Cartão de crédito",value:"credit-card"},{label:"Boleto bancário",value:"bank-slip"},{label:"Pix",value:"pix"}]}},m={args:{label:"Período de entrega",name:"delivery-time",error:"Selecione pelo menos uma opção",required:!0,options:[{label:"Manhã",value:"morning"},{label:"Tarde",value:"afternoon"},{label:"Noite",value:"night"}]}};var f,I,j;c.parameters={...c.parameters,docs:{...(f=c.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(j=(I=c.parameters)==null?void 0:I.docs)==null?void 0:j.source}}};var N,S,O;u.parameters={...u.parameters,docs:{...(N=u.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(O=(S=u.parameters)==null?void 0:S.docs)==null?void 0:O.source}}};var q,w,R;m.parameters={...m.parameters,docs:{...(q=m.parameters)==null?void 0:q.docs,source:{originalSource:`{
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
}`,...(R=(w=m.parameters)==null?void 0:w.docs)==null?void 0:R.source}}};const U=["Default","WithHint","WithError"];export{c as Default,m as WithError,u as WithHint,U as __namedExportsOrder,Q as default};
