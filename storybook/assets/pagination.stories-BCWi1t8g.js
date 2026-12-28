var D=Object.defineProperty;var i=(a,n)=>D(a,"name",{value:n,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{r as V}from"./index-BTKtewIM.js";import{B as P}from"./index-DuU9YlST.js";import{c as p}from"./clsx-DBe7CcG5.js";import{C as L}from"./chevron-left-USud8Gz4.js";import{E as F}from"./ellipsis-BYSoIcIE.js";import{C as R}from"./chevron-right-CpL6gCZO.js";import"./index-Is_GtufT.js";import"./createLucideIcon-BG9rLDXY.js";const H="_pagination_t7471_1",O="_paginationContent_t7471_8",U="_paginationLink_t7471_15",W="_prevNext_t7471_19",$="_ellipsis_t7471_23",G="_ellipsisIcon_t7471_32",r={pagination:H,paginationContent:O,paginationLink:U,prevNext:W,ellipsis:$,ellipsisIcon:G};function v({className:a,...n}){return e.jsx("nav",{role:"navigation","aria-label":"Paginação","data-slot":"pagination",className:p(r.pagination,a),...n})}i(v,"Pagination");function f({className:a,...n}){return e.jsx("ul",{"data-slot":"pagination-content",className:p(r.paginationContent,a),...n})}i(f,"PaginationContent");function s(a){return e.jsx("li",{"data-slot":"pagination-item",...a})}i(s,"PaginationItem");function d({className:a,isActive:n,size:t="icon",...g}){return e.jsx(P,{variant:n?"outline":"ghost",size:t,"data-slot":"pagination-link","data-active":n,"aria-current":n?"page":void 0,className:p(r.paginationLink,a),...g})}i(d,"PaginationLink");function x({className:a,children:n,...t}){return e.jsx(P,{"aria-label":"Ir para a página anterior",size:"icon",variant:"ghost","data-slot":"pagination-previous",className:p(r.prevNext,a),...t,children:n??e.jsx(L,{"aria-hidden":!0})})}i(x,"PaginationPrevious");function C({className:a,children:n,...t}){return e.jsx(P,{"aria-label":"Ir para a próxima página",size:"icon",variant:"ghost","data-slot":"pagination-next",className:p(r.prevNext,a),...t,children:n??e.jsx(R,{"aria-hidden":!0})})}i(C,"PaginationNext");function y({className:a,...n}){return e.jsx("span",{"aria-hidden":!0,"data-slot":"pagination-ellipsis",className:p(r.ellipsis,a),...n,children:e.jsx(F,{className:r.ellipsisIcon,"aria-hidden":!0})})}i(y,"PaginationEllipsis");function w({page:a,totalPages:n,setPage:t,...g}){const l=Math.max(1,Math.floor(n));let h=!1;return e.jsx(v,{...g,children:e.jsxs(f,{children:[e.jsx(s,{children:e.jsx(x,{onClick:i(()=>t(u=>Math.max(u-1,1)),"onClick"),disabled:a<=1})}),[...Array(l)].map((u,q)=>{const o=q+1,z=o===1,J=o===l,X=Math.abs(o-a)<=1,B=a<=2&&o<=3,M=a>=l-2&&o>=l-2;return z||J||X||B||M?(h=!1,e.jsx(s,{children:e.jsx(d,{isActive:a===o,onClick:i(()=>t(o),"onClick"),children:o})},o)):h?null:(h=!0,e.jsx(s,{children:e.jsx(y,{})},`ellipsis-${o}`))}),e.jsx(s,{children:e.jsx(C,{onClick:i(()=>t(u=>Math.min(u+1,l)),"onClick"),disabled:a>=l})})]})})}i(w,"PaginationAll");v.__docgenInfo={description:`The root container for the pagination component.

Adds \`aria-label="Paginação"\` (override with your own \`aria-label\`) and
applies layout styles.

@component
@param {React.ComponentProps<"nav">} props - Native \`nav\` element props.
@returns {JSX.Element}

@example
<Pagination>
  <PaginationContent>
    ...
  </PaginationContent>
</Pagination>`,methods:[],displayName:"Pagination"};f.__docgenInfo={description:`A flex container (\`ul\`) for pagination items.

Wraps pagination buttons, ellipsis, and controls in an accessible list.

@component
@param {React.ComponentProps<"ul">} props - Native \`ul\` props.
@returns {JSX.Element}`,methods:[],displayName:"PaginationContent"};s.__docgenInfo={description:`A wrapper for individual pagination elements like links or ellipsis.

@component
@param {React.ComponentProps<"li">} props - Native \`li\` props.
@returns {JSX.Element}`,methods:[],displayName:"PaginationItem"};d.__docgenInfo={description:`A button-like link for individual pages (shadcn: \`outline\` when active,
\`ghost\` otherwise). Use \`asChild\` to render a real \`<a href>\`.

@component
@param {PaginationLinkProps} props - Props for the pagination link.
@param {boolean} [props.isActive] - Highlights the button as the current page.
@param {"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"} [props.size="icon"] - Button size.
@param {boolean} [props.asChild=false] - Renders the child element (e.g. \`<a>\`).
@returns {JSX.Element}

@example
<PaginationLink isActive onClick={() => setPage(3)}>3</PaginationLink>

@example
<PaginationLink asChild><a href="?page=2">2</a></PaginationLink>`,methods:[],displayName:"PaginationLink",props:{variant:{required:!1,tsType:{name:"union",raw:"keyof typeof buttonVariantClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"outline"},{name:"literal",value:"secondary"},{name:"literal",value:"ghost"},{name:"literal",value:"destructive"},{name:"literal",value:"link"}]},description:""},size:{required:!1,tsType:{name:"union",raw:"keyof typeof buttonSizeClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"xs"},{name:"literal",value:"sm"},{name:"literal",value:"lg"},{name:"literal",value:"icon"},{name:"literal",value:'"icon-xs"'},{name:"literal",value:'"icon-sm"'},{name:"literal",value:'"icon-lg"'}]},description:"",defaultValue:{value:'"icon"',computed:!1}},asChild:{required:!1,tsType:{name:"boolean"},description:""},className:{required:!1,tsType:{name:"string"},description:""},isActive:{required:!1,tsType:{name:"boolean"},description:""}}};x.__docgenInfo={description:`A button to navigate to the previous page.

Automatically applies \`aria-label\` ("Ir para a página anterior") and a
left-chevron icon. Pass \`children\` to replace the icon (e.g. with \`asChild\`).

@component
@param {ButtonProps} props - Button props.
@returns {JSX.Element}

@example
<PaginationPrevious onClick={() => setPage(page - 1)} />`,methods:[],displayName:"PaginationPrevious",props:{variant:{required:!1,tsType:{name:"union",raw:"keyof typeof buttonVariantClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"outline"},{name:"literal",value:"secondary"},{name:"literal",value:"ghost"},{name:"literal",value:"destructive"},{name:"literal",value:"link"}]},description:""},size:{required:!1,tsType:{name:"union",raw:"keyof typeof buttonSizeClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"xs"},{name:"literal",value:"sm"},{name:"literal",value:"lg"},{name:"literal",value:"icon"},{name:"literal",value:'"icon-xs"'},{name:"literal",value:'"icon-sm"'},{name:"literal",value:'"icon-lg"'}]},description:""},asChild:{required:!1,tsType:{name:"boolean"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};C.__docgenInfo={description:`A button to navigate to the next page.

Automatically applies \`aria-label\` ("Ir para a próxima página") and a
right-chevron icon. Pass \`children\` to replace the icon (e.g. with \`asChild\`).

@component
@param {ButtonProps} props - Button props.
@returns {JSX.Element}

@example
<PaginationNext onClick={() => setPage(page + 1)} />`,methods:[],displayName:"PaginationNext",props:{variant:{required:!1,tsType:{name:"union",raw:"keyof typeof buttonVariantClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"outline"},{name:"literal",value:"secondary"},{name:"literal",value:"ghost"},{name:"literal",value:"destructive"},{name:"literal",value:"link"}]},description:""},size:{required:!1,tsType:{name:"union",raw:"keyof typeof buttonSizeClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"xs"},{name:"literal",value:"sm"},{name:"literal",value:"lg"},{name:"literal",value:"icon"},{name:"literal",value:'"icon-xs"'},{name:"literal",value:'"icon-sm"'},{name:"literal",value:'"icon-lg"'}]},description:""},asChild:{required:!1,tsType:{name:"boolean"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};y.__docgenInfo={description:`A non-interactive ellipsis element used when pagination range is truncated.

Visually rendered as "...", and hidden from screen readers.

@component
@param {React.ComponentProps<"span">} props - Native span props.
@returns {JSX.Element}

@example
<PaginationEllipsis />`,methods:[],displayName:"PaginationEllipsis"};w.__docgenInfo={description:`A full-featured pagination component that renders numbered links, previous/next buttons,
and automatic ellipsis for large page sets.

Manages truncation logic and handles updating state via \`setPage\`.

@component
@param {PaginationAllProps} props
@param {number} props.page - The current active page (1-based).
@param {number} props.totalPages - Total number of pages to paginate.
@param {React.Dispatch<React.SetStateAction<number>>} props.setPage - State setter to update the current page.
@param {React.ComponentProps<"nav">} [props] - Additional props passed to the root \`<Pagination />\`.
@returns {JSX.Element}

@example
const [page, setPage] = useState(1);

<PaginationAll page={page} setPage={setPage} totalPages={10} />`,methods:[],displayName:"PaginationAll",props:{page:{required:!0,tsType:{name:"number"},description:""},totalPages:{required:!0,tsType:{name:"number"},description:""},setPage:{required:!0,tsType:{name:"ReactDispatch",raw:"React.Dispatch<React.SetStateAction<number>>",elements:[{name:"ReactSetStateAction",raw:"React.SetStateAction<number>",elements:[{name:"number"}]}]},description:""}}};const K=i(({totalPages:a=20})=>{const[n,t]=V.useState(1);return e.jsx(w,{page:n,totalPages:a,setPage:t})},"PaginationExample"),le={title:"Components/general/Pagination",component:K,tags:["autodocs"],argTypes:{totalPages:{control:{type:"range",min:1,max:50,step:1},description:"Total de páginas"}}},c={args:{totalPages:20}},m={render:i(()=>e.jsx(v,{children:e.jsxs(f,{children:[e.jsx(s,{children:e.jsx(x,{asChild:!0,children:e.jsx("a",{href:"#pagina-1",children:e.jsx(L,{"aria-hidden":!0})})})}),e.jsx(s,{children:e.jsx(d,{asChild:!0,children:e.jsx("a",{href:"#pagina-1",children:"1"})})}),e.jsx(s,{children:e.jsx(d,{isActive:!0,asChild:!0,children:e.jsx("a",{href:"#pagina-2",children:"2"})})}),e.jsx(s,{children:e.jsx(d,{asChild:!0,children:e.jsx("a",{href:"#pagina-3",children:"3"})})}),e.jsx(s,{children:e.jsx(y,{})}),e.jsx(s,{children:e.jsx(C,{asChild:!0,children:e.jsx("a",{href:"#pagina-3",children:e.jsx(R,{"aria-hidden":!0})})})})]})}),"render")};var j,b,k,_,N;c.parameters={...c.parameters,docs:{...(j=c.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    totalPages: 20
  }
}`,...(k=(b=c.parameters)==null?void 0:b.docs)==null?void 0:k.source},description:{story:"`PaginationAll`: monta tudo a partir de `page`, `totalPages` e `setPage`.",...(N=(_=c.parameters)==null?void 0:_.docs)==null?void 0:N.description}}};var I,A,S,E,T;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious asChild>
            <a href="#pagina-1">
              <ChevronLeft aria-hidden />
            </a>
          </PaginationPrevious>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink asChild>
            <a href="#pagina-1">1</a>
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink isActive asChild>
            <a href="#pagina-2">2</a>
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink asChild>
            <a href="#pagina-3">3</a>
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext asChild>
            <a href="#pagina-3">
              <ChevronRight aria-hidden />
            </a>
          </PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
}`,...(S=(A=m.parameters)==null?void 0:A.docs)==null?void 0:S.source},description:{story:"Composição manual (API do shadcn), com links reais via `asChild`.",...(T=(E=m.parameters)==null?void 0:E.docs)==null?void 0:T.description}}};const pe=["Default","Composed"];export{m as Composed,c as Default,pe as __namedExportsOrder,le as default};
