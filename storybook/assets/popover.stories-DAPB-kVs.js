var E=Object.defineProperty;var s=(a,i)=>E(a,"name",{value:i,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{B as j}from"./index-0JKWWUE9.js";import{P,a as b,b as C}from"./index-Dq9b95qZ.js";import{I as O}from"./index-ERTQl0SO.js";import{B as A}from"./index-DMcmHG7z.js";import"./index-BTKtewIM.js";import"./clsx-DBe7CcG5.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-BKa2ZyKm.js";import"./portalContainer-G--ASSoU.js";import"./index-DnXgWLmA.js";import"./index-CX8MsQtg.js";import"./index-zmhDRtRR.js";import"./index-Dpt15Cmv.js";import"./array-C4T5nVsL.js";import"./dom-D5clMmLg.js";import"./index-wC-Dxl94.js";import"./index-CVxSsH6X.js";import"./index-Yi2WvacX.js";import"./aria-hidden-CSB5n4lA.js";import"./index-DyE7fsaP.js";import"./index-DSo5zP-6.js";import"./index-cIs0y0zf.js";import"./index-CO05WqVn.js";import"./index-7rdC2_fx.js";import"./index-ibVdZgMs.js";const I=s(({align:a="center",sideOffset:i=4,content:B="Conteúdo do popover vai aqui."})=>e.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",height:"200px"},children:e.jsxs(P,{children:[e.jsx(b,{asChild:!0,children:e.jsx(j,{children:"Abrir Popover"})}),e.jsx(C,{align:a,sideOffset:i,"aria-label":"Exemplo de popover",children:e.jsx("p",{children:B})})]})}),"PopoverExample"),te={title:"Components/general/Popover",component:I,tags:["autodocs"],argTypes:{align:{options:["start","center","end"],control:{type:"select"},description:"Alinhamento do popover em relação ao gatilho"},sideOffset:{control:{type:"number"},description:"Distância em pixels entre o gatilho e o conteúdo do popover"},content:{control:"text",description:"Conteúdo exibido dentro do popover"}}},o={args:{align:"center",sideOffset:4,content:"Conteúdo do popover vai aqui."}},t={args:{align:"start",sideOffset:4,content:"Popover alinhado ao início do gatilho."}},r={args:{align:"end",sideOffset:4,content:"Popover alinhado ao final do gatilho."}},n={render:s(()=>e.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",height:"300px"},children:e.jsxs(P,{children:[e.jsx(b,{asChild:!0,children:e.jsx(j,{children:"Editar Nome"})}),e.jsx(C,{"aria-labelledby":"edit-name-title",children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:[e.jsx(A,{variant:"label",htmlFor:"name",as:"label",id:"edit-name-title",children:"Nome"}),e.jsx(O,{id:"name",defaultValue:"Projeto exemplo"})]})})]})}),"render")};var l,p,d;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    align: "center",
    sideOffset: 4,
    content: "Conteúdo do popover vai aqui."
  }
}`,...(d=(p=o.parameters)==null?void 0:p.docs)==null?void 0:d.source}}};var m,c,g;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    align: "start",
    sideOffset: 4,
    content: "Popover alinhado ao início do gatilho."
  }
}`,...(g=(c=t.parameters)==null?void 0:c.docs)==null?void 0:g.source}}};var u,x,h;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    align: "end",
    sideOffset: 4,
    content: "Popover alinhado ao final do gatilho."
  }
}`,...(h=(x=r.parameters)==null?void 0:x.docs)==null?void 0:h.source}}};var f,v,y;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "300px"
  }}>
      <Popover>
        <PopoverTrigger asChild>
          <Button>Editar Nome</Button>
        </PopoverTrigger>
        {/* role="dialog" precisa de nome: aria-labelledby aponta para um texto do conteúdo. */}
        <PopoverContent aria-labelledby="edit-name-title">
          <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "8px"
        }}>
            <Body variant="label" htmlFor="name" as="label" id="edit-name-title">
              Nome
            </Body>
            <Input id="name" defaultValue="Projeto exemplo" />
          </div>
        </PopoverContent>
      </Popover>
    </div>
}`,...(y=(v=n.parameters)==null?void 0:v.docs)==null?void 0:y.source}}};const re=["Default","AlignStart","AlignEnd","WithForm"];export{r as AlignEnd,t as AlignStart,o as Default,n as WithForm,re as __namedExportsOrder,te as default};
