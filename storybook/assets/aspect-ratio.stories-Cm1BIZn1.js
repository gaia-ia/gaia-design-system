var y=Object.defineProperty;var s=(t,e)=>y(t,"name",{value:e,configurable:!0});import{j as r}from"./jsx-runtime-CI4hjjks.js";import{c as R}from"./clsx-DBe7CcG5.js";import{r as b}from"./index-BTKtewIM.js";import{P as A}from"./index-CyvmFZYu.js";import"./index-CX8MsQtg.js";import"./index-Is_GtufT.js";var j="AspectRatio",v=b.forwardRef((t,e)=>{const{ratio:h=1/1,style:f,...x}=t;return r.jsx("div",{style:{position:"relative",width:"100%",paddingBottom:`${100/h}%`},"data-radix-aspect-ratio-wrapper":"",children:r.jsx(A.div,{...x,ref:e,style:{...f,position:"absolute",top:0,right:0,bottom:0,left:0}})})});v.displayName=j;var w=v;const P="_aspectRatio_pn1wr_2",E={aspectRatio:P};function i({className:t,...e}){return r.jsx(w,{"data-slot":"aspect-ratio",className:R(E.aspectRatio,t),...e})}s(i,"AspectRatio");i.__docgenInfo={description:`Keeps its content at a fixed width/height ratio. An \`img\` or \`video\`
child fills the box with \`object-fit: cover\` by default.

@component
@param {AspectRatioProps} props - Props of Radix \`AspectRatio.Root\`.
@param {number} [props.ratio=1] - Width divided by height (e.g. \`16 / 9\`).
@param {string} [props.className] - Additional CSS class names.
@returns {JSX.Element} The ratio box.

@example
<AspectRatio ratio={16 / 9}>
  <img src="/capa.jpg" alt="Capa" />
</AspectRatio>`,methods:[],displayName:"AspectRatio"};const S="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80",M={title:"Components/general/AspectRatio",component:i,tags:["autodocs"],argTypes:{ratio:{control:{type:"number",step:.1},description:"Proporção largura ÷ altura (ex.: 16 / 9 = 1,78)"}},decorators:[t=>r.jsx("div",{style:{width:400},children:r.jsx(t,{})})]},o={args:{ratio:16/9,style:{borderRadius:"var(--radius-lg)",overflow:"hidden"},children:r.jsx("img",{src:S,alt:"Foto de Drew Beamer"})}},a={render:s(()=>r.jsx("div",{style:{display:"grid",gap:16},children:[{label:"16 / 9",ratio:16/9},{label:"4 / 3",ratio:4/3},{label:"1 / 1",ratio:1}].map(({label:t,ratio:e})=>r.jsxs("div",{children:[r.jsx("span",{style:{fontSize:"var(--text-sm)"},children:t}),r.jsx(i,{ratio:e,style:{display:"grid",placeItems:"center",borderRadius:"var(--radius-lg)",background:"var(--muted)",color:"var(--muted-foreground)"},children:t})]},t))}),"render")};var n,d,p;o.parameters={...o.parameters,docs:{...(n=o.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    ratio: 16 / 9,
    style: {
      borderRadius: "var(--radius-lg)",
      overflow: "hidden"
    },
    children: <img src={IMAGE} alt="Foto de Drew Beamer" />
  }
}`,...(p=(d=o.parameters)==null?void 0:d.docs)==null?void 0:p.source}}};var c,l,m,u,g;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "grid",
    gap: 16
  }}>
      {[{
      label: "16 / 9",
      ratio: 16 / 9
    }, {
      label: "4 / 3",
      ratio: 4 / 3
    }, {
      label: "1 / 1",
      ratio: 1
    }].map(({
      label,
      ratio
    }) => <div key={label}>
          <span style={{
        fontSize: "var(--text-sm)"
      }}>{label}</span>
          <AspectRatio ratio={ratio} style={{
        display: "grid",
        placeItems: "center",
        borderRadius: "var(--radius-lg)",
        background: "var(--muted)",
        color: "var(--muted-foreground)"
      }}>
            {label}
          </AspectRatio>
        </div>)}
    </div>
}`,...(m=(l=a.parameters)==null?void 0:l.docs)==null?void 0:m.source},description:{story:"Proporções comuns lado a lado.",...(g=(u=a.parameters)==null?void 0:u.docs)==null?void 0:g.description}}};const z=["Default","Proporcoes"];export{o as Default,a as Proporcoes,z as __namedExportsOrder,M as default};
