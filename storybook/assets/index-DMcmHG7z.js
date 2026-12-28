var d=Object.defineProperty;var l=(o,n)=>d(o,"name",{value:n,configurable:!0});import{r as b}from"./index-BTKtewIM.js";import{c as m}from"./clsx-DBe7CcG5.js";const i="_text_7k7n7_1",c="_body_7k7n7_9",u="_body_medium_7k7n7_10",r="_body_bold_7k7n7_11",y="_small_body_7k7n7_15",p="_small_body_medium_7k7n7_16",k="_small_body_bold_7k7n7_17",f="_label_7k7n7_18",g="_button_7k7n7_19",x="_link_7k7n7_20",S="_caption_7k7n7_24",B="_caption_bold_7k7n7_25",v="_toneStrong_7k7n7_71",h="_toneDefault_7k7n7_75",M="_toneSoft_7k7n7_79",D="_toneMuted_7k7n7_83",E="_toneSubtle_7k7n7_87",t={text:i,body:c,body_medium:u,body_bold:r,small_body:y,small_body_medium:p,small_body_bold:k,label:f,button:g,link:x,caption:S,caption_bold:B,toneStrong:v,toneDefault:h,toneSoft:M,toneMuted:D,toneSubtle:E},T={strong:t.toneStrong,default:t.toneDefault,soft:t.toneSoft,muted:t.toneMuted,subtle:t.toneSubtle},q=l(({children:o,className:n,as:a="span",variant:_="body",tone:e,...s})=>b.createElement(a,{className:m(t.text,t[_],e&&T[e],n),...s},o),"Body");q.__docgenInfo={description:`Typography component that renders text with semantic HTML and consistent styling.

It supports multiple visual variants and HTML tag options, making it suitable for general
text, captions, labels, links, and headings.

@component
@example
<Body variant="small_body_bold">Bold small text</Body>

@example
<Body as="label" htmlFor="email" variant="label">Email Address</Body>

@example
<Body as="p" variant="caption" tone="muted">Updated 2 hours ago</Body>`,methods:[],displayName:"Body",props:{as:{defaultValue:{value:'"span"',computed:!1},required:!1},variant:{defaultValue:{value:'"body"',computed:!1},required:!1}}};export{q as B};
