var p=Object.defineProperty;var n=(e,t)=>p(e,"name",{value:t,configurable:!0});import{j as a}from"./jsx-runtime-CI4hjjks.js";import{c as s}from"./clsx-DBe7CcG5.js";import{C as l}from"./chevron-down-B8D3wiAL.js";const r="_wrapper_16ir2_1",c="_select_16ir2_11",u="_option_16ir2_62",d="_icon_16ir2_67",o={wrapper:r,select:c,option:u,icon:d};function m({className:e,size:t="default",...i}){return a.jsxs("div",{className:o.wrapper,"data-slot":"native-select-wrapper",children:[a.jsx("select",{"data-slot":"native-select","data-size":t,className:s(o.select,e),...i}),a.jsx(l,{className:o.icon,"aria-hidden":"true","data-slot":"native-select-icon"})]})}n(m,"NativeSelect");function v({className:e,...t}){return a.jsx("option",{"data-slot":"native-select-option",className:s(o.option,e),...t})}n(v,"NativeSelectOption");function N({className:e,...t}){return a.jsx("optgroup",{"data-slot":"native-select-optgroup",className:s(o.option,e),...t})}n(N,"NativeSelectOptGroup");m.__docgenInfo={description:`\`<select>\` nativo com o visual dos campos do DS. Bom para formulários
simples e mobile, onde o seletor do sistema é a melhor experiência.
Segue a API do \`NativeSelect\` do shadcn/ui.

@component
@param {NativeSelectProps} props - Props nativas de \`<select>\`.
@param {"default" | "sm"} [props.size="default"] - Altura do campo.
@param {string} [props.className] - Classes adicionais no \`<select>\`.
@returns {React.ReactElement} O select.

@example
<NativeSelect defaultValue="">
  <NativeSelectOption value="" disabled>Selecione</NativeSelectOption>
  <NativeSelectOption value="sp">São Paulo</NativeSelectOption>
</NativeSelect>`,methods:[],displayName:"NativeSelect",props:{size:{required:!1,tsType:{name:"union",raw:'"default" | "sm"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"sm"'}]},description:"Altura do campo: `default` (36px) ou `sm` (32px).",defaultValue:{value:'"default"',computed:!1}}}};N.__docgenInfo={description:`Grupo de opções de um \`NativeSelect\`.

@component
@param {NativeSelectOptGroupProps} props - Props nativas de \`<optgroup>\`.
@param {string} props.label - Título do grupo.
@returns {React.ReactElement} O grupo.

@example
<NativeSelectOptGroup label="Sudeste">
  <NativeSelectOption value="sp">São Paulo</NativeSelectOption>
</NativeSelectOptGroup>`,methods:[],displayName:"NativeSelectOptGroup"};v.__docgenInfo={description:`Opção de um \`NativeSelect\`.

@component
@param {NativeSelectOptionProps} props - Props nativas de \`<option>\`.
@returns {React.ReactElement} A opção.

@example
<NativeSelectOption value="rj">Rio de Janeiro</NativeSelectOption>`,methods:[],displayName:"NativeSelectOption"};export{m as N,v as a,N as b};
