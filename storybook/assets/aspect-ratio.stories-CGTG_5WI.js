var x=Object.defineProperty;var a=(e,r)=>x(e,"name",{value:r,configurable:!0});import{j as t}from"./jsx-runtime-CI4hjjks.js";import{c as y}from"./clsx-DBe7CcG5.js";import{r as R}from"./index-BTKtewIM.js";import{P as A}from"./index-DnXgWLmA.js";import"./index-CX8MsQtg.js";import"./index-BKa2ZyKm.js";var j=Object.defineProperty,w=a((e,r)=>j(e,"name",{value:r,configurable:!0}),"__name"),P=R.forwardRef(w(a(function(r,f){const{ratio:v=1/1,style:h,...b}=r;return t.jsx("div",{style:{position:"relative",width:"100%",paddingBottom:`${100/v}%`},"data-radix-aspect-ratio-wrapper":"",children:t.jsx(A.div,{...b,ref:f,style:{...h,position:"absolute",top:0,right:0,bottom:0,left:0}})})},"AspectRatio2"),"AspectRatio"));const _="_aspectRatio_pn1wr_2",S={aspectRatio:_};function i({className:e,...r}){return t.jsx(P,{"data-slot":"aspect-ratio",className:y(S.aspectRatio,e),...r})}a(i,"AspectRatio");i.__docgenInfo={description:`Keeps its content at a fixed width/height ratio. An \`img\` or \`video\`
child fills the box with \`object-fit: cover\` by default.

@component
@param {AspectRatioProps} props - Props of Radix \`AspectRatio.Root\`.
@param {number} [props.ratio=1] - Width divided by height (e.g. \`16 / 9\`).
@param {string} [props.className] - Additional CSS class names.
@returns {JSX.Element} The ratio box.

@example
<AspectRatio ratio={16 / 9}>
  <img src="/capa.jpg" alt="Capa" />
</AspectRatio>`,methods:[],displayName:"AspectRatio"};const E="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80",F={title:"Components/general/AspectRatio",component:i,tags:["autodocs"],argTypes:{ratio:{control:{type:"number",step:.1},description:"Proporção largura ÷ altura (ex.: 16 / 9 = 1,78)"}},decorators:[e=>t.jsx("div",{style:{width:400},children:t.jsx(e,{})})]},s={args:{ratio:16/9,style:{borderRadius:"var(--radius-lg)",overflow:"hidden"},children:t.jsx("img",{src:E,alt:"Foto de Drew Beamer"})}},o={render:a(()=>t.jsx("div",{style:{display:"grid",gap:16},children:[{label:"16 / 9",ratio:16/9},{label:"4 / 3",ratio:4/3},{label:"1 / 1",ratio:1}].map(({label:e,ratio:r})=>t.jsxs("div",{children:[t.jsx("span",{style:{fontSize:"var(--text-sm)"},children:e}),t.jsx(i,{ratio:r,style:{display:"grid",placeItems:"center",borderRadius:"var(--radius-lg)",background:"var(--muted)",color:"var(--muted-foreground)"},children:e})]},e))}),"render")};var n,d,p;s.parameters={...s.parameters,docs:{...(n=s.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    ratio: 16 / 9,
    style: {
      borderRadius: "var(--radius-lg)",
      overflow: "hidden"
    },
    children: <img src={IMAGE} alt="Foto de Drew Beamer" />
  }
}`,...(p=(d=s.parameters)==null?void 0:d.docs)==null?void 0:p.source}}};var c,l,m,u,g;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(m=(l=o.parameters)==null?void 0:l.docs)==null?void 0:m.source},description:{story:"Proporções comuns lado a lado.",...(g=(u=o.parameters)==null?void 0:u.docs)==null?void 0:g.description}}};const G=["Default","Proporcoes"];export{s as Default,o as Proporcoes,G as __namedExportsOrder,F as default};
