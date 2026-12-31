var u=Object.defineProperty;var r=(a,o)=>u(a,"name",{value:o,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{c as y}from"./clsx-DBe7CcG5.js";import"./index-BTKtewIM.js";const x="_skeleton_nqrt4_1",k={skeleton:x};function s({className:a,...o}){return e.jsx("div",{"data-slot":"skeleton",className:y(k.skeleton,a),...o})}r(s,"Skeleton");s.__docgenInfo={description:`Placeholder de carregamento com animação de pulso (padrão shadcn).

@component
@param {React.ComponentProps<"div">} props - Props nativas de \`<div>\`.
@param {string} [props.className] - Classes extras (tamanho, forma).
@returns {React.ReactElement} Um \`<div>\` com \`data-slot="skeleton"\`.

@example
<Skeleton style={{ width: 200, height: 20 }} />`,methods:[],displayName:"Skeleton"};const w={title:"Components/general/Skeleton",component:s,tags:["autodocs"],argTypes:{style:{control:{type:"object"},description:"Estilo customizado para o Skeleton"}}},n={args:{style:{width:"200px",height:"200px"}}},t={render:r(()=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16},children:[e.jsx(s,{style:{width:48,height:48,borderRadius:"var(--radius-full)"}}),e.jsxs("div",{style:{display:"grid",gap:8},children:[e.jsx(s,{style:{width:250,height:16}}),e.jsx(s,{style:{width:200,height:16}})]})]}),"render")};var i,d,l;n.parameters={...n.parameters,docs:{...(i=n.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    style: {
      width: "200px",
      height: "200px"
    }
  }
}`,...(l=(d=n.parameters)==null?void 0:d.docs)==null?void 0:l.source}}};var p,c,m,h,g;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    alignItems: "center",
    gap: 16
  }}>
      <Skeleton style={{
      width: 48,
      height: 48,
      borderRadius: "var(--radius-full)"
    }} />
      <div style={{
      display: "grid",
      gap: 8
    }}>
        <Skeleton style={{
        width: 250,
        height: 16
      }} />
        <Skeleton style={{
        width: 200,
        height: 16
      }} />
      </div>
    </div>
}`,...(m=(c=t.parameters)==null?void 0:c.docs)==null?void 0:m.source},description:{story:"Composição típica: avatar + duas linhas de texto.",...(g=(h=t.parameters)==null?void 0:h.docs)==null?void 0:g.description}}};const _=["Default","Card"];export{t as Card,n as Default,_ as __namedExportsOrder,w as default};
