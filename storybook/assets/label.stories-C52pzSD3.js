var I=Object.defineProperty;var d=(L,F)=>I(L,"name",{value:F,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{I as s}from"./index-ERTQl0SO.js";import{L as o}from"./index-BbmvKNWy.js";import"./index-BTKtewIM.js";import"./index-DMcmHG7z.js";import"./clsx-DBe7CcG5.js";import"./index-DnXgWLmA.js";import"./index-CX8MsQtg.js";import"./index-BKa2ZyKm.js";const N={title:"Components/inputs/Label",component:o,tags:["autodocs"],argTypes:{children:{control:"text",description:"Texto do rótulo"},htmlFor:{control:"text",description:"Id do campo associado ao rótulo"}}},a={args:{children:e.jsxs(e.Fragment,{children:[e.jsx("input",{type:"checkbox",id:"terms"}),"Aceito os termos e condições"]})}},r={render:d(()=>e.jsxs("div",{style:{display:"grid",gap:8,width:280},children:[e.jsx(o,{htmlFor:"email",children:"E-mail"}),e.jsx(s,{id:"email",type:"email",placeholder:"voce@empresa.com"})]}),"render")},t={render:d(()=>e.jsxs("div",{style:{display:"grid",gap:16,width:280},children:[e.jsxs(o,{children:[e.jsx("input",{type:"checkbox",disabled:!0}),"Campo dentro do rótulo"]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsx("input",{type:"checkbox",id:"after",disabled:!0}),e.jsx(o,{htmlFor:"after",children:"Rótulo depois do campo"})]}),e.jsxs("div",{style:{display:"grid",gap:8},children:[e.jsx(o,{htmlFor:"name",children:"Rótulo antes do campo"}),e.jsx(s,{id:"name",placeholder:"Nome",disabled:!0})]}),e.jsxs("div",{"data-disabled":"true",style:{display:"grid",gap:8},children:[e.jsx(o,{htmlFor:"group",children:"Grupo com data-disabled"}),e.jsx(s,{id:"group",placeholder:"Grupo",disabled:!0})]})]}),"render")};var i,n,l,p,c;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    children: <>
        <input type="checkbox" id="terms" />
        Aceito os termos e condições
      </>
  }
}`,...(l=(n=a.parameters)==null?void 0:n.docs)==null?void 0:l.source},description:{story:"Rótulo com um checkbox nativo dentro: clicar no texto marca o campo.",...(c=(p=a.parameters)==null?void 0:p.docs)==null?void 0:c.description}}};var m,u,h,b,g;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "grid",
    gap: 8,
    width: 280
  }}>
      <Label htmlFor="email">E-mail</Label>
      <Input id="email" type="email" placeholder="voce@empresa.com" />
    </div>
}`,...(h=(u=r.parameters)==null?void 0:u.docs)==null?void 0:h.source},description:{story:"Rótulo acima de um campo de texto, ligado por `htmlFor`.",...(g=(b=r.parameters)==null?void 0:b.docs)==null?void 0:g.description}}};var x,y,j,v,f;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "grid",
    gap: 16,
    width: 280
  }}>
      <Label>
        <input type="checkbox" disabled />
        Campo dentro do rótulo
      </Label>

      <div style={{
      display: "flex",
      alignItems: "center",
      gap: 8
    }}>
        <input type="checkbox" id="after" disabled />
        <Label htmlFor="after">Rótulo depois do campo</Label>
      </div>

      <div style={{
      display: "grid",
      gap: 8
    }}>
        <Label htmlFor="name">Rótulo antes do campo</Label>
        <Input id="name" placeholder="Nome" disabled />
      </div>

      <div data-disabled="true" style={{
      display: "grid",
      gap: 8
    }}>
        <Label htmlFor="group">Grupo com data-disabled</Label>
        <Input id="group" placeholder="Grupo" disabled />
      </div>
    </div>
}`,...(j=(y=t.parameters)==null?void 0:y.docs)==null?void 0:j.source},description:{story:'Desabilitado: o rótulo fica esmaecido quando o campo dentro dele, logo\nantes ou logo depois está desabilitado, ou quando um ancestral tem\n`data-disabled="true"`.',...(f=(v=t.parameters)==null?void 0:v.docs)==null?void 0:f.description}}};const T=["Default","ComCampo","Desabilitado"];export{r as ComCampo,a as Default,t as Desabilitado,T as __namedExportsOrder,N as default};
