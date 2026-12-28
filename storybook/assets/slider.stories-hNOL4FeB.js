var Me=Object.defineProperty;var c=(e,t)=>Me(e,"name",{value:t,configurable:!0});import{j as p}from"./jsx-runtime-CI4hjjks.js";import{r as u}from"./index-BTKtewIM.js";import{c as je}from"./clsx-DBe7CcG5.js";import{c as pe}from"./index-C-B-Il2g.js";import{c as E}from"./index-DkaQ5Psy.js";import{u as A}from"./index-Is_GtufT.js";import{c as Ie}from"./index-Dmcs-aFu.js";import{u as ke}from"./index-DwpnCU7Y.js";import{u as Te}from"./index-8tXnoqaU.js";import{u as Ne}from"./index-Bfhmg5QY.js";import{u as Ke}from"./index-B6ywGUSK.js";import{P as T}from"./index-CyvmFZYu.js";import{c as Be}from"./index-CgpUccZ1.js";import"./index-LmH21IaA.js";import"./index-CX8MsQtg.js";var fe=["PageUp","PageDown"],ge=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"],he={"from-left":["Home","PageDown","ArrowDown","ArrowLeft"],"from-right":["Home","PageDown","ArrowDown","ArrowRight"],"from-bottom":["Home","PageDown","ArrowDown","ArrowLeft"],"from-top":["Home","PageDown","ArrowUp","ArrowLeft"]},M="Slider",[Y,ze,He]=Be(M),[be,Ct]=Ie(M,[He]),[Fe,O]=be(M),Se=u.forwardRef((e,t)=>{const{name:n,min:r=0,max:a=100,step:i=1,orientation:o="horizontal",disabled:s=!1,minStepsBetweenThumbs:m=0,defaultValue:g=[r],value:f,onValueChange:l=c(()=>{},"onValueChange"),onValueCommit:d=c(()=>{},"onValueCommit"),inverted:x=!1,form:R,...v}=e,b=u.useRef(new Set),h=u.useRef(0),y=o==="horizontal"?Oe:Ue,[S=[],j]=ke({prop:f,defaultProp:g,onChange:c(w=>{var C;(C=[...b.current][h.current])==null||C.focus(),l(w)},"onChange")}),U=u.useRef(S);function $(w){const V=qe(S,w);I(w,V)}c($,"handleSlideStart");function Ee(w){I(w,h.current)}c(Ee,"handleSlideMove");function Ae(){const w=U.current[h.current];S[h.current]!==w&&d(S)}c(Ae,"handleSlideEnd");function I(w,V,{commit:C}={commit:!1}){const G=Qe(i),L=Ze(Math.round((w-r)/i)*i+r,G),k=pe(L,[r,a]);j((D=[])=>{const P=Ye(D,k,V);if(Je(P,m*i)){h.current=P.indexOf(k);const J=String(P)!==String(D);return J&&C&&d(P),J?P:D}else return D})}return c(I,"updateValues"),p.jsx(Fe,{scope:e.__scopeSlider,name:n,disabled:s,min:r,max:a,valueIndexToChangeRef:h,thumbs:b.current,values:S,orientation:o,form:R,children:p.jsx(Y.Provider,{scope:e.__scopeSlider,children:p.jsx(Y.Slot,{scope:e.__scopeSlider,children:p.jsx(y,{"aria-disabled":s,"data-disabled":s?"":void 0,...v,ref:t,onPointerDown:E(v.onPointerDown,()=>{s||(U.current=S)}),min:r,max:a,inverted:x,onSlideStart:s?void 0:$,onSlideMove:s?void 0:Ee,onSlideEnd:s?void 0:Ae,onHomeKeyDown:c(()=>!s&&I(r,0,{commit:!0}),"onHomeKeyDown"),onEndKeyDown:c(()=>!s&&I(a,S.length-1,{commit:!0}),"onEndKeyDown"),onStepKeyDown:c(({event:w,direction:V})=>{if(!s){const L=fe.includes(w.key)||w.shiftKey&&ge.includes(w.key)?10:1,k=h.current,D=S[k],P=i*L*V;I(D+P,k,{commit:!0})}},"onStepKeyDown")})})})})});Se.displayName=M;var[ve,xe]=be(M,{startEdge:"left",endEdge:"right",size:"width",direction:1}),Oe=u.forwardRef((e,t)=>{const{min:n,max:r,dir:a,inverted:i,onSlideStart:o,onSlideMove:s,onSlideEnd:m,onStepKeyDown:g,...f}=e,[l,d]=u.useState(null),x=A(t,y=>d(y)),R=u.useRef(void 0),v=Te(a),b=v==="ltr",h=b&&!i||!b&&i;function _(y){const S=R.current||l.getBoundingClientRect(),j=[0,S.width],$=X(j,h?[n,r]:[r,n]);return R.current=S,$(y-S.left)}return c(_,"getValueFromPointer"),p.jsx(ve,{scope:e.__scopeSlider,startEdge:h?"left":"right",endEdge:h?"right":"left",direction:h?1:-1,size:"width",children:p.jsx(ye,{dir:v,"data-orientation":"horizontal",...f,ref:x,style:{...f.style,"--radix-slider-thumb-transform":"translateX(-50%)"},onSlideStart:c(y=>{const S=_(y.clientX);o==null||o(S)},"onSlideStart"),onSlideMove:c(y=>{const S=_(y.clientX);s==null||s(S)},"onSlideMove"),onSlideEnd:c(()=>{R.current=void 0,m==null||m()},"onSlideEnd"),onStepKeyDown:c(y=>{const j=he[h?"from-left":"from-right"].includes(y.key);g==null||g({event:y,direction:j?-1:1})},"onStepKeyDown")})})}),Ue=u.forwardRef((e,t)=>{const{min:n,max:r,inverted:a,onSlideStart:i,onSlideMove:o,onSlideEnd:s,onStepKeyDown:m,...g}=e,f=u.useRef(null),l=A(t,f),d=u.useRef(void 0),x=!a;function R(v){const b=d.current||f.current.getBoundingClientRect(),h=[0,b.height],y=X(h,x?[r,n]:[n,r]);return d.current=b,y(v-b.top)}return c(R,"getValueFromPointer"),p.jsx(ve,{scope:e.__scopeSlider,startEdge:x?"bottom":"top",endEdge:x?"top":"bottom",size:"height",direction:x?1:-1,children:p.jsx(ye,{"data-orientation":"vertical",...g,ref:l,style:{...g.style,"--radix-slider-thumb-transform":"translateY(50%)"},onSlideStart:c(v=>{const b=R(v.clientY);i==null||i(b)},"onSlideStart"),onSlideMove:c(v=>{const b=R(v.clientY);o==null||o(b)},"onSlideMove"),onSlideEnd:c(()=>{d.current=void 0,s==null||s()},"onSlideEnd"),onStepKeyDown:c(v=>{const h=he[x?"from-bottom":"from-top"].includes(v.key);m==null||m({event:v,direction:h?-1:1})},"onStepKeyDown")})})}),ye=u.forwardRef((e,t)=>{const{__scopeSlider:n,onSlideStart:r,onSlideMove:a,onSlideEnd:i,onHomeKeyDown:o,onEndKeyDown:s,onStepKeyDown:m,...g}=e,f=O(M,n);return p.jsx(T.span,{...g,ref:t,onKeyDown:E(e.onKeyDown,l=>{l.key==="Home"?(o(l),l.preventDefault()):l.key==="End"?(s(l),l.preventDefault()):fe.concat(ge).includes(l.key)&&(m(l),l.preventDefault())}),onPointerDown:E(e.onPointerDown,l=>{const d=l.target;d.setPointerCapture(l.pointerId),l.preventDefault(),f.thumbs.has(d)?d.focus():r(l)}),onPointerMove:E(e.onPointerMove,l=>{l.target.hasPointerCapture(l.pointerId)&&a(l)}),onPointerUp:E(e.onPointerUp,l=>{const d=l.target;d.hasPointerCapture(l.pointerId)&&(d.releasePointerCapture(l.pointerId),i(l))})})}),we="SliderTrack",Re=u.forwardRef((e,t)=>{const{__scopeSlider:n,...r}=e,a=O(we,n);return p.jsx(T.span,{"data-disabled":a.disabled?"":void 0,"data-orientation":a.orientation,...r,ref:t})});Re.displayName=we;var W="SliderRange",Ve=u.forwardRef((e,t)=>{const{__scopeSlider:n,...r}=e,a=O(W,n),i=xe(W,n),o=u.useRef(null),s=A(t,o),m=a.values.length,g=a.values.map(d=>Ce(d,a.min,a.max)),f=m>1?Math.min(...g):0,l=100-Math.max(...g);return p.jsx(T.span,{"data-orientation":a.orientation,"data-disabled":a.disabled?"":void 0,...r,ref:s,style:{...e.style,[i.startEdge]:f+"%",[i.endEdge]:l+"%"}})});Ve.displayName=W;var q="SliderThumb",Pe=u.forwardRef((e,t)=>{const n=ze(e.__scopeSlider),[r,a]=u.useState(null),i=A(t,s=>a(s)),o=u.useMemo(()=>r?n().findIndex(s=>s.ref.current===r):-1,[n,r]);return p.jsx($e,{...e,ref:i,index:o})}),$e=u.forwardRef((e,t)=>{const{__scopeSlider:n,index:r,name:a,...i}=e,o=O(q,n),s=xe(q,n),[m,g]=u.useState(null),f=A(t,_=>g(_)),l=m?o.form||!!m.closest("form"):!0,d=Ke(m),x=o.values[r],R=x===void 0?0:Ce(x,o.min,o.max),v=We(r,o.values.length),b=d==null?void 0:d[s.size],h=b?Xe(b,R,s.direction):0;return u.useEffect(()=>{if(m)return o.thumbs.add(m),()=>{o.thumbs.delete(m)}},[m,o.thumbs]),p.jsxs("span",{style:{transform:"var(--radix-slider-thumb-transform)",position:"absolute",[s.startEdge]:`calc(${R}% + ${h}px)`},children:[p.jsx(Y.ItemSlot,{scope:e.__scopeSlider,children:p.jsx(T.span,{role:"slider","aria-label":e["aria-label"]||v,"aria-valuemin":o.min,"aria-valuenow":x,"aria-valuemax":o.max,"aria-orientation":o.orientation,"data-orientation":o.orientation,"data-disabled":o.disabled?"":void 0,tabIndex:o.disabled?void 0:0,...i,ref:f,style:x===void 0?{display:"none"}:e.style,onFocus:E(e.onFocus,()=>{o.valueIndexToChangeRef.current=r})})}),l&&p.jsx(_e,{name:a??(o.name?o.name+(o.values.length>1?"[]":""):void 0),form:o.form,value:x},r)]})});Pe.displayName=q;var Le="RadioBubbleInput",_e=u.forwardRef(({__scopeSlider:e,value:t,...n},r)=>{const a=u.useRef(null),i=A(a,r),o=Ne(t);return u.useEffect(()=>{const s=a.current;if(!s)return;const m=window.HTMLInputElement.prototype,f=Object.getOwnPropertyDescriptor(m,"value").set;if(o!==t&&f){const l=new Event("input",{bubbles:!0});f.call(s,t),s.dispatchEvent(l)}},[o,t]),p.jsx(T.input,{style:{display:"none"},...n,ref:i,defaultValue:t})});_e.displayName=Le;function Ye(e=[],t,n){const r=[...e];return r[n]=t,r.sort((a,i)=>a-i)}c(Ye,"getNextSortedValues");function Ce(e,t,n){const i=100/(n-t)*(e-t);return pe(i,[0,100])}c(Ce,"convertValueToPercentage");function We(e,t){return t>2?`Value ${e+1} of ${t}`:t===2?["Minimum","Maximum"][e]:void 0}c(We,"getLabel");function qe(e,t){if(e.length===1)return 0;const n=e.map(a=>Math.abs(a-t)),r=Math.min(...n);return n.indexOf(r)}c(qe,"getClosestValueIndex");function Xe(e,t,n){const r=e/2,i=X([0,50],[0,r]);return(r-i(t)*n)*n}c(Xe,"getThumbInBoundsOffset");function Ge(e){return e.slice(0,-1).map((t,n)=>e[n+1]-t)}c(Ge,"getStepsBetweenValues");function Je(e,t){if(t>0){const n=Ge(e);return Math.min(...n)>=t}return!0}c(Je,"hasMinStepsBetweenValues");function X(e,t){return n=>{if(e[0]===e[1]||t[0]===t[1])return t[0];const r=(t[1]-t[0])/(e[1]-e[0]);return t[0]+r*(n-e[0])}}c(X,"linearScale");function Qe(e){return(String(e).split(".")[1]||"").length}c(Qe,"getDecimalCount");function Ze(e,t){const n=Math.pow(10,t);return Math.round(e*n)/n}c(Ze,"roundValue");var et=Se,tt=Re,rt=Ve,nt=Pe;const ot="_root_133u3_2",at="_track_133u3_23",st="_range_133u3_42",it="_thumb_133u3_57",N={root:ot,track:at,range:st,thumb:it};function De({className:e,defaultValue:t,value:n,min:r=0,max:a=100,thumbLabels:i,"aria-label":o,"aria-labelledby":s,...m}){const g=(n??t??[r]).length,f=g>1;return p.jsxs(et,{"data-slot":"slider",defaultValue:t,value:n,min:r,max:a,className:je(N.root,e),role:f&&(o||s)?"group":void 0,"aria-label":f?o:void 0,"aria-labelledby":f?s:void 0,...m,children:[p.jsx(tt,{"data-slot":"slider-track",className:N.track,children:p.jsx(rt,{"data-slot":"slider-range",className:N.range})}),Array.from({length:g},(l,d)=>p.jsx(nt,{"data-slot":"slider-thumb",className:N.thumb,"aria-label":(i==null?void 0:i[d])??(f?void 0:o),"aria-labelledby":f||i!=null&&i[d]?void 0:s},d))]})}c(De,"Slider");De.__docgenInfo={description:`A styled wrapper around {@link https://www.radix-ui.com/primitives/docs/components/slider | Radix UI Slider}
that supports single-thumb and range modes via CSS Modules and design tokens.

@component
@param className - Additional class names applied to the root element.
@param defaultValue - Uncontrolled initial value(s). Single thumb: \`[50]\`. Range: \`[25, 75]\`.
@param value - Controlled value(s).
@param min - Minimum value. Defaults to \`0\`.
@param max - Maximum value. Defaults to \`100\`.
@param thumbLabels - Accessible name for each thumb, by index (e.g. \`["Preço mínimo", "Preço máximo"]\`).
@param aria-label - Accessible name. Single thumb: applied to the thumb. Range: names the
slider group, and thumbs fall back to \`thumbLabels\` or Radix's "Minimum"/"Maximum".
Every slider needs a name: pass \`aria-label\`, \`aria-labelledby\` or \`thumbLabels\`.
@returns A horizontal or vertical slider with one or more draggable thumbs.

@example
// Single thumb (uncontrolled)
<Slider aria-label="Volume" defaultValue={[50]} />

@example
// Range (two thumbs, controlled)
const [range, setRange] = useState([20, 80]);
<Slider
  aria-label="Faixa de preço"
  thumbLabels={["Preço mínimo", "Preço máximo"]}
  value={range}
  onValueChange={setRange}
/>

@example
// Vertical
<Slider aria-label="Volume" orientation="vertical" defaultValue={[40]} />`,methods:[],displayName:"Slider",props:{thumbLabels:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:"Accessible name for each thumb, by index. Takes precedence over\n`aria-label`/`aria-labelledby` for that thumb."},min:{defaultValue:{value:"0",computed:!1},required:!1},max:{defaultValue:{value:"100",computed:!1},required:!1}}};const lt="_panel_67dcp_7",ct={panel:lt},dt=c((e,t)=>{const[n,r]=u.useState(t.args.value??[50]),a={...t.args,value:n,onValueChange:r};return p.jsx("div",{className:ct.panel,children:p.jsx(e,{args:a})})},"ThemeDecorator"),Dt={title:"Components/inputs/Slider",component:De,tags:["autodocs"],decorators:[dt],argTypes:{value:{control:!1,description:"Valor(es) controlado(s) do slider"},defaultValue:{control:!1,description:"Valor(es) inicial(is) não controlado(s)"},min:{control:{type:"number"},description:"Valor mínimo do slider"},max:{control:{type:"number"},description:"Valor máximo do slider"},step:{control:{type:"number"},description:"Incremento entre valores"},orientation:{options:["horizontal","vertical"],control:{type:"select"},description:"Orientação do slider"},disabled:{control:"boolean",description:"Se o slider está desabilitado"},"aria-label":{control:"text",description:"Nome acessível. Um thumb: vai no thumb. Range: nomeia o grupo; cada thumb usa thumbLabels ou o padrão do Radix."},thumbLabels:{control:"object",description:"Nome acessível de cada thumb, por índice"}}},K={args:{"aria-label":"Volume",value:[50],min:0,max:100}},B={decorators:[(e,t)=>{const[n,r]=u.useState([25,75]),a={...t.args,value:n,onValueChange:r};return p.jsx(e,{args:a})}],args:{"aria-label":"Faixa de preço",thumbLabels:["Preço mínimo","Preço máximo"],value:[25,75],min:0,max:100}},z={decorators:[(e,t)=>{const[n,r]=u.useState([40]),a={...t.args,value:n,onValueChange:r,orientation:"vertical"};return p.jsx(e,{args:a})}],args:{"aria-label":"Volume",value:[40],orientation:"vertical",min:0,max:100}},H={args:{"aria-label":"Volume",value:[50],min:0,max:100,step:10}},F={args:{"aria-label":"Volume",value:[60],disabled:!0}};var Q,Z,ee;K.parameters={...K.parameters,docs:{...(Q=K.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    "aria-label": "Volume",
    value: [50],
    min: 0,
    max: 100
  }
}`,...(ee=(Z=K.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var te,re,ne;B.parameters={...B.parameters,docs:{...(te=B.parameters)==null?void 0:te.docs,source:{originalSource:`{
  decorators: [(Story: StoryFn, context: StoryContext) => {
    const [value, setValue] = useState<number[]>([25, 75]);
    const sharedArgs = {
      ...context.args,
      value,
      onValueChange: setValue
    };
    return <Story args={sharedArgs} />;
  }],
  args: {
    "aria-label": "Faixa de preço",
    thumbLabels: ["Preço mínimo", "Preço máximo"],
    value: [25, 75],
    min: 0,
    max: 100
  }
}`,...(ne=(re=B.parameters)==null?void 0:re.docs)==null?void 0:ne.source}}};var oe,ae,se;z.parameters={...z.parameters,docs:{...(oe=z.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  decorators: [(Story: StoryFn, context: StoryContext) => {
    const [value, setValue] = useState<number[]>([40]);
    const sharedArgs = {
      ...context.args,
      value,
      onValueChange: setValue,
      orientation: "vertical" as const
    };
    return <Story args={sharedArgs} />;
  }],
  args: {
    "aria-label": "Volume",
    value: [40],
    orientation: "vertical",
    min: 0,
    max: 100
  }
}`,...(se=(ae=z.parameters)==null?void 0:ae.docs)==null?void 0:se.source}}};var ie,le,ce;H.parameters={...H.parameters,docs:{...(ie=H.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  args: {
    "aria-label": "Volume",
    value: [50],
    min: 0,
    max: 100,
    step: 10
  }
}`,...(ce=(le=H.parameters)==null?void 0:le.docs)==null?void 0:ce.source}}};var de,ue,me;F.parameters={...F.parameters,docs:{...(de=F.parameters)==null?void 0:de.docs,source:{originalSource:`{
  args: {
    "aria-label": "Volume",
    value: [60],
    disabled: true
  }
}`,...(me=(ue=F.parameters)==null?void 0:ue.docs)==null?void 0:me.source}}};const Et=["Default","Range","Vertical","WithStep","Disabled"];export{K as Default,F as Disabled,B as Range,z as Vertical,H as WithStep,Et as __namedExportsOrder,Dt as default};
