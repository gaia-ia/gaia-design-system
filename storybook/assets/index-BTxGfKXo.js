var P=Object.defineProperty;var r=(a,e)=>P(a,"name",{value:e,configurable:!0});import{j as u}from"./jsx-runtime-CI4hjjks.js";import{c as g}from"./clsx-DBe7CcG5.js";import{r as p}from"./index-BTKtewIM.js";import{c as k}from"./index-CVxSsH6X.js";import{u as j}from"./index-zmhDRtRR.js";import{u as C}from"./index-Dpt15Cmv.js";import{P as I}from"./index-DnXgWLmA.js";var N=Object.defineProperty,l=r((a,e)=>N(a,"name",{value:e,configurable:!0}),"__name"),R="Avatar",[S,na]=k(R),m={Idle:"idle",Loading:"loading",Loaded:"loaded",Error:"error"},h=[0,()=>{}],[y,x]=S(R),F=p.forwardRef(l(r(function(e,o){const{__scopeAvatar:i,...n}=e,[t,d]=p.useState(m.Idle),[c,s]=L();return u.jsx(y,{scope:i,imageLoadingStatus:t,setImageLoadingStatus:d,imageCount:c,setImageCount:s,children:u.jsx(I.span,{...n,ref:o})})},"Avatar2"),"Avatar")),G="AvatarImage",w=p.forwardRef(l(r(function(e,o){const{__scopeAvatar:i,src:n,onLoadingStatusChange:t,...d}=e,c=x(G,i);c.setImageCount;const s=E(n,{referrerPolicy:d.referrerPolicy,crossOrigin:d.crossOrigin,loadingStatus:c.imageLoadingStatus,setLoadingStatus:c.setImageLoadingStatus}),v=j(A=>{t==null||t(A)}),b=p.useRef(s);return C(()=>{const A=b.current;b.current=s,s!==A&&v(s)},[s,v]),s===m.Loaded?u.jsx(I.img,{...d,ref:o,src:n}):null},"AvatarImage2"),"AvatarImage")),T="AvatarFallback",O=p.forwardRef(l(r(function(e,o){const{__scopeAvatar:i,delayMs:n,...t}=e,d=x(T,i),[c,s]=p.useState(n===void 0);return p.useEffect(()=>{if(n!==void 0){const v=window.setTimeout(()=>s(!0),n);return()=>window.clearTimeout(v)}},[n]),c&&d.imageLoadingStatus!==m.Loaded?u.jsx(I.span,{...t,ref:o}):null},"AvatarFallback2"),"AvatarFallback"));function E(a,{loadingStatus:e,setLoadingStatus:o,referrerPolicy:i,crossOrigin:n}){return C(()=>{if(!a){o(m.Error);return}const t=new window.Image,d=l(s=>{const v=s.currentTarget;o(_(v))},"handleLoad"),c=l(()=>o(m.Error),"handleError");return t.addEventListener("load",d),t.addEventListener("error",c),i&&(t.referrerPolicy=i),t.crossOrigin=n??null,t.src=a,o(_(t)),()=>{t.removeEventListener("load",d),t.removeEventListener("error",c),o(m.Idle)}},[a,n,i,o]),e}r(E,"useImageLoadingStatus");l(E,"useImageLoadingStatus");function _(a){return a.complete?a.naturalWidth>0?m.Loaded:m.Error:m.Loading}r(_,"getImageLoadingStatus");l(_,"getImageLoadingStatus");function L(){return h}r(L,"useImageCount");l(L,"useImageCount");function M(a){}r(M,"useUpdateImageCount");l(M,"useUpdateImageCount");const B="_avatar_dj97f_3",q="_image_dj97f_24",z="_fallback_dj97f_32",U="_badge_dj97f_50",$="_group_dj97f_99",V="_groupCount_dj97f_105",f={avatar:B,image:q,fallback:z,badge:U,group:$,groupCount:V};function K({size:a="default",className:e,...o}){return u.jsx(F,{"data-slot":"avatar","data-size":a,className:g(f.avatar,e),...o})}r(K,"Avatar");function W({className:a,...e}){return u.jsx(w,{"data-slot":"avatar-image",className:g(f.image,a),...e})}r(W,"AvatarImage");function D({className:a,...e}){return u.jsx(O,{"data-slot":"avatar-fallback",className:g(f.fallback,a),...e})}r(D,"AvatarFallback");function H({className:a,...e}){return u.jsx("span",{"data-slot":"avatar-badge",className:g(f.badge,a),...e})}r(H,"AvatarBadge");function J({className:a,...e}){return u.jsx("div",{"data-slot":"avatar-group",className:g(f.group,a),...e})}r(J,"AvatarGroup");function Q({className:a,...e}){return u.jsx("div",{"data-slot":"avatar-group-count",className:g(f.groupCount,a),...e})}r(Q,"AvatarGroupCount");K.__docgenInfo={description:`Foto de perfil redonda com fallback (Radix Avatar), no padrão shadcn.

@component
@param {object} props - Props do Radix \`Avatar.Root\`.
@param {"default" | "sm" | "lg"} [props.size="default"] - Tamanho: 24, 32 ou 40px.
@returns {React.ReactElement} O avatar.

@example
<Avatar>
  <AvatarImage src="/foto.png" alt="Ana" />
  <AvatarFallback>AN</AvatarFallback>
</Avatar>`,methods:[],displayName:"Avatar",props:{size:{required:!1,tsType:{name:"union",raw:'"default" | "sm" | "lg"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"sm"'},{name:"literal",value:'"lg"'}]},description:"",defaultValue:{value:'"default"',computed:!1}}}};H.__docgenInfo={description:`Indicador no canto inferior direito do avatar (status, ícone).

@component
@param {React.ComponentProps<"span">} props - Props de \`span\`.
@returns {React.ReactElement} O badge.
@example
<AvatarBadge />`,methods:[],displayName:"AvatarBadge"};D.__docgenInfo={description:`Iniciais ou ícone mostrados quando a imagem falta.

@component
@param {React.ComponentProps<typeof AvatarPrimitive.Fallback>} props - Props do Radix \`Avatar.Fallback\`.
@returns {React.ReactElement} O fallback.
@example
<AvatarFallback>AN</AvatarFallback>`,methods:[],displayName:"AvatarFallback"};J.__docgenInfo={description:`Agrupa avatares sobrepostos.

@component
@param {React.ComponentProps<"div">} props - Props de \`div\`.
@returns {React.ReactElement} O grupo.
@example
<AvatarGroup>
  <Avatar>…</Avatar>
  <AvatarGroupCount>+3</AvatarGroupCount>
</AvatarGroup>`,methods:[],displayName:"AvatarGroup"};Q.__docgenInfo={description:`Contador de avatares restantes no fim do grupo.

@component
@param {React.ComponentProps<"div">} props - Props de \`div\`.
@returns {React.ReactElement} O contador.
@example
<AvatarGroupCount>+3</AvatarGroupCount>`,methods:[],displayName:"AvatarGroupCount"};W.__docgenInfo={description:`Imagem do avatar; some enquanto não carrega.

@component
@param {React.ComponentProps<typeof AvatarPrimitive.Image>} props - Props do Radix \`Avatar.Image\`.
@returns {React.ReactElement} A imagem.
@example
<AvatarImage src="/foto.png" alt="Ana" />`,methods:[],displayName:"AvatarImage"};export{K as A,W as a,D as b,H as c,J as d,Q as e};
