var kt=Object.defineProperty;var h=(t,n)=>kt(t,"name",{value:n,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{r}from"./index-BTKtewIM.js";import{B as Re}from"./index-DMcmHG7z.js";import{c as J}from"./clsx-DBe7CcG5.js";import{u as Ht}from"./portalContainer-B83ki3VO.js";import{C as Be}from"./chevron-down-B8D3wiAL.js";import{C as Ft}from"./check-zsCJ3mx7.js";import{c as Ut}from"./createLucideIcon-BG9rLDXY.js";import{r as nt}from"./index-CX8MsQtg.js";import{c as We}from"./index-C-B-Il2g.js";import{c as E}from"./index-DkaQ5Psy.js";import{c as Wt}from"./index-CgpUccZ1.js";import{u as H,c as Gt}from"./index-Is_GtufT.js";import{c as Kt}from"./index-Dmcs-aFu.js";import{u as qt}from"./index-8tXnoqaU.js";import{D as zt}from"./index-DarWrmAx.js";import{u as $t}from"./index-BbUaxElA.js";import{h as Xt,R as Jt,F as Yt}from"./index-CtjSdJy4.js";import{u as Ve}from"./index-CRXplATn.js";import{c as rt,R as Zt,A as Qt,C as eo,a as to}from"./index-D1xg5J_r.js";import{P as oo}from"./index-BfzjeOFm.js";import{P as L}from"./index-CyvmFZYu.js";import{u as no}from"./index-eiDu6-Zx.js";import{u as Ge}from"./index-DwpnCU7Y.js";import{u as X}from"./index-LmH21IaA.js";import{u as ro}from"./index-Bfhmg5QY.js";import{V as ao}from"./index-BMUROvbc.js";import"./index-Eixs7D3d.js";import"./index-CSIfODfP.js";import"./index-B6ywGUSK.js";var lo=[" ","Enter","ArrowUp","ArrowDown"],so=[" ","Enter"],ne="Select",[_e,Ie,co]=Wt(ne),[le,Bn]=Kt(ne,[co,rt]),Ce=rt(),[io,Y]=le(ne),[po,uo]=le(ne),at=h(t=>{const{__scopeSelect:n,children:o,open:c,defaultOpen:i,onOpenChange:p,value:a,defaultValue:s,onValueChange:l,dir:u,name:v,autoComplete:x,disabled:T,required:P,form:b}=t,d=Ce(n),[g,w]=r.useState(null),[m,f]=r.useState(null),[N,R]=r.useState(!1),Q=qt(u),[M,B]=Ge({prop:c,defaultProp:i??!1,onChange:p,caller:ne}),[q,ee]=Ge({prop:a,defaultProp:s,onChange:l,caller:ne}),F=r.useRef(null),U=g?b||!!g.closest("form"):!0,[z,W]=r.useState(new Set),G=Array.from(z).map(O=>O.props.value).join(";");return e.jsx(Zt,{...d,children:e.jsxs(io,{required:P,scope:n,trigger:g,onTriggerChange:w,valueNode:m,onValueNodeChange:f,valueNodeHasChildren:N,onValueNodeHasChildrenChange:R,contentId:Ve(),value:q,onValueChange:ee,open:M,onOpenChange:B,dir:Q,triggerPointerDownPosRef:F,disabled:T,children:[e.jsx(_e.Provider,{scope:n,children:e.jsx(po,{scope:t.__scopeSelect,onNativeOptionAdd:r.useCallback(O=>{W(V=>new Set(V).add(O))},[]),onNativeOptionRemove:r.useCallback(O=>{W(V=>{const K=new Set(V);return K.delete(O),K})},[]),children:o})}),U?e.jsxs(Et,{"aria-hidden":!0,required:P,tabIndex:-1,name:v,autoComplete:x,value:q,onChange:h(O=>ee(O.target.value),"onChange"),disabled:T,form:b,children:[q===void 0?e.jsx("option",{value:""}):null,Array.from(z)]},G):null]})})},"Select$1");at.displayName=ne;var lt="SelectTrigger",st=r.forwardRef((t,n)=>{const{__scopeSelect:o,disabled:c=!1,...i}=t,p=Ce(o),a=Y(lt,o),s=a.disabled||c,l=H(n,a.onTriggerChange),u=Ie(o),v=r.useRef("touch"),[x,T,P]=Mt(d=>{const g=u().filter(f=>!f.disabled),w=g.find(f=>f.value===a.value),m=Ot(g,d,w);m!==void 0&&a.onValueChange(m.value)}),b=h(d=>{s||(a.onOpenChange(!0),P()),d&&(a.triggerPointerDownPosRef.current={x:Math.round(d.pageX),y:Math.round(d.pageY)})},"handleOpen");return e.jsx(Qt,{asChild:!0,...p,children:e.jsx(L.button,{type:"button",role:"combobox","aria-controls":a.contentId,"aria-expanded":a.open,"aria-required":a.required,"aria-autocomplete":"none",dir:a.dir,"data-state":a.open?"open":"closed",disabled:s,"data-disabled":s?"":void 0,"data-placeholder":Rt(a.value)?"":void 0,...i,ref:l,onClick:E(i.onClick,d=>{d.currentTarget.focus(),v.current!=="mouse"&&b(d)}),onPointerDown:E(i.onPointerDown,d=>{v.current=d.pointerType;const g=d.target;g.hasPointerCapture(d.pointerId)&&g.releasePointerCapture(d.pointerId),d.button===0&&d.ctrlKey===!1&&d.pointerType==="mouse"&&(b(d),d.preventDefault())}),onKeyDown:E(i.onKeyDown,d=>{const g=x.current!=="";!(d.ctrlKey||d.altKey||d.metaKey)&&d.key.length===1&&T(d.key),!(g&&d.key===" ")&&lo.includes(d.key)&&(b(),d.preventDefault())})})})});st.displayName=lt;var ct="SelectValue",it=r.forwardRef((t,n)=>{const{__scopeSelect:o,className:c,style:i,children:p,placeholder:a="",...s}=t,l=Y(ct,o),{onValueNodeHasChildrenChange:u}=l,v=p!==void 0,x=H(n,l.onValueNodeChange);return X(()=>{u(v)},[u,v]),e.jsx(L.span,{...s,ref:x,style:{pointerEvents:"none"},children:Rt(l.value)?e.jsx(e.Fragment,{children:a}):p})});it.displayName=ct;var mo="SelectIcon",dt=r.forwardRef((t,n)=>{const{__scopeSelect:o,children:c,...i}=t;return e.jsx(L.span,{"aria-hidden":!0,...i,ref:n,children:c||"▼"})});dt.displayName=mo;var fo="SelectPortal",pt=h(t=>e.jsx(oo,{asChild:!0,...t}),"SelectPortal");pt.displayName=fo;var re="SelectContent",ut=r.forwardRef((t,n)=>{const o=Y(re,t.__scopeSelect),[c,i]=r.useState();if(X(()=>{i(new DocumentFragment)},[]),!o.open){const p=c;return p?nt.createPortal(e.jsx(mt,{scope:t.__scopeSelect,children:e.jsx(_e.Slot,{scope:t.__scopeSelect,children:e.jsx("div",{children:t.children})})}),p):null}return e.jsx(ft,{...t,ref:n})});ut.displayName=re;var D=10,[mt,Z]=le(re),So="SelectContentImpl",ho=Gt("SelectContent.RemoveScroll"),ft=r.forwardRef((t,n)=>{const{__scopeSelect:o,position:c="item-aligned",onCloseAutoFocus:i,onEscapeKeyDown:p,onPointerDownOutside:a,side:s,sideOffset:l,align:u,alignOffset:v,arrowPadding:x,collisionBoundary:T,collisionPadding:P,sticky:b,hideWhenDetached:d,avoidCollisions:g,...w}=t,m=Y(re,o),[f,N]=r.useState(null),[R,Q]=r.useState(null),M=H(n,S=>N(S)),[B,q]=r.useState(null),[ee,F]=r.useState(null),U=Ie(o),[z,W]=r.useState(!1),G=r.useRef(!1);r.useEffect(()=>{if(f)return Xt(f)},[f]),$t();const O=r.useCallback(S=>{const[y,...A]=U().map(I=>I.ref.current),[C]=A.slice(-1),_=document.activeElement;for(const I of S)if(I===_||(I==null||I.scrollIntoView({block:"nearest"}),I===y&&R&&(R.scrollTop=0),I===C&&R&&(R.scrollTop=R.scrollHeight),I==null||I.focus(),document.activeElement!==_))return},[U,R]),V=r.useCallback(()=>O([B,f]),[O,B,f]);r.useEffect(()=>{z&&V()},[z,V]);const{onOpenChange:K,triggerPointerDownPosRef:$}=m;r.useEffect(()=>{if(f){let S={x:0,y:0};const y=h(C=>{var _,I;S={x:Math.abs(Math.round(C.pageX)-(((_=$.current)==null?void 0:_.x)??0)),y:Math.abs(Math.round(C.pageY)-(((I=$.current)==null?void 0:I.y)??0))}},"handlePointerMove"),A=h(C=>{S.x<=10&&S.y<=10?C.preventDefault():f.contains(C.target)||K(!1),document.removeEventListener("pointermove",y),$.current=null},"handlePointerUp");return $.current!==null&&(document.addEventListener("pointermove",y),document.addEventListener("pointerup",A,{capture:!0,once:!0})),()=>{document.removeEventListener("pointermove",y),document.removeEventListener("pointerup",A,{capture:!0})}}},[f,K,$]),r.useEffect(()=>{const S=h(()=>K(!1),"close");return window.addEventListener("blur",S),window.addEventListener("resize",S),()=>{window.removeEventListener("blur",S),window.removeEventListener("resize",S)}},[K]);const[ye,ue]=Mt(S=>{const y=U().filter(_=>!_.disabled),A=y.find(_=>_.ref.current===document.activeElement),C=Ot(y,S,A);C&&setTimeout(()=>C.ref.current.focus())}),Te=r.useCallback((S,y,A)=>{const C=!G.current&&!A;(m.value!==void 0&&m.value===y||C)&&(q(S),C&&(G.current=!0))},[m.value]),Pe=r.useCallback(()=>f==null?void 0:f.focus(),[f]),ae=r.useCallback((S,y,A)=>{const C=!G.current&&!A;(m.value!==void 0&&m.value===y||C)&&F(S)},[m.value]),me=c==="popper"?Me:St,se=me===Me?{side:s,sideOffset:l,align:u,alignOffset:v,arrowPadding:x,collisionBoundary:T,collisionPadding:P,sticky:b,hideWhenDetached:d,avoidCollisions:g}:{};return e.jsx(mt,{scope:o,content:f,viewport:R,onViewportChange:Q,itemRefCallback:Te,selectedItem:B,onItemLeave:Pe,itemTextRefCallback:ae,focusSelectedItem:V,selectedItemText:ee,position:c,isPositioned:z,searchRef:ye,children:e.jsx(Jt,{as:ho,allowPinchZoom:!0,children:e.jsx(Yt,{asChild:!0,trapped:m.open,onMountAutoFocus:h(S=>{S.preventDefault()},"onMountAutoFocus"),onUnmountAutoFocus:E(i,S=>{var y;(y=m.trigger)==null||y.focus({preventScroll:!0}),S.preventDefault()}),children:e.jsx(zt,{asChild:!0,disableOutsidePointerEvents:!0,onEscapeKeyDown:p,onPointerDownOutside:a,onFocusOutside:h(S=>S.preventDefault(),"onFocusOutside"),onDismiss:h(()=>m.onOpenChange(!1),"onDismiss"),children:e.jsx(me,{role:"listbox",id:m.contentId,"data-state":m.open?"open":"closed",dir:m.dir,onContextMenu:h(S=>S.preventDefault(),"onContextMenu"),...w,...se,onPlaced:h(()=>W(!0),"onPlaced"),ref:M,style:{display:"flex",flexDirection:"column",outline:"none",...w.style},onKeyDown:E(w.onKeyDown,S=>{const y=S.ctrlKey||S.altKey||S.metaKey;if(S.key==="Tab"&&S.preventDefault(),!y&&S.key.length===1&&ue(S.key),["ArrowUp","ArrowDown","Home","End"].includes(S.key)){let C=U().filter(_=>!_.disabled).map(_=>_.ref.current);if(["ArrowUp","End"].includes(S.key)&&(C=C.slice().reverse()),["ArrowUp","ArrowDown"].includes(S.key)){const _=S.target,I=C.indexOf(_);C=C.slice(I+1)}setTimeout(()=>O(C)),S.preventDefault()}})})})})})})});ft.displayName=So;var go="SelectItemAlignedPosition",St=r.forwardRef((t,n)=>{const{__scopeSelect:o,onPlaced:c,...i}=t,p=Y(re,o),a=Z(re,o),[s,l]=r.useState(null),[u,v]=r.useState(null),x=H(n,M=>v(M)),T=Ie(o),P=r.useRef(!1),b=r.useRef(!0),{viewport:d,selectedItem:g,selectedItemText:w,focusSelectedItem:m}=a,f=r.useCallback(()=>{if(p.trigger&&p.valueNode&&s&&u&&d&&g&&w){const M=p.trigger.getBoundingClientRect(),B=u.getBoundingClientRect(),q=p.valueNode.getBoundingClientRect(),ee=w.getBoundingClientRect();if(p.dir!=="rtl"){const _=ee.left-B.left,I=q.left-_,te=M.left-I,oe=M.width+te,Ne=Math.max(oe,B.width),je=window.innerWidth-D,Ee=We(I,[D,Math.max(D,je-Ne)]);s.style.minWidth=oe+"px",s.style.left=Ee+"px"}else{const _=B.right-ee.right,I=window.innerWidth-q.right-_,te=window.innerWidth-M.right-I,oe=M.width+te,Ne=Math.max(oe,B.width),je=window.innerWidth-D,Ee=We(I,[D,Math.max(D,je-Ne)]);s.style.minWidth=oe+"px",s.style.right=Ee+"px"}const F=T(),U=window.innerHeight-D*2,z=d.scrollHeight,W=window.getComputedStyle(u),G=parseInt(W.borderTopWidth,10),O=parseInt(W.paddingTop,10),V=parseInt(W.borderBottomWidth,10),K=parseInt(W.paddingBottom,10),$=G+O+z+K+V,ye=Math.min(g.offsetHeight*5,$),ue=window.getComputedStyle(d),Te=parseInt(ue.paddingTop,10),Pe=parseInt(ue.paddingBottom,10),ae=M.top+M.height/2-D,me=U-ae,se=g.offsetHeight/2,S=g.offsetTop+se,y=G+O+S,A=$-y;if(y<=ae){const _=F.length>0&&g===F[F.length-1].ref.current;s.style.bottom="0px";const I=u.clientHeight-d.offsetTop-d.offsetHeight,te=Math.max(me,se+(_?Pe:0)+I+V),oe=y+te;s.style.height=oe+"px"}else{const _=F.length>0&&g===F[0].ref.current;s.style.top="0px";const te=Math.max(ae,G+d.offsetTop+(_?Te:0)+se)+A;s.style.height=te+"px",d.scrollTop=y-ae+d.offsetTop}s.style.margin=`${D}px 0`,s.style.minHeight=ye+"px",s.style.maxHeight=U+"px",c==null||c(),requestAnimationFrame(()=>P.current=!0)}},[T,p.trigger,p.valueNode,s,u,d,g,w,p.dir,c]);X(()=>f(),[f]);const[N,R]=r.useState();X(()=>{u&&R(window.getComputedStyle(u).zIndex)},[u]);const Q=r.useCallback(M=>{M&&b.current===!0&&(f(),m==null||m(),b.current=!1)},[f,m]);return e.jsx(xo,{scope:o,contentWrapper:s,shouldExpandOnScrollRef:P,onScrollButtonChange:Q,children:e.jsx("div",{ref:l,style:{display:"flex",flexDirection:"column",position:"fixed",zIndex:N},children:e.jsx(L.div,{...i,ref:x,style:{boxSizing:"border-box",maxHeight:"100%",...i.style}})})})});St.displayName=go;var vo="SelectPopperPosition",Me=r.forwardRef((t,n)=>{const{__scopeSelect:o,align:c="start",collisionPadding:i=D,...p}=t,a=Ce(o);return e.jsx(eo,{...a,...p,ref:n,align:c,collisionPadding:i,style:{boxSizing:"border-box",...p.style,"--radix-select-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-select-content-available-width":"var(--radix-popper-available-width)","--radix-select-content-available-height":"var(--radix-popper-available-height)","--radix-select-trigger-width":"var(--radix-popper-anchor-width)","--radix-select-trigger-height":"var(--radix-popper-anchor-height)"}})});Me.displayName=vo;var[xo,ke]=le(re,{}),Oe="SelectViewport",ht=r.forwardRef((t,n)=>{const{__scopeSelect:o,nonce:c,...i}=t,p=Z(Oe,o),a=ke(Oe,o),s=H(n,p.onViewportChange),l=r.useRef(0);return e.jsxs(e.Fragment,{children:[e.jsx("style",{dangerouslySetInnerHTML:{__html:"[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"},nonce:c}),e.jsx(_e.Slot,{scope:o,children:e.jsx(L.div,{"data-radix-select-viewport":"",role:"presentation",...i,ref:s,style:{position:"relative",flex:1,overflow:"hidden auto",...i.style},onScroll:E(i.onScroll,u=>{const v=u.currentTarget,{contentWrapper:x,shouldExpandOnScrollRef:T}=a;if(T!=null&&T.current&&x){const P=Math.abs(l.current-v.scrollTop);if(P>0){const b=window.innerHeight-D*2,d=parseFloat(x.style.minHeight),g=parseFloat(x.style.height),w=Math.max(d,g);if(w<b){const m=w+P,f=Math.min(b,m),N=m-f;x.style.height=f+"px",x.style.bottom==="0px"&&(v.scrollTop=N>0?N:0,x.style.justifyContent="flex-end")}}}l.current=v.scrollTop})})})]})});ht.displayName=Oe;var gt="SelectGroup",[wo,_o]=le(gt),vt=r.forwardRef((t,n)=>{const{__scopeSelect:o,...c}=t,i=Ve();return e.jsx(wo,{scope:o,id:i,children:e.jsx(L.div,{role:"group","aria-labelledby":i,...c,ref:n})})});vt.displayName=gt;var xt="SelectLabel",wt=r.forwardRef((t,n)=>{const{__scopeSelect:o,...c}=t,i=_o(xt,o);return e.jsx(L.div,{id:i.id,...c,ref:n})});wt.displayName=xt;var ve="SelectItem",[Io,_t]=le(ve),It=r.forwardRef((t,n)=>{const{__scopeSelect:o,value:c,disabled:i=!1,textValue:p,...a}=t,s=Y(ve,o),l=Z(ve,o),u=s.value===c,[v,x]=r.useState(p??""),[T,P]=r.useState(!1),b=H(n,m=>{var f;return(f=l.itemRefCallback)==null?void 0:f.call(l,m,c,i)}),d=Ve(),g=r.useRef("touch"),w=h(()=>{i||(s.onValueChange(c),s.onOpenChange(!1))},"handleSelect");if(c==="")throw new Error("A <Select.Item /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.");return e.jsx(Io,{scope:o,value:c,disabled:i,textId:d,isSelected:u,onItemTextChange:r.useCallback(m=>{x(f=>f||((m==null?void 0:m.textContent)??"").trim())},[]),children:e.jsx(_e.ItemSlot,{scope:o,value:c,disabled:i,textValue:v,children:e.jsx(L.div,{role:"option","aria-labelledby":d,"data-highlighted":T?"":void 0,"aria-selected":u&&T,"data-state":u?"checked":"unchecked","aria-disabled":i||void 0,"data-disabled":i?"":void 0,tabIndex:i?void 0:-1,...a,ref:b,onFocus:E(a.onFocus,()=>P(!0)),onBlur:E(a.onBlur,()=>P(!1)),onClick:E(a.onClick,()=>{g.current!=="mouse"&&w()}),onPointerUp:E(a.onPointerUp,()=>{g.current==="mouse"&&w()}),onPointerDown:E(a.onPointerDown,m=>{g.current=m.pointerType}),onPointerMove:E(a.onPointerMove,m=>{var f;g.current=m.pointerType,i?(f=l.onItemLeave)==null||f.call(l):g.current==="mouse"&&m.currentTarget.focus({preventScroll:!0})}),onPointerLeave:E(a.onPointerLeave,m=>{var f;m.currentTarget===document.activeElement&&((f=l.onItemLeave)==null||f.call(l))}),onKeyDown:E(a.onKeyDown,m=>{var N;((N=l.searchRef)==null?void 0:N.current)!==""&&m.key===" "||(so.includes(m.key)&&w(),m.key===" "&&m.preventDefault())})})})})});It.displayName=ve;var ce="SelectItemText",Ct=r.forwardRef((t,n)=>{const{__scopeSelect:o,className:c,style:i,...p}=t,a=Y(ce,o),s=Z(ce,o),l=_t(ce,o),u=uo(ce,o),[v,x]=r.useState(null),T=H(n,w=>x(w),l.onItemTextChange,w=>{var m;return(m=s.itemTextRefCallback)==null?void 0:m.call(s,w,l.value,l.disabled)}),P=v==null?void 0:v.textContent,b=r.useMemo(()=>e.jsx("option",{value:l.value,disabled:l.disabled,children:P},l.value),[l.disabled,l.value,P]),{onNativeOptionAdd:d,onNativeOptionRemove:g}=u;return X(()=>(d(b),()=>g(b)),[d,g,b]),e.jsxs(e.Fragment,{children:[e.jsx(L.span,{id:l.textId,...p,ref:T}),l.isSelected&&a.valueNode&&!a.valueNodeHasChildren?nt.createPortal(p.children,a.valueNode):null]})});Ct.displayName=ce;var bt="SelectItemIndicator",yt=r.forwardRef((t,n)=>{const{__scopeSelect:o,...c}=t;return _t(bt,o).isSelected?e.jsx(L.span,{"aria-hidden":!0,...c,ref:n}):null});yt.displayName=bt;var Ae="SelectScrollUpButton",Tt=r.forwardRef((t,n)=>{const o=Z(Ae,t.__scopeSelect),c=ke(Ae,t.__scopeSelect),[i,p]=r.useState(!1),a=H(n,c.onScrollButtonChange);return X(()=>{if(o.viewport&&o.isPositioned){let s=h(function(){const u=l.scrollTop>0;p(u)},"handleScroll2");const l=o.viewport;return s(),l.addEventListener("scroll",s),()=>l.removeEventListener("scroll",s)}},[o.viewport,o.isPositioned]),i?e.jsx(Nt,{...t,ref:a,onAutoScroll:h(()=>{const{viewport:s,selectedItem:l}=o;s&&l&&(s.scrollTop=s.scrollTop-l.offsetHeight)},"onAutoScroll")}):null});Tt.displayName=Ae;var Le="SelectScrollDownButton",Pt=r.forwardRef((t,n)=>{const o=Z(Le,t.__scopeSelect),c=ke(Le,t.__scopeSelect),[i,p]=r.useState(!1),a=H(n,c.onScrollButtonChange);return X(()=>{if(o.viewport&&o.isPositioned){let s=h(function(){const u=l.scrollHeight-l.clientHeight,v=Math.ceil(l.scrollTop)<u;p(v)},"handleScroll2");const l=o.viewport;return s(),l.addEventListener("scroll",s),()=>l.removeEventListener("scroll",s)}},[o.viewport,o.isPositioned]),i?e.jsx(Nt,{...t,ref:a,onAutoScroll:h(()=>{const{viewport:s,selectedItem:l}=o;s&&l&&(s.scrollTop=s.scrollTop+l.offsetHeight)},"onAutoScroll")}):null});Pt.displayName=Le;var Nt=r.forwardRef((t,n)=>{const{__scopeSelect:o,onAutoScroll:c,...i}=t,p=Z("SelectScrollButton",o),a=r.useRef(null),s=Ie(o),l=r.useCallback(()=>{a.current!==null&&(window.clearInterval(a.current),a.current=null)},[]);return r.useEffect(()=>()=>l(),[l]),X(()=>{var v;const u=s().find(x=>x.ref.current===document.activeElement);(v=u==null?void 0:u.ref.current)==null||v.scrollIntoView({block:"nearest"})},[s]),e.jsx(L.div,{"aria-hidden":!0,...i,ref:n,style:{flexShrink:0,...i.style},onPointerDown:E(i.onPointerDown,()=>{a.current===null&&(a.current=window.setInterval(c,50))}),onPointerMove:E(i.onPointerMove,()=>{var u;(u=p.onItemLeave)==null||u.call(p),a.current===null&&(a.current=window.setInterval(c,50))}),onPointerLeave:E(i.onPointerLeave,()=>{l()})})}),Co="SelectSeparator",jt=r.forwardRef((t,n)=>{const{__scopeSelect:o,...c}=t;return e.jsx(L.div,{"aria-hidden":!0,...c,ref:n})});jt.displayName=Co;var De="SelectArrow",bo=r.forwardRef((t,n)=>{const{__scopeSelect:o,...c}=t,i=Ce(o),p=Y(De,o),a=Z(De,o);return p.open&&a.position==="popper"?e.jsx(to,{...i,...c,ref:n}):null});bo.displayName=De;var yo="SelectBubbleInput",Et=r.forwardRef(({__scopeSelect:t,value:n,...o},c)=>{const i=r.useRef(null),p=H(c,i),a=ro(n);return r.useEffect(()=>{const s=i.current;if(!s)return;const l=window.HTMLSelectElement.prototype,v=Object.getOwnPropertyDescriptor(l,"value").set;if(a!==n&&v){const x=new Event("change",{bubbles:!0});v.call(s,n),s.dispatchEvent(x)}},[a,n]),e.jsx(L.select,{...o,style:{...ao,...o.style},ref:p,defaultValue:n})});Et.displayName=yo;function Rt(t){return t===""||t===void 0}h(Rt,"shouldShowPlaceholder");function Mt(t){const n=no(t),o=r.useRef(""),c=r.useRef(0),i=r.useCallback(a=>{const s=o.current+a;n(s),h(function l(u){o.current=u,window.clearTimeout(c.current),u!==""&&(c.current=window.setTimeout(()=>l(""),1e3))},"updateSearch")(s)},[n]),p=r.useCallback(()=>{o.current="",window.clearTimeout(c.current)},[]);return r.useEffect(()=>()=>window.clearTimeout(c.current),[]),[o,i,p]}h(Mt,"useTypeaheadSearch");function Ot(t,n,o){const i=n.length>1&&Array.from(n).every(u=>u===n[0])?n[0]:n,p=o?t.indexOf(o):-1;let a=To(t,Math.max(p,0));i.length===1&&(a=a.filter(u=>u!==o));const l=a.find(u=>u.textValue.toLowerCase().startsWith(i.toLowerCase()));return l!==o?l:void 0}h(Ot,"findNextItem");function To(t,n){return t.map((o,c)=>t[(n+c)%t.length])}h(To,"wrapArray");var At=at,Lt=st,Po=it,Dt=dt,No=pt,jo=ut,Eo=ht,Ro=vt,Mo=wt,Oo=It,Ao=Ct,Lo=yt,Do=Tt,Bo=Pt,Vo=jt;/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ko=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],Ho=Ut("chevron-up",ko),Fo="_trigger_lalj2_3",Uo="_triggerIcon_lalj2_80",Wo="_content_lalj2_86",Go="_viewport_lalj2_125",Ko="_label_lalj2_136",qo="_item_lalj2_142",zo="_itemIndicator_lalj2_176",$o="_separator_lalj2_186",Xo="_scrollButton_lalj2_193",Jo="_container_lalj2_222",Yo="_fieldLabel_lalj2_229",Zo="_required_lalj2_235",Qo="_input_container_wrapper_lalj2_240",en="_input_container_lalj2_240",tn="_select_trigger_lalj2_260",on="_arrow_lalj2_313",nn="_hint_lalj2_325",rn="_error_lalj2_329",j={trigger:Fo,triggerIcon:Uo,content:Wo,viewport:Go,label:Ko,item:qo,itemIndicator:zo,separator:$o,scrollButton:Xo,container:Jo,fieldLabel:Yo,required:Zo,input_container_wrapper:Qo,input_container:en,select_trigger:tn,arrow:on,hint:nn,error:rn},ie=h(t=>t.options?e.jsx(Bt,{...t}):e.jsx(At,{"data-slot":"select",...t}),"Select");ie.displayName="Select";const xe=h(t=>e.jsx(Ro,{"data-slot":"select-group",...t}),"SelectGroup");xe.displayName="SelectGroup";const de=h(t=>e.jsx(Po,{"data-slot":"select-value",...t}),"SelectValue");de.displayName="SelectValue";const be=h(({className:t,size:n="default",children:o,...c})=>e.jsxs(Lt,{"data-slot":"select-trigger","data-size":n,className:J(j.trigger,t),...c,children:[o,e.jsx(Dt,{asChild:!0,children:e.jsx(Be,{className:j.triggerIcon})})]}),"SelectTrigger");be.displayName="SelectTrigger";const pe=h(({className:t,children:n,position:o="popper",...c})=>{const i=Ht();return e.jsx(No,{container:i??void 0,children:e.jsxs(jo,{"data-slot":"select-content",className:J(j.content,t),position:o,...c,children:[e.jsx(Fe,{}),e.jsx(Eo,{className:j.viewport,children:n}),e.jsx(Ue,{})]})})},"SelectContent");pe.displayName="SelectContent";const we=h(({className:t,...n})=>e.jsx(Mo,{"data-slot":"select-label",className:J(j.label,t),...n}),"SelectLabel");we.displayName="SelectLabel";const k=h(({className:t,children:n,...o})=>e.jsxs(Oo,{"data-slot":"select-item",className:J(j.item,t),...o,children:[e.jsx("span",{className:j.itemIndicator,children:e.jsx(Lo,{children:e.jsx(Ft,{})})}),e.jsx(Ao,{children:n})]}),"SelectItem");k.displayName="SelectItem";const He=h(({className:t,...n})=>e.jsx(Vo,{"data-slot":"select-separator",className:J(j.separator,t),...n}),"SelectSeparator");He.displayName="SelectSeparator";const Fe=h(({className:t,...n})=>e.jsx(Do,{"data-slot":"select-scroll-up-button",className:J(j.scrollButton,t),...n,children:e.jsx(Ho,{})}),"SelectScrollUpButton");Fe.displayName="SelectScrollUpButton";const Ue=h(({className:t,...n})=>e.jsx(Bo,{"data-slot":"select-scroll-down-button",className:J(j.scrollButton,t),...n,children:e.jsx(Be,{})}),"SelectScrollDownButton");Ue.displayName="SelectScrollDownButton";const Bt=h(({label:t,id:n,error:o,hint:c,placeholder:i,options:p,value:a,onChange:s,disabled:l=!1,required:u=!1,className:v})=>{const x=c?`${n}-hint`:void 0,T=o?`${n}-error`:void 0,P=[T,x].filter(Boolean).join(" ")||void 0,[b,d]=r.useState(""),[g,w]=r.useState(a);a!==g&&(w(a),a===void 0&&d(""));const m=a===void 0?b:String(a),f=h(N=>{if(d(N),s){const R=p.find(Q=>String(Q.value)===N);s(R?R.value:N)}},"handleValueChange");return e.jsxs("div",{className:J(j.container,v),children:[t&&e.jsxs(Re,{as:"label",htmlFor:n,className:j.fieldLabel,variant:"label",children:[t,u&&e.jsx("span",{className:j.required,"aria-hidden":"true",children:"*"})]}),e.jsxs("div",{className:j.input_container_wrapper,children:[e.jsx("div",{className:j.input_container,"data-input-container":!0,children:e.jsxs(At,{value:m,onValueChange:f,disabled:l,required:u,children:[e.jsxs(Lt,{id:n,"data-slot":"select-trigger",className:j.select_trigger,"aria-invalid":!!o||void 0,"aria-describedby":P,children:[e.jsx(de,{placeholder:i||"Selecione uma opção"}),e.jsx(Dt,{className:j.arrow,children:e.jsx(Be,{size:16})})]}),e.jsx(pe,{children:p.map(N=>e.jsx(k,{value:String(N.value),disabled:N.disabled,children:N.label},N.value))})]})}),c&&e.jsx(Re,{variant:"caption",className:j.hint,id:x,children:c}),o&&e.jsx(Re,{variant:"caption",className:j.error,id:T,children:o})]})]})},"SelectField");Bt.displayName="SelectField";ie.__docgenInfo={description:`Select com duas APIs:

- **Composta (shadcn):** sem \`options\`, \`Select\` é o \`Root\` do Radix e recebe
  \`SelectTrigger\`, \`SelectValue\`, \`SelectContent\`, \`SelectItem\`… como filhos.
- **Campo (legado):** com \`options\`, renderiza rótulo, dica, erro e a lista.

@component
@param {SelectProps} props - Props do \`Root\` do Radix ou, com \`options\`, do campo.
@returns {JSX.Element} O select.

@example
// Composta
<Select value={fruta} onValueChange={setFruta}>
  <SelectTrigger aria-label="Fruta">
    <SelectValue placeholder="Escolha uma fruta" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="maca">Maçã</SelectItem>
    <SelectItem value="banana">Banana</SelectItem>
  </SelectContent>
</Select>

@example
// Campo (legado)
<Select
  id="status"
  label="Status"
  value={status}
  onChange={setStatus}
  options={[
    { value: "active", label: "Ativo" },
    { value: "inactive", label: "Inativo" },
  ]}
  required
/>`,methods:[],displayName:"Select"};xe.__docgenInfo={description:`Agrupa itens do \`SelectContent\`, normalmente com um \`SelectLabel\`.

@component
@param {SelectGroupProps} props - Props do \`Group\` do Radix.
@returns {JSX.Element} O grupo.

@example
<SelectGroup>
  <SelectLabel>Frutas</SelectLabel>
  <SelectItem value="maca">Maçã</SelectItem>
</SelectGroup>`,methods:[],displayName:"SelectGroup"};de.__docgenInfo={description:`Mostra o valor escolhido dentro do \`SelectTrigger\` (ou o \`placeholder\`).

@component
@param {SelectValueProps} props - Props do \`Value\` do Radix.
@returns {JSX.Element} O valor.

@example
<SelectValue placeholder="Escolha" />`,methods:[],displayName:"SelectValue"};be.__docgenInfo={description:`Botão que abre o select, com a aparência de campo do shadcn.

@component
@param {SelectTriggerProps} props - Props do \`Trigger\` do Radix.
@param {"sm" | "default"} [props.size="default"] - Altura do campo.
@returns {JSX.Element} O gatilho.

@example
<SelectTrigger size="sm" aria-label="Ordenar">
  <SelectValue placeholder="Ordenar por" />
</SelectTrigger>`,methods:[],displayName:"SelectTrigger",props:{size:{defaultValue:{value:'"default"',computed:!1},required:!1}}};pe.__docgenInfo={description:`Lista flutuante de opções. Renderiza num portal (respeita o
\`PortalContainerProvider\`).

@component
@param {SelectContentProps} props - Props do \`Content\` do Radix.
@param {"popper" | "item-aligned"} [props.position="popper"] - Posicionamento da lista.
@returns {JSX.Element} O conteúdo.

@example
<SelectContent>
  <SelectItem value="a">A</SelectItem>
</SelectContent>`,methods:[],displayName:"SelectContent",props:{position:{defaultValue:{value:'"popper"',computed:!1},required:!1}}};we.__docgenInfo={description:`Título de um \`SelectGroup\`.

@component
@param {SelectLabelProps} props - Props do \`Label\` do Radix.
@returns {JSX.Element} O rótulo.

@example
<SelectLabel>Frutas</SelectLabel>`,methods:[],displayName:"SelectLabel"};k.__docgenInfo={description:`Opção do select, com marca de seleção à direita.

@component
@param {SelectItemProps} props - Props do \`Item\` do Radix (\`value\` obrigatório).
@returns {JSX.Element} O item.

@example
<SelectItem value="maca">Maçã</SelectItem>`,methods:[],displayName:"SelectItem"};He.__docgenInfo={description:`Linha divisória entre grupos de opções.

@component
@param {SelectSeparatorProps} props - Props do \`Separator\` do Radix.
@returns {JSX.Element} O separador.

@example
<SelectSeparator />`,methods:[],displayName:"SelectSeparator"};Fe.__docgenInfo={description:`Seta de rolagem para cima, quando a lista não cabe.

@component
@param {SelectScrollUpButtonProps} props - Props do \`ScrollUpButton\` do Radix.
@returns {JSX.Element} O botão de rolagem.

@example
<SelectScrollUpButton />`,methods:[],displayName:"SelectScrollUpButton"};Ue.__docgenInfo={description:`Seta de rolagem para baixo, quando a lista não cabe.

@component
@param {SelectScrollDownButtonProps} props - Props do \`ScrollDownButton\` do Radix.
@returns {JSX.Element} O botão de rolagem.

@example
<SelectScrollDownButton />`,methods:[],displayName:"SelectScrollDownButton"};const Vn={title:"Components/inputs/Select",component:ie,tags:["autodocs"],parameters:{docs:{description:{component:"Duas APIs: a composta do shadcn (`Select` + `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`…) e a de campo (legado), com `options`, `label`, `hint` e `error`."}}},argTypes:{label:{control:{type:"text"},description:"Rótulo do campo (API de campo)"},id:{control:{type:"text"},description:"ID do gatilho (API de campo)"},error:{control:{type:"text"},description:"Mensagem de erro (API de campo)"},hint:{control:{type:"text"},description:"Texto de ajuda (API de campo)"},placeholder:{control:{type:"text"},description:"Texto quando nada está escolhido"},disabled:{control:{type:"boolean"},description:"Desabilita o select"},required:{control:{type:"boolean"},description:"Marca o campo como obrigatório"}}},Vt=[{value:"option1",label:"Primeira opção"},{value:"option2",label:"Segunda opção"},{value:"option3",label:"Terceira opção"},{value:"option4",label:"Quarta opção",disabled:!0}],fe={name:"Composto (shadcn)",render:h(()=>e.jsxs(ie,{defaultValue:"banana",children:[e.jsx(be,{"aria-label":"Fruta",style:{width:200},children:e.jsx(de,{placeholder:"Escolha uma fruta"})}),e.jsxs(pe,{children:[e.jsxs(xe,{children:[e.jsx(we,{children:"Frutas"}),e.jsx(k,{value:"maca",children:"Maçã"}),e.jsx(k,{value:"banana",children:"Banana"}),e.jsx(k,{value:"uva",children:"Uva"})]}),e.jsx(He,{}),e.jsxs(xe,{children:[e.jsx(we,{children:"Legumes"}),e.jsx(k,{value:"cenoura",children:"Cenoura"}),e.jsx(k,{value:"abobora",disabled:!0,children:"Abóbora"})]})]})]}),"render")},Se={name:"Composto: pequeno e inválido",render:h(()=>e.jsxs(ie,{children:[e.jsx(be,{size:"sm","aria-label":"Ordenar","aria-invalid":"true",children:e.jsx(de,{placeholder:"Ordenar por"})}),e.jsxs(pe,{children:[e.jsx(k,{value:"recentes",children:"Mais recentes"}),e.jsx(k,{value:"antigos",children:"Mais antigos"})]})]}),"render")},he={name:"Campo (legado)",args:{label:"Selecione uma opção",id:"select-default",options:Vt,placeholder:"Escolha uma opção..."}},ge={name:"Campo com erro",args:{label:"Status",id:"select-error",options:Vt,required:!0,error:"Escolha um status."}};var Ke,qe,ze;fe.parameters={...fe.parameters,docs:{...(Ke=fe.parameters)==null?void 0:Ke.docs,source:{originalSource:`{
  name: "Composto (shadcn)",
  render: () => <Select defaultValue="banana">
      <SelectTrigger aria-label="Fruta" style={{
      width: 200
    }}>
        <SelectValue placeholder="Escolha uma fruta" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Frutas</SelectLabel>
          <SelectItem value="maca">Maçã</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="uva">Uva</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Legumes</SelectLabel>
          <SelectItem value="cenoura">Cenoura</SelectItem>
          <SelectItem value="abobora" disabled>
            Abóbora
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
}`,...(ze=(qe=fe.parameters)==null?void 0:qe.docs)==null?void 0:ze.source}}};var $e,Xe,Je;Se.parameters={...Se.parameters,docs:{...($e=Se.parameters)==null?void 0:$e.docs,source:{originalSource:`{
  name: "Composto: pequeno e inválido",
  render: () => <Select>
      <SelectTrigger size="sm" aria-label="Ordenar" aria-invalid="true">
        <SelectValue placeholder="Ordenar por" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="recentes">Mais recentes</SelectItem>
        <SelectItem value="antigos">Mais antigos</SelectItem>
      </SelectContent>
    </Select>
}`,...(Je=(Xe=Se.parameters)==null?void 0:Xe.docs)==null?void 0:Je.source}}};var Ye,Ze,Qe;he.parameters={...he.parameters,docs:{...(Ye=he.parameters)==null?void 0:Ye.docs,source:{originalSource:`{
  name: "Campo (legado)",
  args: {
    label: "Selecione uma opção",
    id: "select-default",
    options: mockOptions,
    placeholder: "Escolha uma opção..."
  }
}`,...(Qe=(Ze=he.parameters)==null?void 0:Ze.docs)==null?void 0:Qe.source}}};var et,tt,ot;ge.parameters={...ge.parameters,docs:{...(et=ge.parameters)==null?void 0:et.docs,source:{originalSource:`{
  name: "Campo com erro",
  args: {
    label: "Status",
    id: "select-error",
    options: mockOptions,
    required: true,
    error: "Escolha um status."
  }
}`,...(ot=(tt=ge.parameters)==null?void 0:tt.docs)==null?void 0:ot.source}}};const kn=["Composed","ComposedSmallInvalid","Default","WithError"];export{fe as Composed,Se as ComposedSmallInvalid,he as Default,ge as WithError,kn as __namedExportsOrder,Vn as default};
