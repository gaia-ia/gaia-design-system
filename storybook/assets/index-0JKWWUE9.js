var g=Object.defineProperty;var o=(a,n)=>g(a,"name",{value:n,configurable:!0});import{j as t}from"./jsx-runtime-CI4hjjks.js";import{r as h}from"./index-BTKtewIM.js";import{c as d}from"./clsx-DBe7CcG5.js";import{c as S}from"./createLucideIcon-BG9rLDXY.js";import{S as b}from"./index-BKa2ZyKm.js";/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],w=S("loader-circle",y),x="_spinner_ozcvn_1",I={spinner:x};function m({className:a,...n}){return t.jsx(w,{"data-slot":"spinner",role:"status","aria-label":"Carregando",className:d(I.spinner,a),...n})}o(m,"Spinner");m.__docgenInfo={description:`Loading indicator: a spinning \`Loader2\` icon with \`role="status"\`.
Takes the current text color; default 16px; resize with \`style\` or \`className\` (the \`size\` prop is overridden by CSS).

@component
@param {SpinnerProps} props - Lucide icon props (SVG attributes, \`strokeWidth\`).
@param {string} [props["aria-label"]="Carregando"] - Accessible name announced by screen readers.
@param {string} [props.className] - Additional CSS class names.
@returns {JSX.Element} The spinner icon.

@example
<Spinner />

@example
<Button disabled>
  <Spinner data-icon="inline-start" />
  Salvando
</Button>`,methods:[],displayName:"Spinner"};const L="_button_pw8ne_1",k="_spinner_pw8ne_70",B="_variantDefault_pw8ne_80",C="_variantOutline_pw8ne_91",D="_variantSecondary_pw8ne_105",N="_variantGhost_pw8ne_115",T="_variantDestructive_pw8ne_126",X="_variantLink_pw8ne_140",V="_sizeDefault_pw8ne_152",j="_sizeXs_pw8ne_158",q="_sizeSm_pw8ne_170",R="_sizeLg_pw8ne_182",A="_sizeIcon_pw8ne_188",G="_sizeIconXs_pw8ne_194",E="_sizeIconSm_pw8ne_205",O="_sizeIconLg_pw8ne_211",e={button:L,spinner:k,variantDefault:B,variantOutline:C,variantSecondary:D,variantGhost:N,variantDestructive:T,variantLink:X,sizeDefault:V,sizeXs:j,sizeSm:q,sizeLg:R,sizeIcon:A,sizeIconXs:G,sizeIconSm:E,sizeIconLg:O},M={default:e.variantDefault,outline:e.variantOutline,secondary:e.variantSecondary,ghost:e.variantGhost,destructive:e.variantDestructive,link:e.variantLink},P={default:e.sizeDefault,xs:e.sizeXs,sm:e.sizeSm,lg:e.sizeLg,icon:e.sizeIcon,"icon-xs":e.sizeIconXs,"icon-sm":e.sizeIconSm,"icon-lg":e.sizeIconLg},v=h.forwardRef(({className:a,variant:n="default",size:r="default",asChild:l=!1,loading:u=!1,onClick:i,children:c,...f},_)=>{const z=l?b:"button",s=u&&!l;return t.jsx(z,{ref:_,"data-slot":"button","data-variant":n,"data-size":r,className:d(e.button,M[n],P[r],a),"data-loading":s?"":void 0,"aria-busy":u||void 0,"aria-disabled":s||void 0,...f,onClick:o(p=>{s?p.preventDefault():i==null||i(p)},"onClick"),children:s?t.jsxs(t.Fragment,{children:[c,t.jsx(m,{className:e.spinner,"aria-hidden":!0})]}):c})});v.displayName="Button";v.__docgenInfo={description:`A versatile button component with multiple visual variants and sizes.
Supports render delegation via the \`asChild\` prop using Radix UI's \`Slot\`.

@component
@param {ButtonProps} props - The button props.
@param {"default" | "outline" | "secondary" | "ghost" | "destructive" | "link"} [props.variant="default"] - The visual style variant of the button.
@param {"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"} [props.size="default"] - The size of the button.
@param {boolean} [props.asChild=false] - When true, delegates rendering to the child element via Radix \`Slot\`.
@param {boolean} [props.loading=false] - Shows a centered spinner, keeps the width and blocks clicks. With \`asChild\` only \`aria-busy\` is applied.
@param {string} [props.className] - Additional CSS class names to apply.
@returns {React.ReactElement} The rendered button element.

@remarks
As in native HTML, a button inside a \`<form>\` submits it. Pass
\`type="button"\` for any other action.

@example
<Button variant="default" size="sm">
  Click me
</Button>

@example
<Button type="submit" loading={isSaving}>
  Salvar
</Button>

@example
<Button variant="outline" asChild>
  <a href="/link">Navigate</a>
</Button>`,methods:[],displayName:"Button",props:{variant:{required:!1,tsType:{name:"union",raw:"keyof typeof buttonVariantClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"outline"},{name:"literal",value:"secondary"},{name:"literal",value:"ghost"},{name:"literal",value:"destructive"},{name:"literal",value:"link"}]},description:"",defaultValue:{value:'"default"',computed:!1}},size:{required:!1,tsType:{name:"union",raw:"keyof typeof buttonSizeClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"xs"},{name:"literal",value:"sm"},{name:"literal",value:"lg"},{name:"literal",value:"icon"},{name:"literal",value:'"icon-xs"'},{name:"literal",value:'"icon-sm"'},{name:"literal",value:'"icon-lg"'}]},description:"",defaultValue:{value:'"default"',computed:!1}},asChild:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},loading:{required:!1,tsType:{name:"boolean"},description:"Mostra um Spinner no lugar do texto, mantém a largura e ignora cliques.",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};export{v as B,w as L,m as S};
