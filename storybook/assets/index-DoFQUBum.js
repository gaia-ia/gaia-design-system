var r=Object.defineProperty;var s=(e,n)=>r(e,"name",{value:n,configurable:!0});import{r as u}from"./index-BTKtewIM.js";import{c as d}from"./clsx-DBe7CcG5.js";const h="_text_125hv_1",c="_display_125hv_10",p="_headline_125hv_14",f="_title_125hv_18",v="_subheading_125hv_22",b="_subtitle_125hv_27",m="_toneStrong_125hv_59",g="_toneDefault_125hv_63",S="_toneSoft_125hv_67",x="_toneMuted_125hv_71",y="_toneSubtle_125hv_75",t={text:h,display:c,headline:p,title:f,"subheading-bold":"_subheading-bold_125hv_22",subheading:v,subtitle:b,"subtitle-small":"_subtitle-small_125hv_31",toneStrong:m,toneDefault:g,toneSoft:S,toneMuted:x,toneSubtle:y},T={strong:t.toneStrong,default:t.toneDefault,soft:t.toneSoft,muted:t.toneMuted,subtle:t.toneSubtle},l=s(({children:e,className:n,as:a="span",variant:i="title",tone:o,..._})=>u.createElement(a,{className:d(t.text,t[i],o&&T[o],n),..._},e),"Title");l.displayName="Title";l.__docgenInfo={description:`Typography component for rendering styled titles or headings.

Allows control over both semantic tag (\`as\`) and visual style (\`variant\`).
Designed for section headers, page titles, or smaller contextual headings.

@component
@example
<Title as="h2" variant="subtitle">Profile</Title>

@example
<Title as="h1" variant="title">Dashboard</Title>

@example
<Title as="h3" variant="subtitle" tone="soft">Last 30 days</Title>`,methods:[],displayName:"Title",props:{as:{defaultValue:{value:'"span"',computed:!1},required:!1},variant:{defaultValue:{value:'"title"',computed:!1},required:!1}}};export{l as T};
