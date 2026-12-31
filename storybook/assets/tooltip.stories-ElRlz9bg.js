var b=Object.defineProperty;var i=(t,B)=>b(t,"name",{value:B,configurable:!0});import{j as o}from"./jsx-runtime-CI4hjjks.js";import{B as a}from"./index-0JKWWUE9.js";import{T as n,a as p,b as l,c as P}from"./index-BlgNZSTz.js";import{P as A}from"./plus-BMaMLS0j.js";import"./index-BTKtewIM.js";import"./clsx-DBe7CcG5.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-BKa2ZyKm.js";import"./portalContainer-G--ASSoU.js";import"./index-DnXgWLmA.js";import"./index-CX8MsQtg.js";import"./index-zmhDRtRR.js";import"./index-Dpt15Cmv.js";import"./array-C4T5nVsL.js";import"./dom-D5clMmLg.js";import"./index-CVxSsH6X.js";import"./index-Yi2WvacX.js";import"./index-DyE7fsaP.js";import"./index-DSo5zP-6.js";import"./index-cIs0y0zf.js";import"./index-CO05WqVn.js";import"./index-7rdC2_fx.js";import"./index-ibVdZgMs.js";const Y={title:"Components/general/Tooltip",component:n,tags:["autodocs"],argTypes:{side:{options:["top","right","bottom","left"],control:{type:"select"},description:"Lado do gatilho em que a dica aparece"},sideOffset:{control:{type:"number"},description:"Distância (px) entre a dica e o gatilho"},children:{control:{type:"text"},description:"Texto da dica"}},args:{side:"top",sideOffset:4,children:"Adicionar à biblioteca"},decorators:[t=>o.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",height:120},children:o.jsx(t,{})})]},s={render:i(t=>o.jsxs(p,{children:[o.jsx(l,{asChild:!0,children:o.jsx(a,{variant:"outline",children:"Passe o mouse"})}),o.jsx(n,{...t})]}),"render")},e={render:i(t=>o.jsxs(p,{children:[o.jsx(l,{asChild:!0,children:o.jsx(a,{variant:"ghost",size:"icon","aria-label":"Adicionar",children:o.jsx(A,{})})}),o.jsx(n,{...t,children:"Adicionar"})]}),"render")},r={render:i(()=>o.jsx(P,{children:o.jsx("div",{style:{display:"flex",gap:8},children:["top","right","bottom","left"].map(t=>o.jsxs(p,{children:[o.jsx(l,{asChild:!0,children:o.jsx(a,{variant:"outline",children:t})}),o.jsxs(n,{side:t,children:["Dica em ",t]})]},t))})}),"render")};var d,c,m;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: args => <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Passe o mouse</Button>
      </TooltipTrigger>
      <TooltipContent {...args} />
    </Tooltip>
}`,...(m=(c=s.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};var u,g,T,h,x;e.parameters={...e.parameters,docs:{...(u=e.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: args => <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Adicionar">
          <Plus />
        </Button>
      </TooltipTrigger>
      <TooltipContent {...args}>Adicionar</TooltipContent>
    </Tooltip>
}`,...(T=(g=e.parameters)==null?void 0:g.docs)==null?void 0:T.source},description:{story:"Botão só com ícone: a dica repete o nome acessível.",...(x=(h=e.parameters)==null?void 0:h.docs)==null?void 0:x.description}}};var j,f,v,y,C;r.parameters={...r.parameters,docs:{...(j=r.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => <TooltipProvider>
      <div style={{
      display: "flex",
      gap: 8
    }}>
        {(["top", "right", "bottom", "left"] as const).map(side => <Tooltip key={side}>
            <TooltipTrigger asChild>
              <Button variant="outline">{side}</Button>
            </TooltipTrigger>
            <TooltipContent side={side}>Dica em {side}</TooltipContent>
          </Tooltip>)}
      </div>
    </TooltipProvider>
}`,...(v=(f=r.parameters)==null?void 0:f.docs)==null?void 0:v.source},description:{story:"Os quatro lados, com um provider compartilhado.",...(C=(y=r.parameters)==null?void 0:y.docs)==null?void 0:C.description}}};const Z=["Default","IconButton","Sides"];export{s as Default,e as IconButton,r as Sides,Z as __namedExportsOrder,Y as default};
