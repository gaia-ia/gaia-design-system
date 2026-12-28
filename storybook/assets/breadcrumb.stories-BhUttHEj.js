var N=Object.defineProperty;var n=(r,a)=>N(r,"name",{value:a,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{c as d}from"./clsx-DBe7CcG5.js";import{C as S}from"./chevron-right-CpL6gCZO.js";import{E as A}from"./ellipsis-BYSoIcIE.js";import{S as C}from"./index-Is_GtufT.js";import{B as v}from"./index-DuU9YlST.js";import"./index-BTKtewIM.js";import"./createLucideIcon-BG9rLDXY.js";const w="_list_306oi_1",E="_item_306oi_17",H="_link_306oi_23",D="_page_306oi_39",O="_separator_306oi_44",R="_ellipsis_306oi_55",M="_ellipsisIcon_306oi_63",W="_srOnly_306oi_68",t={list:w,item:E,link:H,page:D,separator:O,ellipsis:R,ellipsisIcon:M,srOnly:W};function u({...r}){return e.jsx("nav",{"aria-label":"breadcrumb","data-slot":"breadcrumb",...r})}n(u,"Breadcrumb");function p({className:r,...a}){return e.jsx("ol",{"data-slot":"breadcrumb-list",className:d(t.list,r),...a})}n(p,"BreadcrumbList");function s({className:r,...a}){return e.jsx("li",{"data-slot":"breadcrumb-item",className:d(t.item,r),...a})}n(s,"BreadcrumbItem");function i({asChild:r,className:a,...B}){const P=r?C:"a";return e.jsx(P,{"data-slot":"breadcrumb-link",className:d(!r&&t.link,a),...B})}n(i,"BreadcrumbLink");function b({className:r,...a}){return e.jsx("span",{"data-slot":"breadcrumb-page",role:"link","aria-disabled":"true","aria-current":"page",className:d(t.page,r),...a})}n(b,"BreadcrumbPage");function o({children:r,className:a,...B}){return e.jsx("li",{"data-slot":"breadcrumb-separator",role:"presentation","aria-hidden":"true",className:d(t.separator,a),...B,children:r??e.jsx(S,{})})}n(o,"BreadcrumbSeparator");function y({className:r,...a}){return e.jsxs("span",{"data-slot":"breadcrumb-ellipsis",role:"presentation","aria-hidden":"true",className:d(t.ellipsis,r),...a,children:[e.jsx(A,{className:t.ellipsisIcon}),e.jsx("span",{className:t.srOnly,children:"Mais"})]})}n(y,"BreadcrumbEllipsis");u.__docgenInfo={description:`Root navigation landmark for breadcrumb trails.

@component
@param props - Props passed to the underlying \`<nav>\` element.
@returns A \`<nav aria-label="breadcrumb">\` wrapper.

@example
<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Atual</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,methods:[],displayName:"Breadcrumb"};y.__docgenInfo={description:`Collapsed breadcrumb indicator for truncated paths.

Renders a \`<MoreHorizontal>\` icon with a screen-reader-only label.

@component
@param className - Additional class names.
@param props - Props passed to the underlying \`<span>\` element.
@returns A 36×36 icon placeholder indicating hidden steps.

@example
<BreadcrumbItem>
  <BreadcrumbEllipsis />
</BreadcrumbItem>`,methods:[],displayName:"BreadcrumbEllipsis"};s.__docgenInfo={description:`A single breadcrumb entry wrapping a link or page label.

@component
@param className - Additional class names.
@param props - Props passed to the underlying \`<li>\` element.
@returns A styled \`<li>\` for one breadcrumb step.`,methods:[],displayName:"BreadcrumbItem"};i.__docgenInfo={description:`A navigable link within a breadcrumb trail.

Supports \`asChild\` to delegate rendering to a custom element (e.g. a router \`<Link>\`).

@component
@param asChild - When \`true\`, merges props onto the immediate child element via \`Slot\`.
@param className - Additional class names.
@param props - Props passed to the underlying \`<a>\` or slot element.
@returns A styled anchor with a hover color transition.

@example
<BreadcrumbLink href="/">Home</BreadcrumbLink>

@example
<BreadcrumbLink asChild><Link to="/">Home</Link></BreadcrumbLink>`,methods:[],displayName:"BreadcrumbLink",props:{asChild:{required:!1,tsType:{name:"boolean"},description:""}}};p.__docgenInfo={description:`Ordered list that lays out breadcrumb items horizontally with wrapping.

@component
@param className - Additional class names.
@param props - Props passed to the underlying \`<ol>\` element.
@returns A styled \`<ol>\` for breadcrumb items.`,methods:[],displayName:"BreadcrumbList"};b.__docgenInfo={description:`Non-interactive label for the current page in the breadcrumb trail.

Marked with \`aria-current="page"\` and \`aria-disabled="true"\`.

@component
@param className - Additional class names.
@param props - Props passed to the underlying \`<span>\` element.
@returns A foreground-colored \`<span>\` for the active breadcrumb step.

@example
<BreadcrumbPage>Detalhes do produto</BreadcrumbPage>`,methods:[],displayName:"BreadcrumbPage"};o.__docgenInfo={description:`Visual separator between breadcrumb items.

Defaults to a \`<ChevronRight>\` icon; pass custom \`children\` to override.

@component
@param children - Custom separator content. Defaults to \`<ChevronRight />\`.
@param className - Additional class names.
@param props - Props passed to the underlying \`<li>\` element.
@returns A presentational \`<li>\` that renders a separator icon.

@example
<BreadcrumbSeparator />
<BreadcrumbSeparator>/</BreadcrumbSeparator>`,methods:[],displayName:"BreadcrumbSeparator"};const z="_panel_1xw03_7",T={panel:z},q=n(r=>e.jsx("div",{className:T.panel,children:e.jsx(r,{})}),"ThemeDecorator"),Y={title:"Components/general/Breadcrumb",tags:["autodocs"],decorators:[q]},m={render:n(()=>e.jsx(u,{children:e.jsxs(p,{children:[e.jsx(s,{children:e.jsx(i,{href:"/",children:"Home"})}),e.jsx(o,{}),e.jsx(s,{children:e.jsx(i,{href:"/produtos",children:"Produtos"})}),e.jsx(o,{}),e.jsx(s,{children:e.jsx(i,{href:"/produtos/categoria",children:"Categoria"})}),e.jsx(o,{}),e.jsx(s,{children:e.jsx(b,{children:"Página atual"})})]})}),"render")},c={render:n(()=>e.jsx(u,{children:e.jsxs(p,{children:[e.jsx(s,{children:e.jsx(i,{href:"/",children:"Home"})}),e.jsx(o,{}),e.jsx(s,{children:e.jsx(y,{})}),e.jsx(o,{}),e.jsx(s,{children:e.jsx(b,{children:"Página atual"})})]})}),"render")},l={render:n(()=>e.jsx(u,{children:e.jsxs(p,{children:[e.jsx(s,{children:e.jsx(i,{asChild:!0,children:e.jsx(v,{type:"button",children:"Home"})})}),e.jsx(o,{}),e.jsx(s,{children:e.jsx(b,{children:"Página atual"})})]})}),"render")};var h,g,x;m.parameters={...m.parameters,docs:{...(h=m.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/produtos">Produtos</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/produtos/categoria">Categoria</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Página atual</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
}`,...(x=(g=m.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};var j,f,_;c.parameters={...c.parameters,docs:{...(j=c.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Página atual</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
}`,...(_=(f=c.parameters)==null?void 0:f.docs)==null?void 0:_.source}}};var I,k,L;l.parameters={...l.parameters,docs:{...(I=l.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Button type="button">Home</Button>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Página atual</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
}`,...(L=(k=l.parameters)==null?void 0:k.docs)==null?void 0:L.source}}};const Z=["Default","WithEllipsis","AsChildLink"];export{l as AsChildLink,m as Default,c as WithEllipsis,Z as __namedExportsOrder,Y as default};
