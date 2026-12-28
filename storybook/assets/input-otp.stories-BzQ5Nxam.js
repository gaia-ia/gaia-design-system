var it=Object.defineProperty;var i=(e,t)=>it(e,"name",{value:t,configurable:!0});import{j as a}from"./jsx-runtime-CI4hjjks.js";import{r}from"./index-BTKtewIM.js";import{c as K}from"./clsx-DBe7CcG5.js";import{M as ut}from"./minus-BlmdWnVe.js";import"./createLucideIcon-BG9rLDXY.js";var ct=Object.defineProperty,pt=Object.defineProperties,dt=Object.getOwnPropertyDescriptors,le=Object.getOwnPropertySymbols,Qe=Object.prototype.hasOwnProperty,Ue=Object.prototype.propertyIsEnumerable,Ce=i((e,t,n)=>t in e?ct(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,"Et"),mt=i((e,t)=>{for(var n in t||(t={}))Qe.call(t,n)&&Ce(e,n,t[n]);if(le)for(var n of le(t))Ue.call(t,n)&&Ce(e,n,t[n]);return e},"bt"),gt=i((e,t)=>pt(e,dt(t)),"Pt"),ft=i((e,t)=>{var n={};for(var p in e)Qe.call(e,p)&&t.indexOf(p)<0&&(n[p]=e[p]);if(e!=null&&le)for(var p of le(e))t.indexOf(p)<0&&Ue.call(e,p)&&(n[p]=e[p]);return n},"wt");function ht(e){let t=setTimeout(e,0),n=setTimeout(e,10),p=setTimeout(e,50);return[t,n,p]}i(ht,"_t");function xt(e){let t=r.useRef();return r.useEffect(()=>{t.current=e}),t.current}i(xt,"Tt");var vt=18,he=40,Pt=`${he}px`;function we(e){let t=e.getBoundingClientRect().right,n=e;for(;n;){if(getComputedStyle(n).overflowX!=="visible")return n.getBoundingClientRect().left+n.clientLeft+n.clientWidth-t;n=n.parentElement}return document.documentElement.clientWidth-t}i(we,"Ct");var St=["[data-lastpass-icon-root]","com-1password-button","[data-dashlanecreated]",'[style$="2147483647 !important;"]'].join(",");function It({containerRef:e,inputRef:t,pushPasswordManagerStrategy:n,isFocused:p}){let[T,m]=r.useState(!1),[R,E]=r.useState(!1),[j,q]=r.useState(!1),X=r.useMemo(()=>n==="none"?!1:(n==="increase-width"||n==="experimental-no-flickering")&&T&&R,[T,R,n]),W=r.useCallback(()=>{let h=e.current,y=t.current;if(!h||!y||j||n==="none")return;let S=h,F=S.getBoundingClientRect().left+S.offsetWidth,D=S.getBoundingClientRect().top+S.offsetHeight/2,Z=F-vt,c=D;document.querySelectorAll(St).length===0&&document.elementFromPoint(Z,c)===h||(E(we(h)>=he),m(!0),q(!0))},[e,t,j,n]);return r.useEffect(()=>{let h=e.current;if(!h||n==="none")return;function y(){E(we(h)>=he)}i(y,"S"),y();let S=setInterval(y,1e3);return()=>{clearInterval(S)}},[e,n]),r.useEffect(()=>{let h=p||document.activeElement===t.current;if(n==="none"||!h)return;let y=setTimeout(W,0),S=setTimeout(W,2e3),F=setTimeout(W,5e3),D=setTimeout(()=>{q(!0)},6e3);return()=>{clearTimeout(y),clearTimeout(S),clearTimeout(F),clearTimeout(D)}},[t,p,n,W]),{hasPWMBadge:T,willPushPWMBadge:X,PWM_BADGE_SPACE_WIDTH:Pt}}i(It,"Mt");var Je=r.createContext({}),Ke=r.forwardRef((e,t)=>{var n=e,{value:p,onChange:T,maxLength:m,textAlign:R="left",pattern:E,placeholder:j,inputMode:q="numeric",onComplete:X,pushPasswordManagerStrategy:W="increase-width",pasteTransformer:h,containerClassName:y,noScriptCSSFallback:S=Ot,nonce:F,render:D,children:Z}=n,c=ft(n,["value","onChange","maxLength","textAlign","pattern","placeholder","inputMode","onComplete","pushPasswordManagerStrategy","pasteTransformer","containerClassName","noScriptCSSFallback","nonce","render","children"]),ce,xe,ve,Pe,Se;let[Ze,et]=r.useState(typeof c.defaultValue=="string"?c.defaultValue:""),d=p??Ze,M=xt(d),z=r.useCallback(s=>{T==null||T(s),et(s)},[T]),O=r.useMemo(()=>E?typeof E=="string"?new RegExp(E):E:null,[E]),g=r.useRef(null),pe=r.useRef(null),de=r.useRef({value:d,onChange:z,isIOS:typeof window<"u"&&((xe=(ce=window==null?void 0:window.CSS)==null?void 0:ce.supports)==null?void 0:xe.call(ce,"-webkit-touch-callout","none"))}),ee=r.useRef({prev:[(ve=g.current)==null?void 0:ve.selectionStart,(Pe=g.current)==null?void 0:Pe.selectionEnd,(Se=g.current)==null?void 0:Se.selectionDirection]});r.useImperativeHandle(t,()=>g.current,[]),r.useEffect(()=>{let s=g.current,o=pe.current;if(!s||!o)return;de.current.value!==s.value&&de.current.onChange(s.value),ee.current.prev=[s.selectionStart,s.selectionEnd,s.selectionDirection];function l(){if(document.activeElement!==s){Q(null),U(null);return}let u=s.selectionStart,f=s.selectionEnd,V=s.selectionDirection,I=s.maxLength,k=s.value,b=ee.current.prev,_=-1,C=-1,L;if(k.length!==0&&u!==null&&f!==null){let ot=u===f,st=u===k.length&&k.length<I;if(ot&&!st){let A=u;if(A===0)_=0,C=1,L="forward";else if(A===I)_=A-1,C=A,L="backward";else if(I>1&&k.length>1){let fe=0;if(b[0]!==null&&b[1]!==null){L=A<b[1]?"backward":"forward";let lt=b[0]===b[1]&&b[0]<I;L==="backward"&&!lt&&(fe=-1)}_=fe+A,C=fe+A+1}}_!==-1&&C!==-1&&_!==C&&s.setSelectionRange(_,C,L)}let ye=_!==-1?_:u,_e=C!==-1?C:f,at=L??V;Q(ye),U(_e),ee.current.prev=[ye,_e,at]}if(i(l,"c"),document.addEventListener("selectionchange",l,{capture:!0}),l(),document.activeElement===s&&me(!0),!document.getElementById("input-otp-style")){let u=document.createElement("style");if(u.id="input-otp-style",F&&u.setAttribute("nonce",F),document.head.appendChild(u),u.sheet){let f="background: transparent !important; color: transparent !important; border-color: transparent !important; opacity: 0 !important; box-shadow: none !important; -webkit-box-shadow: none !important; -webkit-text-fill-color: transparent !important;";J(u.sheet,"[data-input-otp]::selection { background: transparent !important; color: transparent !important; }"),J(u.sheet,`[data-input-otp]:autofill { ${f} }`),J(u.sheet,`[data-input-otp]:-webkit-autofill { ${f} }`),J(u.sheet,"@supports (-webkit-touch-callout: none) { [data-input-otp] { letter-spacing: -.6em !important; font-weight: 100 !important; font-stretch: ultra-condensed; font-optical-sizing: none !important; left: -1px !important; right: 1px !important; } }"),J(u.sheet,"[data-input-otp] + * { pointer-events: all !important; }")}}let P=i(()=>{o&&o.style.setProperty("--root-height",`${s.clientHeight}px`)},"b");P();let v=typeof ResizeObserver>"u"?null:new ResizeObserver(P);return v==null||v.observe(s),()=>{document.removeEventListener("selectionchange",l,{capture:!0}),v==null||v.disconnect()}},[]);let[Ie,Oe]=r.useState(!1),[Y,me]=r.useState(!1),[G,Q]=r.useState(null),[$,U]=r.useState(null);r.useEffect(()=>{let s=ht(()=>{var o,l,P,v;(o=g.current)==null||o.dispatchEvent(new Event("input"));let u=(l=g.current)==null?void 0:l.selectionStart,f=(P=g.current)==null?void 0:P.selectionEnd,V=(v=g.current)==null?void 0:v.selectionDirection;u!==null&&f!==null&&(Q(u),U(f),ee.current.prev=[u,f,V])});return()=>{s.forEach(o=>clearTimeout(o))}},[d,Y]),r.useEffect(()=>{M!==void 0&&d!==M&&M.length<m&&d.length===m&&(X==null||X(d))},[m,X,M,d]);let H=It({containerRef:pe,inputRef:g,pushPasswordManagerStrategy:W,isFocused:Y}),Te=r.useCallback(s=>{let o=s.currentTarget.value.slice(0,m);if(o.length>0&&O&&!O.test(o)){s.preventDefault();return}typeof M=="string"&&o.length<M.length&&document.dispatchEvent(new Event("selectionchange")),z(o)},[m,z,M,O]),be=r.useCallback(()=>{var s;if(g.current){let o=Math.min(g.current.value.length,m-1),l=g.current.value.length;(s=g.current)==null||s.setSelectionRange(o,l),Q(o),U(l)}me(!0)},[m]),Ee=r.useCallback(s=>{var o,l;let P=g.current;if(!h&&(!de.current.isIOS||!s.clipboardData||!P))return;let v=s.clipboardData.getData("text/plain"),u=h?h(v):v;s.preventDefault();let f=(o=g.current)==null?void 0:o.selectionStart,V=(l=g.current)==null?void 0:l.selectionEnd,I=(f!==V?d.slice(0,f)+u+d.slice(V):d.slice(0,f)+u+d.slice(f)).slice(0,m);if(I.length>0&&O&&!O.test(I))return;P.value=I,z(I);let k=Math.min(I.length,m-1),b=I.length;P.setSelectionRange(k,b),Q(k),U(b)},[m,z,h,O,d]),tt=r.useMemo(()=>({position:"relative",cursor:c.disabled?"default":"text",userSelect:"none",WebkitUserSelect:"none",pointerEvents:"none"}),[c.disabled]),je=r.useMemo(()=>({position:"absolute",inset:0,width:H.willPushPWMBadge?`calc(100% + ${H.PWM_BADGE_SPACE_WIDTH})`:"100%",clipPath:H.willPushPWMBadge?`inset(0 ${H.PWM_BADGE_SPACE_WIDTH} 0 0)`:void 0,height:"100%",display:"flex",textAlign:R,opacity:"1",color:"transparent",pointerEvents:"all",background:"transparent",caretColor:"transparent",border:"0 solid transparent",outline:"0 solid transparent",boxShadow:"none",lineHeight:"1",letterSpacing:"-.5em",fontSize:"var(--root-height, 16px)",fontFamily:"monospace",fontVariantNumeric:"tabular-nums"}),[H.PWM_BADGE_SPACE_WIDTH,H.willPushPWMBadge,R]),nt=r.useMemo(()=>{var s;return r.createElement("input",gt(mt({autoComplete:c.autoComplete||"one-time-code"},c),{"data-input-otp":!0,"data-input-otp-placeholder-shown":d.length===0||void 0,"data-input-otp-mss":G,"data-input-otp-mse":$,inputMode:q,pattern:O==null?void 0:O.source,"aria-placeholder":j,style:je,maxLength:m,value:d,ref:g,spellCheck:(s=c.spellCheck)!=null?s:!1,onPaste:i(o=>{var l;Ee(o),(l=c.onPaste)==null||l.call(c,o)},"onPaste"),onChange:Te,onMouseOver:i(o=>{var l;Oe(!0),(l=c.onMouseOver)==null||l.call(c,o)},"onMouseOver"),onMouseLeave:i(o=>{var l;Oe(!1),(l=c.onMouseLeave)==null||l.call(c,o)},"onMouseLeave"),onFocus:i(o=>{var l;be(),(l=c.onFocus)==null||l.call(c,o)},"onFocus"),onBlur:i(o=>{var l;me(!1),(l=c.onBlur)==null||l.call(c,o)},"onBlur")}))},[Te,be,Ee,q,je,m,$,G,j,c,O==null?void 0:O.source,d]),ge=r.useMemo(()=>({slots:Array.from({length:m}).map((s,o)=>{var l;let P=Y&&G!==null&&$!==null&&(G===$&&o===G||o>=G&&o<$),v=d[o]!==void 0?d[o]:null,u=d[0]!==void 0?null:(l=j==null?void 0:j[o])!=null?l:null;return{char:v,placeholderChar:u,isActive:P,hasFakeCaret:P&&v===null}}),isFocused:Y,isHovering:!c.disabled&&Ie}),[Y,Ie,m,$,G,j,c.disabled,d]),rt=r.useMemo(()=>D?D(ge):r.createElement(Je.Provider,{value:ge},Z),[Z,ge,D]);return r.createElement(r.Fragment,null,S!==null&&r.createElement("noscript",null,r.createElement("style",null,S)),r.createElement("div",{ref:pe,"data-input-otp-container":!0,translate:"no",style:tt,className:y},rt,r.createElement("div",{style:{position:"absolute",inset:0,pointerEvents:"none"}},nt)))});Ke.displayName="Input";function J(e,t){try{e.insertRule(t)}catch{console.warn("input-otp could not insert CSS rule:",t)}}i(J,"F");var Ot=`
[data-input-otp] {
  --nojs-bg: white !important;
  --nojs-fg: black !important;

  background-color: var(--nojs-bg) !important;
  color: var(--nojs-fg) !important;
  caret-color: var(--nojs-fg) !important;
  letter-spacing: .25em !important;
  text-align: center !important;
  border: 1px solid var(--nojs-fg) !important;
  border-radius: 4px !important;
  width: 100% !important;
}
@media (prefers-color-scheme: dark) {
  [data-input-otp] {
    --nojs-bg: black !important;
    --nojs-fg: white !important;
  }
}`,Tt="^\\d+$",bt="^[a-zA-Z0-9]+$";const Et="_container_9mmmc_1",jt="_input_9mmmc_11",yt="_group_9mmmc_15",_t="_slot_9mmmc_21",Ct="_caretWrapper_9mmmc_71",wt="_caret_9mmmc_71",Rt="_separator_9mmmc_109",N={container:Et,input:jt,group:yt,slot:_t,caretWrapper:Ct,caret:wt,separator:Rt};function w({className:e,containerClassName:t,...n}){return a.jsx(Ke,{"data-slot":"input-otp",containerClassName:K(N.container,t),className:K(N.input,e),...n})}i(w,"InputOTP");function B({className:e,...t}){return a.jsx("div",{"data-slot":"input-otp-group",className:K(N.group,e),...t})}i(B,"InputOTPGroup");function x({index:e,className:t,...n}){const p=r.useContext(Je),{char:T,hasFakeCaret:m,isActive:R}=(p==null?void 0:p.slots[e])??{};return a.jsxs("div",{"data-slot":"input-otp-slot","data-active":R,className:K(N.slot,t),...n,children:[T,m&&a.jsx("div",{className:N.caretWrapper,children:a.jsx("div",{className:N.caret})})]})}i(x,"InputOTPSlot");function ie({className:e,...t}){return a.jsx("div",{"data-slot":"input-otp-separator",role:"separator",className:K(N.separator,e),...t,children:a.jsx(ut,{})})}i(ie,"InputOTPSeparator");w.__docgenInfo={description:`Campo de código de uso único (OTP), baseado no pacote \`input-otp\`.
Segue a API do \`InputOTP\` do shadcn/ui. Para erro, passe \`aria-invalid\`.

@component
@param {InputOTPProps} props - Props do \`OTPInput\`.
@param {number} props.maxLength - Quantidade de caracteres.
@param {string} [props.pattern] - Regex aceito (ex.: \`REGEXP_ONLY_DIGITS\`).
@param {string} [props.containerClassName] - Classes do contêiner dos slots.
@param {string} [props.className] - Classes do \`<input>\` invisível.
@returns {React.ReactElement} O campo de código.

@example
<InputOTP maxLength={6} pattern={REGEXP_ONLY_DIGITS}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>`,methods:[],displayName:"InputOTP",props:{containerClassName:{required:!1,tsType:{name:"string"},description:"Classes do contêiner que envolve os slots."}}};B.__docgenInfo={description:`Agrupa slots colados (bordas compartilhadas, pontas arredondadas).

@component
@param {InputOTPGroupProps} props - Props nativas de \`<div>\`.
@returns {React.ReactElement} O grupo de slots.

@example
<InputOTPGroup>
  <InputOTPSlot index={0} />
  <InputOTPSlot index={1} />
</InputOTPGroup>`,methods:[],displayName:"InputOTPGroup"};ie.__docgenInfo={description:`Separador visual entre grupos de slots.

@component
@param {InputOTPSeparatorProps} props - Props nativas de \`<div>\`.
@returns {React.ReactElement} O separador.

@example
<InputOTPSeparator />`,methods:[],displayName:"InputOTPSeparator"};x.__docgenInfo={description:`Uma casa do código. Mostra o caractere digitado e o cursor quando ativa.

@component
@param {InputOTPSlotProps} props - Props nativas de \`<div>\`.
@param {number} props.index - Posição do caractere (começa em 0).
@returns {React.ReactElement} O slot.

@example
<InputOTPSlot index={0} />`,methods:[],displayName:"InputOTPSlot",props:{index:{required:!0,tsType:{name:"number"},description:"Posição do caractere (começa em 0)."}}};const Bt={title:"Components/inputs/InputOTP",component:w,tags:["autodocs"],argTypes:{maxLength:{control:{type:"number"},description:"Quantidade de caracteres do código"},pattern:{control:{type:"text"},description:"Regex dos caracteres aceitos (ex.: `REGEXP_ONLY_DIGITS`, reexportado pelo DS)"},disabled:{control:{type:"boolean"},description:"Desabilita o campo"},"aria-invalid":{control:{type:"boolean"},description:"Marca o código como inválido (bordas vermelhas)"},onComplete:{action:"complete",description:"Chamado quando todas as casas são preenchidas"}},args:{maxLength:6,"aria-label":"Código de verificação"}},ue=i(()=>a.jsxs(a.Fragment,{children:[a.jsxs(B,{children:[a.jsx(x,{index:0}),a.jsx(x,{index:1}),a.jsx(x,{index:2})]}),a.jsx(ie,{}),a.jsxs(B,{children:[a.jsx(x,{index:3}),a.jsx(x,{index:4}),a.jsx(x,{index:5})]})]}),"SixSlots"),te={render:i(e=>a.jsx(w,{...e,maxLength:6,children:a.jsx(ue,{})}),"render")},ne={args:{pattern:Tt},render:i(e=>a.jsx(w,{...e,maxLength:6,children:a.jsx(B,{children:Array.from({length:6},(t,n)=>a.jsx(x,{index:n},n))})}),"render")},re={args:{pattern:bt},render:i(e=>a.jsxs(w,{...e,maxLength:6,children:[a.jsxs(B,{children:[a.jsx(x,{index:0}),a.jsx(x,{index:1})]}),a.jsx(ie,{}),a.jsxs(B,{children:[a.jsx(x,{index:2}),a.jsx(x,{index:3})]}),a.jsx(ie,{}),a.jsxs(B,{children:[a.jsx(x,{index:4}),a.jsx(x,{index:5})]})]}),"render")},Dt=i(()=>{const[e,t]=r.useState("");return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[a.jsx(w,{maxLength:6,value:e,onChange:t,"aria-label":"Código de verificação",children:a.jsx(ue,{})}),a.jsx("span",{style:{color:"var(--muted-foreground)",fontSize:14},children:e===""?"Digite o código enviado por e-mail.":`Digitado: ${e}`})]})},"ControlledExample"),ae={render:i(()=>a.jsx(Dt,{}),"render")},oe={args:{"aria-invalid":!0,defaultValue:"123456"},render:i(e=>a.jsx(w,{...e,maxLength:6,children:a.jsx(ue,{})}),"render")},se={args:{disabled:!0,defaultValue:"123"},render:i(e=>a.jsx(w,{...e,maxLength:6,children:a.jsx(ue,{})}),"render")};var Re,De,Me;te.parameters={...te.parameters,docs:{...(Re=te.parameters)==null?void 0:Re.docs,source:{originalSource:`{
  render: args => <InputOTP {...args as BaseArgs} maxLength={6}>
      <SixSlots />
    </InputOTP>
}`,...(Me=(De=te.parameters)==null?void 0:De.docs)==null?void 0:Me.source}}};var Ge,ke,Le;ne.parameters={...ne.parameters,docs:{...(Ge=ne.parameters)==null?void 0:Ge.docs,source:{originalSource:`{
  args: {
    pattern: REGEXP_ONLY_DIGITS
  },
  render: args => <InputOTP {...args as BaseArgs} maxLength={6}>
      <InputOTPGroup>
        {Array.from({
        length: 6
      }, (_, index) => <InputOTPSlot key={index} index={index} />)}
      </InputOTPGroup>
    </InputOTP>
}`,...(Le=(ke=ne.parameters)==null?void 0:ke.docs)==null?void 0:Le.source}}};var Ae,Ne,Be;re.parameters={...re.parameters,docs:{...(Ae=re.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  args: {
    pattern: REGEXP_ONLY_DIGITS_AND_CHARS
  },
  render: args => <InputOTP {...args as BaseArgs} maxLength={6}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
}`,...(Be=(Ne=re.parameters)==null?void 0:Ne.docs)==null?void 0:Be.source}}};var We,Fe,$e;ae.parameters={...ae.parameters,docs:{...(We=ae.parameters)==null?void 0:We.docs,source:{originalSource:`{
  render: () => <ControlledExample />
}`,...($e=(Fe=ae.parameters)==null?void 0:Fe.docs)==null?void 0:$e.source}}};var He,Ve,qe;oe.parameters={...oe.parameters,docs:{...(He=oe.parameters)==null?void 0:He.docs,source:{originalSource:`{
  args: {
    "aria-invalid": true,
    defaultValue: "123456"
  },
  render: args => <InputOTP {...args as BaseArgs} maxLength={6}>
      <SixSlots />
    </InputOTP>
}`,...(qe=(Ve=oe.parameters)==null?void 0:Ve.docs)==null?void 0:qe.source}}};var Xe,ze,Ye;se.parameters={...se.parameters,docs:{...(Xe=se.parameters)==null?void 0:Xe.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: "123"
  },
  render: args => <InputOTP {...args as BaseArgs} maxLength={6}>
      <SixSlots />
    </InputOTP>
}`,...(Ye=(ze=se.parameters)==null?void 0:ze.docs)==null?void 0:Ye.source}}};const Wt=["Default","OnlyDigits","Separated","Controlled","Invalid","Disabled"];export{ae as Controlled,te as Default,se as Disabled,oe as Invalid,ne as OnlyDigits,re as Separated,Wt as __namedExportsOrder,Bt as default};
