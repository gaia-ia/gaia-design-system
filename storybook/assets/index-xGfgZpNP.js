var S=Object.defineProperty;var r=(a,t)=>S(a,"name",{value:t,configurable:!0});import{j as s}from"./jsx-runtime-CI4hjjks.js";import{c as i}from"./clsx-DBe7CcG5.js";import{r as c}from"./index-BTKtewIM.js";import{c as L}from"./index-Dmcs-aFu.js";import{u as h}from"./index-eiDu6-Zx.js";import{u as g}from"./index-LmH21IaA.js";import{P as f}from"./index-CyvmFZYu.js";import{s as y}from"./index-DcRoteZV.js";function P(){return y.useSyncExternalStore(j,()=>!0,()=>!1)}r(P,"useIsHydrated");function j(){return()=>{}}r(j,"subscribe");var A="Avatar",[F,sa]=L(A),[w,R]=F(A),b=c.forwardRef((a,t)=>{const{__scopeAvatar:n,...o}=a,[d,e]=c.useState("idle");return s.jsx(w,{scope:n,imageLoadingStatus:d,onImageLoadingStatusChange:e,children:s.jsx(f.span,{...o,ref:t})})});b.displayName=A;var C="AvatarImage",I=c.forwardRef((a,t)=>{const{__scopeAvatar:n,src:o,onLoadingStatusChange:d=r(()=>{},"onLoadingStatusChange"),...e}=a,m=R(C,n),u=G(o,e),l=h(v=>{d(v),m.onImageLoadingStatusChange(v)});return g(()=>{u!=="idle"&&l(u)},[u,l]),u==="loaded"?s.jsx(f.img,{...e,ref:t,src:o}):null});I.displayName=C;var E="AvatarFallback",k=c.forwardRef((a,t)=>{const{__scopeAvatar:n,delayMs:o,...d}=a,e=R(E,n),[m,u]=c.useState(o===void 0);return c.useEffect(()=>{if(o!==void 0){const l=window.setTimeout(()=>u(!0),o);return()=>window.clearTimeout(l)}},[o]),m&&e.imageLoadingStatus!=="loaded"?s.jsx(f.span,{...d,ref:t}):null});k.displayName=E;function x(a,t){return a?t?(a.src!==t&&(a.src=t),a.complete&&a.naturalWidth>0?"loaded":"loading"):"error":"idle"}r(x,"resolveLoadingStatus");function G(a,{referrerPolicy:t,crossOrigin:n}){const o=P(),d=c.useRef(null),e=o?(d.current||(d.current=new window.Image),d.current):null,[m,u]=c.useState(()=>x(e,a));return g(()=>{u(x(e,a))},[e,a]),g(()=>{const l=r(N=>()=>{u(N)},"updateStatus");if(!e)return;const v=l("loaded"),_=l("error");return e.addEventListener("load",v),e.addEventListener("error",_),t&&(e.referrerPolicy=t),typeof n=="string"&&(e.crossOrigin=n),()=>{e.removeEventListener("load",v),e.removeEventListener("error",_)}},[e,n,t]),m}r(G,"useImageLoadingStatus");var M=b,T=I,B=k;const O="_avatar_1unrg_3",q="_image_1unrg_24",z="_fallback_1unrg_32",$="_badge_1unrg_50",H="_group_1unrg_99",V="_groupCount_1unrg_105",p={avatar:O,image:q,fallback:z,badge:$,group:H,groupCount:V};function K({size:a="default",className:t,...n}){return s.jsx(M,{"data-slot":"avatar","data-size":a,className:i(p.avatar,t),...n})}r(K,"Avatar");function W({className:a,...t}){return s.jsx(T,{"data-slot":"avatar-image",className:i(p.image,a),...t})}r(W,"AvatarImage");function D({className:a,...t}){return s.jsx(B,{"data-slot":"avatar-fallback",className:i(p.fallback,a),...t})}r(D,"AvatarFallback");function J({className:a,...t}){return s.jsx("span",{"data-slot":"avatar-badge",className:i(p.badge,a),...t})}r(J,"AvatarBadge");function Q({className:a,...t}){return s.jsx("div",{"data-slot":"avatar-group",className:i(p.group,a),...t})}r(Q,"AvatarGroup");function U({className:a,...t}){return s.jsx("div",{"data-slot":"avatar-group-count",className:i(p.groupCount,a),...t})}r(U,"AvatarGroupCount");K.__docgenInfo={description:`Foto de perfil redonda com fallback (Radix Avatar), no padrão shadcn.

@component
@param {object} props - Props do Radix \`Avatar.Root\`.
@param {"default" | "sm" | "lg"} [props.size="default"] - Tamanho: 24, 32 ou 40px.
@returns {React.ReactElement} O avatar.

@example
<Avatar>
  <AvatarImage src="/foto.png" alt="Ana" />
  <AvatarFallback>AN</AvatarFallback>
</Avatar>`,methods:[],displayName:"Avatar",props:{size:{required:!1,tsType:{name:"union",raw:'"default" | "sm" | "lg"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"sm"'},{name:"literal",value:'"lg"'}]},description:"",defaultValue:{value:'"default"',computed:!1}}}};J.__docgenInfo={description:`Indicador no canto inferior direito do avatar (status, ícone).

@component
@param {React.ComponentProps<"span">} props - Props de \`span\`.
@returns {React.ReactElement} O badge.
@example
<AvatarBadge />`,methods:[],displayName:"AvatarBadge"};D.__docgenInfo={description:`Iniciais ou ícone mostrados quando a imagem falta.

@component
@param {React.ComponentProps<typeof AvatarPrimitive.Fallback>} props - Props do Radix \`Avatar.Fallback\`.
@returns {React.ReactElement} O fallback.
@example
<AvatarFallback>AN</AvatarFallback>`,methods:[],displayName:"AvatarFallback"};Q.__docgenInfo={description:`Agrupa avatares sobrepostos.

@component
@param {React.ComponentProps<"div">} props - Props de \`div\`.
@returns {React.ReactElement} O grupo.
@example
<AvatarGroup>
  <Avatar>…</Avatar>
  <AvatarGroupCount>+3</AvatarGroupCount>
</AvatarGroup>`,methods:[],displayName:"AvatarGroup"};U.__docgenInfo={description:`Contador de avatares restantes no fim do grupo.

@component
@param {React.ComponentProps<"div">} props - Props de \`div\`.
@returns {React.ReactElement} O contador.
@example
<AvatarGroupCount>+3</AvatarGroupCount>`,methods:[],displayName:"AvatarGroupCount"};W.__docgenInfo={description:`Imagem do avatar; some enquanto não carrega.

@component
@param {React.ComponentProps<typeof AvatarPrimitive.Image>} props - Props do Radix \`Avatar.Image\`.
@returns {React.ReactElement} A imagem.
@example
<AvatarImage src="/foto.png" alt="Ana" />`,methods:[],displayName:"AvatarImage"};export{K as A,W as a,D as b,J as c,Q as d,U as e};
