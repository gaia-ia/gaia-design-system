import{j as u}from"./jsx-runtime-CI4hjjks.js";import{r as c}from"./index-BTKtewIM.js";import{c as m}from"./clsx-DBe7CcG5.js";import{S as d}from"./index-Is_GtufT.js";const v="_button_rz1rq_1",p="_variantDefault_rz1rq_58",z="_variantOutline_rz1rq_69",f="_variantSecondary_rz1rq_83",_="_variantGhost_rz1rq_93",g="_variantDestructive_rz1rq_104",h="_variantLink_rz1rq_118",S="_sizeDefault_rz1rq_130",y="_sizeXs_rz1rq_136",q="_sizeSm_rz1rq_148",I="_sizeLg_rz1rq_160",b="_sizeIcon_rz1rq_166",x="_sizeIconXs_rz1rq_172",D="_sizeIconSm_rz1rq_183",L="_sizeIconLg_rz1rq_189",e={button:v,variantDefault:p,variantOutline:z,variantSecondary:f,variantGhost:_,variantDestructive:g,variantLink:h,sizeDefault:S,sizeXs:y,sizeSm:q,sizeLg:I,sizeIcon:b,sizeIconXs:x,sizeIconSm:D,sizeIconLg:L},k={default:e.variantDefault,outline:e.variantOutline,secondary:e.variantSecondary,ghost:e.variantGhost,destructive:e.variantDestructive,link:e.variantLink},C={default:e.sizeDefault,xs:e.sizeXs,sm:e.sizeSm,lg:e.sizeLg,icon:e.sizeIcon,"icon-xs":e.sizeIconXs,"icon-sm":e.sizeIconSm,"icon-lg":e.sizeIconLg},n=c.forwardRef(({className:s,variant:t="default",size:a="default",asChild:i=!1,...r},o)=>{const l=i?d:"button";return u.jsx(l,{ref:o,"data-slot":"button","data-variant":t,"data-size":a,className:m(e.button,k[t],C[a],s),...r})});n.displayName="Button";n.__docgenInfo={description:`A versatile button component with multiple visual variants and sizes.
Supports render delegation via the \`asChild\` prop using Radix UI's \`Slot\`.

@component
@param {ButtonProps} props - The button props.
@param {"default" | "outline" | "secondary" | "ghost" | "destructive" | "link"} [props.variant="default"] - The visual style variant of the button.
@param {"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"} [props.size="default"] - The size of the button.
@param {boolean} [props.asChild=false] - When true, delegates rendering to the child element via Radix \`Slot\`.
@param {string} [props.className] - Additional CSS class names to apply.
@returns {React.ReactElement} The rendered button element.

@example
<Button variant="default" size="sm">
  Click me
</Button>

@example
<Button variant="outline" asChild>
  <a href="/link">Navigate</a>
</Button>`,methods:[],displayName:"Button",props:{variant:{required:!1,tsType:{name:"union",raw:"keyof typeof buttonVariantClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"outline"},{name:"literal",value:"secondary"},{name:"literal",value:"ghost"},{name:"literal",value:"destructive"},{name:"literal",value:"link"}]},description:"",defaultValue:{value:'"default"',computed:!1}},size:{required:!1,tsType:{name:"union",raw:"keyof typeof buttonSizeClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"xs"},{name:"literal",value:"sm"},{name:"literal",value:"lg"},{name:"literal",value:"icon"},{name:"literal",value:'"icon-xs"'},{name:"literal",value:'"icon-sm"'},{name:"literal",value:'"icon-lg"'}]},description:"",defaultValue:{value:'"default"',computed:!1}},asChild:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};export{n as B};
