var Qe=Object.defineProperty;var o=(c,l)=>Qe(c,"name",{value:l,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{r as u}from"./index-BTKtewIM.js";import{R as We,A as $e,P as Ge,C as Le}from"./index-js8JSIdl.js";import{B as V}from"./index-DMcmHG7z.js";import{c as q}from"./clsx-DBe7CcG5.js";import{X as ze}from"./x-Djq5NFJc.js";import{C as Ye}from"./chevron-down-B8D3wiAL.js";import{C as Ke}from"./check-zsCJ3mx7.js";import"./index-Is_GtufT.js";import"./index-Dmcs-aFu.js";import"./index-CyvmFZYu.js";import"./index-CX8MsQtg.js";import"./index-eiDu6-Zx.js";import"./index-Eixs7D3d.js";import"./index-CtjSdJy4.js";import"./index-CRXplATn.js";import"./index-LmH21IaA.js";import"./index-CSIfODfP.js";import"./index-B6ywGUSK.js";import"./index-BfzjeOFm.js";import"./index-DwpnCU7Y.js";import"./createLucideIcon-BG9rLDXY.js";const Ze="_container_5gsa0_2",eo="_label_5gsa0_9",oo="_required_5gsa0_15",ao="_input_container_wrapper_5gsa0_20",to="_input_container_5gsa0_20",ro="_input_5gsa0_20",no="_input_container_error_5gsa0_51",so="_input_container_disabled_5gsa0_56",io="_input_actions_5gsa0_85",lo="_clear_button_5gsa0_93",co="_chevron_5gsa0_116",po="_chevron_open_5gsa0_122",uo="_popup_5gsa0_127",mo="_list_5gsa0_148",bo="_group_5gsa0_155",ho="_group_label_5gsa0_159",_o="_item_5gsa0_167",fo="_item_active_5gsa0_181",vo="_item_disabled_5gsa0_186",xo="_check_icon_5gsa0_195",go="_check_icon_hidden_5gsa0_202",yo="_separator_5gsa0_210",So="_empty_5gsa0_217",jo="_hint_5gsa0_225",wo="_error_5gsa0_229",Co="_chips_container_5gsa0_234",No="_chips_input_5gsa0_255",Do="_chips_container_error_5gsa0_261",ko="_chips_container_disabled_5gsa0_266",Oo="_chip_5gsa0_234",Mo="_chip_label_5gsa0_285",qo="_chip_remove_5gsa0_289",t={container:Ze,label:eo,required:oo,input_container_wrapper:ao,input_container:to,input:ro,input_container_error:no,input_container_disabled:so,input_actions:io,clear_button:lo,chevron:co,chevron_open:po,popup:uo,list:mo,group:bo,group_label:ho,item:_o,item_active:fo,item_disabled:vo,check_icon:xo,check_icon_hidden:go,separator:yo,empty:So,hint:jo,error:wo,chips_container:Co,chips_input:No,chips_container_error:Do,chips_container_disabled:ko,chip:Oo,chip_label:Mo,chip_remove:qo};function T(c){return c.length>0&&"group"in c[0]}o(T,"isGrouped");function Ue(c){return T(c)?c.flatMap(l=>l.options):c}o(Ue,"flattenOptions");const Xe=o(({label:c,id:l,error:d,hint:C,placeholder:k="Selecione uma opção",emptyText:se="Nenhuma opção encontrada",options:h,value:f,onChange:m,disabled:y=!1,required:F=!1,clearable:ie=!1,className:le,"aria-label":O})=>{var $;const[_,x]=u.useState(!1),[N,g]=u.useState(""),[b,S]=u.useState(-1),P=u.useRef(null),G=u.useRef(null),A=u.useRef(!1),L=u.useId(),B=o(r=>`${L}-opt-${r}`,"optionId"),z=C?`${l}-hint`:void 0,ce=d?`${l}-error`:void 0,K=[z,ce].filter(Boolean).join(" ")||void 0,w=(($=Ue(h).find(r=>r.value===f))==null?void 0:$.label)??"",U=f!=null,pe=_?N:w,I=u.useMemo(()=>{const r=o(i=>N.length===0||i.label.toLowerCase().includes(N.toLowerCase()),"filterFn");return T(h)?h.map(i=>({...i,options:i.options.filter(r)})).filter(i=>i.options.length>0):h.filter(r)},[h,N]),j=T(h)?I.flatMap(r=>r.options):I,ue=o(()=>{y||(g(""),S(-1),x(!0))},"handleOpen"),a=o(()=>{x(!1),g(""),S(-1)},"handleClose"),n=o(r=>{m==null||m(r),a()},"handleSelect"),s=o(r=>{var i;r.stopPropagation(),m==null||m(null),g(""),x(!1),A.current=!0,(i=P.current)==null||i.focus(),A.current=!1},"handleClear"),v=o(r=>{switch(r.key){case"ArrowDown":if(r.preventDefault(),!_){x(!0);return}S(i=>{var D;let p=i+1;for(;p<j.length&&((D=j[p])!=null&&D.disabled);)p++;return p<j.length?p:i});break;case"ArrowUp":r.preventDefault(),S(i=>{var D;let p=i-1;for(;p>=0&&((D=j[p])!=null&&D.disabled);)p--;return p>=0?p:i});break;case"Enter":r.preventDefault(),_&&b>=0&&j[b]&&!j[b].disabled?n(j[b].value):_||x(!0);break;case"Escape":a();break;case"Tab":a();break}},"handleKeyDown"),M=o((r,i=0)=>r.map((p,D)=>{const X=i+D,Je=X===b,me=f===p.value;return e.jsxs("div",{id:B(X),role:"option","aria-selected":me,"aria-disabled":p.disabled,className:q(t.item,Je&&t.item_active,p.disabled&&t.item_disabled),onMouseDown:o(H=>H.preventDefault(),"onMouseDown"),onClick:o(()=>!p.disabled&&n(p.value),"onClick"),onMouseEnter:o(()=>!p.disabled&&S(X),"onMouseEnter"),onMouseLeave:o(()=>S(H=>H===X?-1:H),"onMouseLeave"),children:[e.jsx(Ke,{size:14,className:me?t.check_icon:t.check_icon_hidden}),p.label]},String(p.value))}),"renderOptions"),de=o(()=>{if(j.length===0)return e.jsx("div",{className:t.empty,children:se});if(T(h)){let r=0;return I.map((i,p)=>{const D=M(i.options,r);return r+=i.options.length,e.jsxs(u.Fragment,{children:[p>0&&e.jsx("div",{className:t.separator}),e.jsxs("div",{className:t.group,children:[e.jsx("div",{className:t.group_label,children:i.group}),D]})]},i.group)})}return M(I)},"renderList");return e.jsxs("div",{className:q(t.container,le),children:[c&&e.jsxs(V,{as:"label",htmlFor:l,className:t.label,variant:"label",children:[c,F&&e.jsx("span",{className:t.required,"aria-hidden":"true",children:"*"})]}),e.jsxs("div",{className:t.input_container_wrapper,children:[e.jsxs(We,{open:_,onOpenChange:o(r=>{r||a()},"onOpenChange"),children:[e.jsx($e,{asChild:!0,children:e.jsxs("div",{ref:G,className:q(t.input_container,d&&t.input_container_error,y&&t.input_container_disabled),children:[e.jsx("input",{ref:P,id:l,className:t.input,value:pe,onChange:o(r=>{g(r.target.value),S(-1),_||x(!0)},"onChange"),onFocus:o(()=>{A.current||ue()},"onFocus"),onKeyDown:v,placeholder:k,disabled:y,autoComplete:"off",role:"combobox","aria-label":O,"aria-controls":`${l}-listbox`,"aria-expanded":_,"aria-haspopup":"listbox","aria-activedescendant":_&&b>=0?B(b):void 0,"aria-required":F||void 0,"aria-invalid":!!d||void 0,"aria-describedby":K,"aria-autocomplete":"list"}),e.jsxs("div",{className:t.input_actions,children:[ie&&U&&!y&&e.jsx("button",{type:"button",className:t.clear_button,onMouseDown:o(r=>r.preventDefault(),"onMouseDown"),onClick:s,"aria-label":"Limpar seleção",children:e.jsx(ze,{size:14})}),e.jsx(Ye,{size:16,className:q(t.chevron,_&&t.chevron_open)})]})]})}),e.jsx(Ge,{children:e.jsx(Le,{className:t.popup,side:"bottom",align:"start",sideOffset:4,onOpenAutoFocus:o(r=>r.preventDefault(),"onOpenAutoFocus"),onInteractOutside:o(r=>{var i;(i=G.current)!=null&&i.contains(r.target)&&r.preventDefault()},"onInteractOutside"),children:e.jsx("div",{id:`${l}-listbox`,role:"listbox","aria-label":c??k,className:t.list,onMouseDown:o(r=>r.preventDefault(),"onMouseDown"),children:de()})})})]}),C&&e.jsx(V,{id:z,variant:"caption",className:t.hint,children:C}),d&&e.jsx(V,{id:ce,variant:"caption",className:t.error,role:"alert",children:d})]})]})},"Combobox"),ne=o(({label:c,id:l,error:d,hint:C,placeholder:k="Selecione opções",emptyText:se="Nenhuma opção encontrada",options:h,value:f=[],onChange:m,disabled:y=!1,required:F=!1,className:ie,"aria-label":le})=>{const[O,_]=u.useState(!1),[x,N]=u.useState(""),[g,b]=u.useState(-1),S=u.useRef(null),P=u.useRef(null),G=u.useId(),A=o(a=>`${G}-opt-${a}`,"optionId"),L=C?`${l}-hint`:void 0,B=d?`${l}-error`:void 0,z=[L,B].filter(Boolean).join(" ")||void 0,K=Ue(h).reduce((a,n)=>(a[String(n.value)]=n.label,a),{}),W=u.useMemo(()=>{const a=o(n=>x.length===0||n.label.toLowerCase().includes(x.toLowerCase()),"filterFn");return T(h)?h.map(n=>({...n,options:n.options.filter(a)})).filter(n=>n.options.length>0):h.filter(a)},[h,x]),w=T(h)?W.flatMap(a=>a.options):W,U=o(a=>{var s;const n=f.includes(a)?f.filter(v=>v!==a):[...f,a];m==null||m(n),N(""),b(-1),(s=S.current)==null||s.focus()},"handleToggle"),pe=o((a,n)=>{n.stopPropagation(),m==null||m(f.filter(s=>s!==a))},"handleRemove"),I=o(a=>{switch(a.key){case"Backspace":x===""&&f.length>0&&(m==null||m(f.slice(0,-1)));break;case"ArrowDown":if(a.preventDefault(),!O){_(!0);return}b(n=>{var v;let s=n+1;for(;s<w.length&&((v=w[s])!=null&&v.disabled);)s++;return s<w.length?s:n});break;case"ArrowUp":a.preventDefault(),b(n=>{var v;let s=n-1;for(;s>=0&&((v=w[s])!=null&&v.disabled);)s--;return s>=0?s:n});break;case"Enter":a.preventDefault(),O&&g>=0&&w[g]&&!w[g].disabled&&U(w[g].value);break;case"Escape":_(!1),N(""),b(-1);break}},"handleKeyDown"),j=o((a,n=0)=>a.map((s,v)=>{const M=n+v,de=M===g,$=f.includes(s.value);return e.jsxs("div",{id:A(M),role:"option","aria-selected":$,"aria-disabled":s.disabled,className:q(t.item,de&&t.item_active,s.disabled&&t.item_disabled),onMouseDown:o(r=>r.preventDefault(),"onMouseDown"),onClick:o(()=>!s.disabled&&U(s.value),"onClick"),onMouseEnter:o(()=>!s.disabled&&b(M),"onMouseEnter"),onMouseLeave:o(()=>b(r=>r===M?-1:r),"onMouseLeave"),children:[e.jsx(Ke,{size:14,className:$?t.check_icon:t.check_icon_hidden}),s.label]},String(s.value))}),"renderOptions"),ue=o(()=>{if(w.length===0)return e.jsx("div",{className:t.empty,children:se});if(T(h)){let a=0;return W.map((n,s)=>{const v=j(n.options,a);return a+=n.options.length,e.jsxs(u.Fragment,{children:[s>0&&e.jsx("div",{className:t.separator}),e.jsxs("div",{className:t.group,children:[e.jsx("div",{className:t.group_label,children:n.group}),v]})]},n.group)})}return j(W)},"renderList");return e.jsxs("div",{className:q(t.container,ie),children:[c&&e.jsxs(V,{as:"label",htmlFor:l,className:t.label,variant:"label",children:[c,F&&e.jsx("span",{className:t.required,"aria-hidden":"true",children:"*"})]}),e.jsxs("div",{className:t.input_container_wrapper,children:[e.jsxs(We,{open:O,onOpenChange:o(a=>{!a&&!y&&(_(!1),N(""),b(-1))},"onOpenChange"),children:[e.jsx($e,{asChild:!0,children:e.jsxs("div",{ref:P,className:q(t.chips_container,d&&t.chips_container_error,y&&t.chips_container_disabled),onClick:o(()=>{var a;return!y&&((a=S.current)==null?void 0:a.focus())},"onClick"),children:[f.map(a=>e.jsxs("span",{className:t.chip,children:[e.jsx("span",{className:t.chip_label,children:K[String(a)]??a}),!y&&e.jsx("button",{type:"button",className:t.chip_remove,onMouseDown:o(n=>n.preventDefault(),"onMouseDown"),onClick:o(n=>pe(a,n),"onClick"),"aria-label":`Remover ${K[String(a)]}`,tabIndex:-1,children:e.jsx(ze,{size:10})})]},String(a))),e.jsx("input",{ref:S,id:l,className:t.chips_input,placeholder:f.length===0?k:void 0,value:x,onChange:o(a=>{N(a.target.value),b(-1),O||_(!0)},"onChange"),onFocus:o(()=>!y&&_(!0),"onFocus"),onKeyDown:I,disabled:y,role:"combobox","aria-label":le??c??k,"aria-controls":`${l}-listbox`,"aria-expanded":O,"aria-haspopup":"listbox","aria-activedescendant":O&&g>=0?A(g):void 0,"aria-required":F||void 0,"aria-invalid":!!d||void 0,"aria-describedby":z,"aria-autocomplete":"list",autoComplete:"off"})]})}),e.jsx(Ge,{children:e.jsx(Le,{className:t.popup,side:"bottom",align:"start",sideOffset:4,onOpenAutoFocus:o(a=>a.preventDefault(),"onOpenAutoFocus"),onInteractOutside:o(a=>{var n;(n=P.current)!=null&&n.contains(a.target)&&a.preventDefault()},"onInteractOutside"),children:e.jsx("div",{id:`${l}-listbox`,role:"listbox","aria-label":c??k,"aria-multiselectable":!0,className:t.list,onMouseDown:o(a=>a.preventDefault(),"onMouseDown"),children:ue()})})})]}),C&&e.jsx(V,{id:L,variant:"caption",className:t.hint,children:C}),d&&e.jsx(V,{id:B,variant:"caption",className:t.error,role:"alert",children:d})]})]})},"ComboboxMulti");Xe.__docgenInfo={description:`A searchable single-select combobox. The visible input field doubles as the
search box — typing filters the options that appear in the dropdown below it.

Supports label, placeholder, hint, error, disabled, clearable, and grouped options.

@component
@param {ComboboxProps} props - Props to configure the combobox.
@returns {JSX.Element} An input-driven combobox with a filtered options dropdown.

@example
<Combobox
  id="country"
  label="País"
  value={country}
  onChange={setCountry}
  options={[
    { value: "br", label: "Brasil" },
    { value: "us", label: "Estados Unidos" },
  ]}
  placeholder="Selecione um país"
  clearable
/>`,methods:[],displayName:"Combobox",props:{label:{required:!1,tsType:{name:"string"},description:""},id:{required:!0,tsType:{name:"string"},description:""},error:{required:!1,tsType:{name:"string"},description:""},hint:{required:!1,tsType:{name:"string"},description:""},placeholder:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"Selecione uma opção"',computed:!1}},searchPlaceholder:{required:!1,tsType:{name:"string"},description:""},emptyText:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"Nenhuma opção encontrada"',computed:!1}},options:{required:!0,tsType:{name:"union",raw:"ComboboxOption[] | ComboboxOptionGroup[]",elements:[{name:"Array",elements:[{name:"ComboboxOption"}],raw:"ComboboxOption[]"},{name:"Array",elements:[{name:"ComboboxOptionGroup"}],raw:"ComboboxOptionGroup[]"}]},description:""},value:{required:!1,tsType:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string | number | null) => void",signature:{arguments:[{type:{name:"union",raw:"string | number | null",elements:[{name:"string"},{name:"number"},{name:"null"}]},name:"value"}],return:{name:"void"}}},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},required:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},clearable:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""},"aria-label":{required:!1,tsType:{name:"string"},description:"Accessible name for the input when there is no visible `label`."}}};ne.__docgenInfo={description:`A searchable multi-select combobox. Selected items appear as removable chips
inside the input container. Typing in the inline input filters the dropdown options.

Press Backspace on an empty input to remove the last chip.
Supports label, placeholder, hint, error, disabled, and grouped options.

@component
@param {ComboboxMultiProps} props - Props to configure the multi-select combobox.
@returns {JSX.Element} A multi-select combobox with chip display.

@example
<ComboboxMulti
  id="tags"
  label="Tags"
  value={tags}
  onChange={setTags}
  options={[
    { value: "react", label: "React" },
    { value: "typescript", label: "TypeScript" },
  ]}
  placeholder="Adicionar tags..."
/>`,methods:[],displayName:"ComboboxMulti",props:{value:{required:!1,tsType:{name:"Array",elements:[{name:"unknown"}],raw:"(string | number)[]"},description:"",defaultValue:{value:"[]",computed:!1}},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: (string | number)[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"unknown"}],raw:"(string | number)[]"},name:"value"}],return:{name:"void"}}},description:""},placeholder:{defaultValue:{value:'"Selecione opções"',computed:!1},required:!1},emptyText:{defaultValue:{value:'"Nenhuma opção encontrada"',computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},required:{defaultValue:{value:"false",computed:!1},required:!1}},composes:["Omit"]};const oa={title:"Components/inputs/Combobox",component:Xe,tags:["autodocs"],argTypes:{label:{control:{type:"text"},description:"Rótulo exibido acima do campo"},id:{control:{type:"text"},description:"Identificador único do campo (usado para acessibilidade)"},placeholder:{control:{type:"text"},description:"Texto exibido quando nenhuma opção está selecionada"},searchPlaceholder:{control:{type:"text"},description:"Placeholder do campo de busca interno"},emptyText:{control:{type:"text"},description:"Mensagem exibida quando nenhuma opção corresponde à busca"},hint:{control:{type:"text"},description:"Texto de ajuda exibido abaixo do campo"},error:{control:{type:"text"},description:"Mensagem de erro exibida abaixo do campo"},disabled:{control:{type:"boolean"},description:"Desabilita o campo impedindo interação"},required:{control:{type:"boolean"},description:"Marca o campo como obrigatório com asterisco no rótulo"},clearable:{control:{type:"boolean"},description:"Exibe botão para limpar a seleção atual"}}},R=o((c,l)=>{const[d,C]=u.useState(l.args.value);return e.jsx(c,{args:{...l.args,value:d,onChange:o(k=>C(k??void 0),"onChange")}})},"ComboboxDecorator"),E=[{value:"option1",label:"Primeira Opção"},{value:"option2",label:"Segunda Opção"},{value:"option3",label:"Terceira Opção"},{value:"option4",label:"Quarta Opção"},{value:"option5",label:"Quinta Opção",disabled:!0}],He=[{group:"Frutas",options:[{value:"apple",label:"Maçã"},{value:"banana",label:"Banana"},{value:"cherry",label:"Cereja"}]},{group:"Legumes",options:[{value:"carrot",label:"Cenoura"},{value:"broccoli",label:"Brócolis"},{value:"spinach",label:"Espinafre",disabled:!0}]}],J={decorators:[R],args:{id:"combobox-default",label:"Selecione uma opção",options:E,placeholder:"Escolha uma opção..."}},Q={decorators:[R],args:{id:"combobox-groups",label:"Selecione um alimento",options:He,placeholder:"Escolha um alimento..."}},Y={decorators:[R],args:{id:"combobox-clearable",label:"Selecione uma opção",options:E,placeholder:"Escolha uma opção...",value:"option1",clearable:!0,hint:"Clique no × para limpar a seleção"}},Z={decorators:[R],args:{id:"combobox-error",label:"Selecione uma opção",options:E,placeholder:"Escolha uma opção...",error:"Este campo é obrigatório",required:!0}},ee={decorators:[R],args:{id:"combobox-hint",label:"Selecione uma opção",options:E,placeholder:"Escolha uma opção...",hint:"Você pode digitar para filtrar as opções"}},oe={decorators:[R],args:{id:"combobox-disabled",label:"Campo desabilitado",options:E,placeholder:"Não disponível",value:"option2",disabled:!0}},ae={render:o(()=>{const c=o(()=>{const[l,d]=u.useState([]);return e.jsx(ne,{id:"combobox-multi",label:"Selecione múltiplas opções",options:E,placeholder:"Adicionar opções...",value:l,onChange:d,hint:"Pressione Backspace para remover a última opção"})},"MultiWrapper");return e.jsx(c,{})},"render")},te={render:o(()=>{const c=o(()=>{const[l,d]=u.useState([]);return e.jsx(ne,{id:"combobox-multi-groups",label:"Selecione alimentos",options:He,placeholder:"Adicionar alimentos...",value:l,onChange:d})},"MultiGroupWrapper");return e.jsx(c,{})},"render")},re={render:o(()=>e.jsx(ne,{id:"combobox-multi-disabled",label:"Campo desabilitado",options:E,placeholder:"Não disponível",value:["option1","option3"],onChange:o(()=>{},"onChange"),disabled:!0}),"render")};var be,he,_e;J.parameters={...J.parameters,docs:{...(be=J.parameters)==null?void 0:be.docs,source:{originalSource:`{
  decorators: [ComboboxDecorator],
  args: {
    id: "combobox-default",
    label: "Selecione uma opção",
    options: mockOptions,
    placeholder: "Escolha uma opção..."
  }
}`,...(_e=(he=J.parameters)==null?void 0:he.docs)==null?void 0:_e.source}}};var fe,ve,xe;Q.parameters={...Q.parameters,docs:{...(fe=Q.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  decorators: [ComboboxDecorator],
  args: {
    id: "combobox-groups",
    label: "Selecione um alimento",
    options: groupedOptions,
    placeholder: "Escolha um alimento..."
  }
}`,...(xe=(ve=Q.parameters)==null?void 0:ve.docs)==null?void 0:xe.source}}};var ge,ye,Se;Y.parameters={...Y.parameters,docs:{...(ge=Y.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  decorators: [ComboboxDecorator],
  args: {
    id: "combobox-clearable",
    label: "Selecione uma opção",
    options: mockOptions,
    placeholder: "Escolha uma opção...",
    value: "option1",
    clearable: true,
    hint: "Clique no × para limpar a seleção"
  }
}`,...(Se=(ye=Y.parameters)==null?void 0:ye.docs)==null?void 0:Se.source}}};var je,we,Ce;Z.parameters={...Z.parameters,docs:{...(je=Z.parameters)==null?void 0:je.docs,source:{originalSource:`{
  decorators: [ComboboxDecorator],
  args: {
    id: "combobox-error",
    label: "Selecione uma opção",
    options: mockOptions,
    placeholder: "Escolha uma opção...",
    error: "Este campo é obrigatório",
    required: true
  }
}`,...(Ce=(we=Z.parameters)==null?void 0:we.docs)==null?void 0:Ce.source}}};var Ne,De,ke;ee.parameters={...ee.parameters,docs:{...(Ne=ee.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
  decorators: [ComboboxDecorator],
  args: {
    id: "combobox-hint",
    label: "Selecione uma opção",
    options: mockOptions,
    placeholder: "Escolha uma opção...",
    hint: "Você pode digitar para filtrar as opções"
  }
}`,...(ke=(De=ee.parameters)==null?void 0:De.docs)==null?void 0:ke.source}}};var Oe,Me,qe;oe.parameters={...oe.parameters,docs:{...(Oe=oe.parameters)==null?void 0:Oe.docs,source:{originalSource:`{
  decorators: [ComboboxDecorator],
  args: {
    id: "combobox-disabled",
    label: "Campo desabilitado",
    options: mockOptions,
    placeholder: "Não disponível",
    value: "option2",
    disabled: true
  }
}`,...(qe=(Me=oe.parameters)==null?void 0:Me.docs)==null?void 0:qe.source}}};var Te,Ee,Ae;ae.parameters={...ae.parameters,docs:{...(Te=ae.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  render: () => {
    const MultiWrapper = () => {
      const [value, setValue] = useState<(string | number)[]>([]);
      return <ComboboxMulti id="combobox-multi" label="Selecione múltiplas opções" options={mockOptions} placeholder="Adicionar opções..." value={value} onChange={setValue} hint="Pressione Backspace para remover a última opção" />;
    };
    return <MultiWrapper />;
  }
}`,...(Ae=(Ee=ae.parameters)==null?void 0:Ee.docs)==null?void 0:Ae.source}}};var Ie,Ve,Re;te.parameters={...te.parameters,docs:{...(Ie=te.parameters)==null?void 0:Ie.docs,source:{originalSource:`{
  render: () => {
    const MultiGroupWrapper = () => {
      const [value, setValue] = useState<(string | number)[]>([]);
      return <ComboboxMulti id="combobox-multi-groups" label="Selecione alimentos" options={groupedOptions} placeholder="Adicionar alimentos..." value={value} onChange={setValue} />;
    };
    return <MultiGroupWrapper />;
  }
}`,...(Re=(Ve=te.parameters)==null?void 0:Ve.docs)==null?void 0:Re.source}}};var Fe,Pe,Be;re.parameters={...re.parameters,docs:{...(Fe=re.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
  render: () => {
    return <ComboboxMulti id="combobox-multi-disabled" label="Campo desabilitado" options={mockOptions} placeholder="Não disponível" value={["option1", "option3"]} onChange={() => {}} disabled />;
  }
}`,...(Be=(Pe=re.parameters)==null?void 0:Pe.docs)==null?void 0:Be.source}}};const aa=["Default","WithGroups","Clearable","WithError","WithHint","Disabled","MultiSelect","MultiSelectWithGroups","MultiSelectDisabled"];export{Y as Clearable,J as Default,oe as Disabled,ae as MultiSelect,re as MultiSelectDisabled,te as MultiSelectWithGroups,Z as WithError,Q as WithGroups,ee as WithHint,aa as __namedExportsOrder,oa as default};
