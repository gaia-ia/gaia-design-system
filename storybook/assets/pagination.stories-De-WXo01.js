var F=Object.defineProperty;var i=(a,n)=>F(a,"name",{value:n,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{B as f}from"./index-0JKWWUE9.js";import{c as m}from"./clsx-DBe7CcG5.js";import{C as L}from"./chevron-left-USud8Gz4.js";import{E as H}from"./ellipsis-BYSoIcIE.js";import{C as w}from"./chevron-right-CpL6gCZO.js";import{r as O}from"./index-BTKtewIM.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-BKa2ZyKm.js";const U="_pagination_mzeli_1",W="_paginationContent_mzeli_8",$="_paginationLink_mzeli_15",G="_prevNext_mzeli_19",K="_ellipsis_mzeli_23",Q="_ellipsisIcon_mzeli_32",r={pagination:U,paginationContent:W,paginationLink:$,prevNext:G,ellipsis:K,ellipsisIcon:Q};function P({className:a,...n}){return e.jsx("nav",{role:"navigation","aria-label":"Paginação","data-slot":"pagination",className:m(r.pagination,a),...n})}i(P,"Pagination");function x({className:a,...n}){return e.jsx("ul",{"data-slot":"pagination-content",className:m(r.paginationContent,a),...n})}i(x,"PaginationContent");function o(a){return e.jsx("li",{"data-slot":"pagination-item",...a})}i(o,"PaginationItem");function u({className:a,isActive:n,size:t="icon",...l}){return e.jsx(f,{type:l.asChild?void 0:"button",variant:n?"outline":"ghost",size:t,"data-slot":"pagination-link","data-active":n,"aria-current":n?"page":void 0,className:m(r.paginationLink,a),...l})}i(u,"PaginationLink");function C({className:a,children:n,...t}){return e.jsx(f,{type:t.asChild?void 0:"button","aria-label":"Ir para a página anterior",size:"icon",variant:"ghost","data-slot":"pagination-previous",className:m(r.prevNext,a),...t,children:n??e.jsx(L,{"aria-hidden":!0})})}i(C,"PaginationPrevious");function y({className:a,children:n,...t}){return e.jsx(f,{type:t.asChild?void 0:"button","aria-label":"Ir para a próxima página",size:"icon",variant:"ghost","data-slot":"pagination-next",className:m(r.prevNext,a),...t,children:n??e.jsx(w,{"aria-hidden":!0})})}i(y,"PaginationNext");function b({className:a,...n}){return e.jsx("span",{"aria-hidden":!0,"data-slot":"pagination-ellipsis",className:m(r.ellipsis,a),...n,children:e.jsx(H,{className:r.ellipsisIcon,"aria-hidden":!0})})}i(b,"PaginationEllipsis");function R({page:a,totalPages:n,setPage:t,onPageChange:l,...z}){const p=Math.max(1,Math.floor(n));let g=!1;const h=i(v=>{t==null||t(v),l==null||l(v)},"goTo");return e.jsx(P,{...z,children:e.jsxs(x,{children:[e.jsx(o,{children:e.jsx(C,{onClick:i(()=>h(Math.max(a-1,1)),"onClick"),disabled:a<=1})}),[...Array(p)].map((v,M)=>{const s=M+1,J=s===1,X=s===p,B=Math.abs(s-a)<=1,D=a<=2&&s<=3,V=a>=p-2&&s>=p-2;return J||X||B||D||V?(g=!1,e.jsx(o,{children:e.jsx(u,{isActive:a===s,onClick:i(()=>h(s),"onClick"),children:s})},s)):g?null:(g=!0,e.jsx(o,{children:e.jsx(b,{})},`ellipsis-${s}`))}),e.jsx(o,{children:e.jsx(y,{onClick:i(()=>h(Math.min(a+1,p)),"onClick"),disabled:a>=p})})]})})}i(R,"PaginationAll");P.__docgenInfo={description:`The root container for the pagination component.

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
</Pagination>`,methods:[],displayName:"Pagination"};x.__docgenInfo={description:`A flex container (\`ul\`) for pagination items.

Wraps pagination buttons, ellipsis, and controls in an accessible list.

@component
@param {React.ComponentProps<"ul">} props - Native \`ul\` props.
@returns {JSX.Element}`,methods:[],displayName:"PaginationContent"};o.__docgenInfo={description:`A wrapper for individual pagination elements like links or ellipsis.

@component
@param {React.ComponentProps<"li">} props - Native \`li\` props.
@returns {JSX.Element}`,methods:[],displayName:"PaginationItem"};u.__docgenInfo={description:`A button-like link for individual pages (shadcn: \`outline\` when active,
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
<PaginationLink asChild><a href="?page=2">2</a></PaginationLink>`,methods:[],displayName:"PaginationLink",props:{variant:{required:!1,tsType:{name:"union",raw:"keyof typeof buttonVariantClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"outline"},{name:"literal",value:"secondary"},{name:"literal",value:"ghost"},{name:"literal",value:"destructive"},{name:"literal",value:"link"}]},description:""},size:{required:!1,tsType:{name:"union",raw:"keyof typeof buttonSizeClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"xs"},{name:"literal",value:"sm"},{name:"literal",value:"lg"},{name:"literal",value:"icon"},{name:"literal",value:'"icon-xs"'},{name:"literal",value:'"icon-sm"'},{name:"literal",value:'"icon-lg"'}]},description:"",defaultValue:{value:'"icon"',computed:!1}},asChild:{required:!1,tsType:{name:"boolean"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:"Mostra um Spinner no lugar do texto, mantém a largura e ignora cliques."},className:{required:!1,tsType:{name:"string"},description:""},isActive:{required:!1,tsType:{name:"boolean"},description:""}}};C.__docgenInfo={description:`A button to navigate to the previous page.

Automatically applies \`aria-label\` ("Ir para a página anterior") and a
left-chevron icon. Pass \`children\` to replace the icon (e.g. with \`asChild\`).

@component
@param {ButtonProps} props - Button props.
@returns {JSX.Element}

@example
<PaginationPrevious onClick={() => setPage(page - 1)} />`,methods:[],displayName:"PaginationPrevious",props:{variant:{required:!1,tsType:{name:"union",raw:"keyof typeof buttonVariantClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"outline"},{name:"literal",value:"secondary"},{name:"literal",value:"ghost"},{name:"literal",value:"destructive"},{name:"literal",value:"link"}]},description:""},size:{required:!1,tsType:{name:"union",raw:"keyof typeof buttonSizeClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"xs"},{name:"literal",value:"sm"},{name:"literal",value:"lg"},{name:"literal",value:"icon"},{name:"literal",value:'"icon-xs"'},{name:"literal",value:'"icon-sm"'},{name:"literal",value:'"icon-lg"'}]},description:""},asChild:{required:!1,tsType:{name:"boolean"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:"Mostra um Spinner no lugar do texto, mantém a largura e ignora cliques."},className:{required:!1,tsType:{name:"string"},description:""}}};y.__docgenInfo={description:`A button to navigate to the next page.

Automatically applies \`aria-label\` ("Ir para a próxima página") and a
right-chevron icon. Pass \`children\` to replace the icon (e.g. with \`asChild\`).

@component
@param {ButtonProps} props - Button props.
@returns {JSX.Element}

@example
<PaginationNext onClick={() => setPage(page + 1)} />`,methods:[],displayName:"PaginationNext",props:{variant:{required:!1,tsType:{name:"union",raw:"keyof typeof buttonVariantClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"outline"},{name:"literal",value:"secondary"},{name:"literal",value:"ghost"},{name:"literal",value:"destructive"},{name:"literal",value:"link"}]},description:""},size:{required:!1,tsType:{name:"union",raw:"keyof typeof buttonSizeClasses",elements:[{name:"literal",value:"default"},{name:"literal",value:"xs"},{name:"literal",value:"sm"},{name:"literal",value:"lg"},{name:"literal",value:"icon"},{name:"literal",value:'"icon-xs"'},{name:"literal",value:'"icon-sm"'},{name:"literal",value:'"icon-lg"'}]},description:""},asChild:{required:!1,tsType:{name:"boolean"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:"Mostra um Spinner no lugar do texto, mantém a largura e ignora cliques."},className:{required:!1,tsType:{name:"string"},description:""}}};b.__docgenInfo={description:`A non-interactive ellipsis element used when pagination range is truncated.

Visually rendered as "...", and hidden from screen readers.

@component
@param {React.ComponentProps<"span">} props - Native span props.
@returns {JSX.Element}

@example
<PaginationEllipsis />`,methods:[],displayName:"PaginationEllipsis"};R.__docgenInfo={description:`A full-featured pagination component that renders numbered links, previous/next buttons,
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

<PaginationAll page={page} setPage={setPage} totalPages={10} />`,methods:[],displayName:"PaginationAll",props:{page:{required:!0,tsType:{name:"number"},description:""},totalPages:{required:!0,tsType:{name:"number"},description:""},onPageChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(page: number) => void",signature:{arguments:[{type:{name:"number"},name:"page"}],return:{name:"void"}}},description:"Chamado com o número da página escolhida."},setPage:{required:!1,tsType:{name:"ReactDispatch",raw:"React.Dispatch<React.SetStateAction<number>>",elements:[{name:"ReactSetStateAction",raw:"React.SetStateAction<number>",elements:[{name:"number"}]}]},description:"Nome antigo de `onPageChange`; continua funcionando."}}};const Y=i(({totalPages:a=20})=>{const[n,t]=O.useState(1);return e.jsx(R,{page:n,totalPages:a,setPage:t})},"PaginationExample"),me={title:"Components/general/Pagination",component:Y,tags:["autodocs"],argTypes:{totalPages:{control:{type:"range",min:1,max:50,step:1},description:"Total de páginas"}}},d={args:{totalPages:20}},c={render:i(()=>e.jsx(P,{children:e.jsxs(x,{children:[e.jsx(o,{children:e.jsx(C,{asChild:!0,children:e.jsx("a",{href:"#pagina-1",children:e.jsx(L,{"aria-hidden":!0})})})}),e.jsx(o,{children:e.jsx(u,{asChild:!0,children:e.jsx("a",{href:"#pagina-1",children:"1"})})}),e.jsx(o,{children:e.jsx(u,{isActive:!0,asChild:!0,children:e.jsx("a",{href:"#pagina-2",children:"2"})})}),e.jsx(o,{children:e.jsx(u,{asChild:!0,children:e.jsx("a",{href:"#pagina-3",children:"3"})})}),e.jsx(o,{children:e.jsx(b,{})}),e.jsx(o,{children:e.jsx(y,{asChild:!0,children:e.jsx("a",{href:"#pagina-3",children:e.jsx(w,{"aria-hidden":!0})})})})]})}),"render")};var j,k,_,N,I;d.parameters={...d.parameters,docs:{...(j=d.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    totalPages: 20
  }
}`,...(_=(k=d.parameters)==null?void 0:k.docs)==null?void 0:_.source},description:{story:"`PaginationAll`: monta tudo a partir de `page`, `totalPages` e `setPage`.",...(I=(N=d.parameters)==null?void 0:N.docs)==null?void 0:I.description}}};var S,A,T,q,E;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(T=(A=c.parameters)==null?void 0:A.docs)==null?void 0:T.source},description:{story:"Composição manual (API do shadcn), com links reais via `asChild`.",...(E=(q=c.parameters)==null?void 0:q.docs)==null?void 0:E.description}}};const de=["Default","Composed"];export{c as Composed,d as Default,de as __namedExportsOrder,me as default};
