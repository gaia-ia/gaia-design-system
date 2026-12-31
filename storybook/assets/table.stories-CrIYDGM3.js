var E=Object.defineProperty;var t=(n,a)=>E(n,"name",{value:a,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{c as i}from"./clsx-DBe7CcG5.js";import{A as k}from"./arrow-up-BOs93d_z.js";import{c as L}from"./createLucideIcon-BG9rLDXY.js";import{C as V}from"./chevrons-up-down-DlBwhDFA.js";import{r as J}from"./index-BTKtewIM.js";/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],D=L("arrow-down",X),z="_tableContainer_cpaiq_1",$="_table_cpaiq_1",U="_tableHeader_cpaiq_29",M="_tableBody_cpaiq_33",O="_tableFooter_cpaiq_37",Q="_tableRow_cpaiq_46",W="_tableHead_cpaiq_29",K="_tableCell_cpaiq_83",G="_sortButton_cpaiq_88",Y="_tableCaption_cpaiq_139",d={tableContainer:z,table:$,tableHeader:U,tableBody:M,tableFooter:O,tableRow:Q,tableHead:W,tableCell:K,sortButton:G,tableCaption:Y};function p({className:n,containerLabel:a="Tabela",density:l="default",...r}){return e.jsx("div",{"data-slot":"table-container",className:i(d.tableContainer),role:"region","aria-label":a,tabIndex:0,children:e.jsx("table",{"data-slot":"table","data-density":l,className:i(d.table,n),...r})})}t(p,"Table");function h({className:n,...a}){return e.jsx("thead",{"data-slot":"table-header",className:i(d.tableHeader,n),...a})}t(h,"TableHeader");function f({className:n,...a}){return e.jsx("tbody",{"data-slot":"table-body",className:i(d.tableBody,n),...a})}t(f,"TableBody");function P({className:n,...a}){return e.jsx("tfoot",{"data-slot":"table-footer",className:i(d.tableFooter,n),...a})}t(P,"TableFooter");function c({className:n,...a}){return e.jsx("tr",{"data-slot":"table-row",className:i(d.tableRow,n),...a})}t(c,"TableRow");function s({className:n,numeric:a,sort:l,onSort:r,children:u,...I}){const A=l==="ascending"?k:l==="descending"?D:V;return e.jsx("th",{"data-slot":"table-head","data-numeric":a?"":void 0,"aria-sort":r?l??"none":void 0,className:i(d.tableHead,n),...I,children:r?e.jsxs("button",{type:"button",className:d.sortButton,onClick:r,children:[u,e.jsx(A,{"aria-hidden":!0})]}):u})}t(s,"TableHead");function o({className:n,numeric:a,...l}){return e.jsx("td",{"data-slot":"table-cell","data-numeric":a?"":void 0,className:i(d.tableCell,n),...l})}t(o,"TableCell");function q({className:n,...a}){return e.jsx("caption",{"data-slot":"table-caption",className:i(d.tableCaption,n),...a})}t(q,"TableCaption");p.__docgenInfo={description:`A responsive table wrapper component with consistent layout and styling.

Renders a native \`<table>\` element wrapped in a scrollable container. Designed to be used with
child components like \`TableHeader\`, \`TableBody\`, \`TableRow\`, etc.

@component
@param {TableProps} props - Props for the table element.
@param {string} [props.className] - Additional class name(s) for the \`<table>\`.
@param {string} [props.containerLabel="Tabela"] - Accessible name of the scroll container. The container is a focusable \`role="region"\`, so a table wider than the screen can be scrolled from the keyboard.
@returns {JSX.Element}

@example
<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Email</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Alice</TableCell>
      <TableCell>alice@example.com</TableCell>
    </TableRow>
  </TableBody>
</Table>`,methods:[],displayName:"Table",props:{containerLabel:{required:!1,tsType:{name:"string"},description:'Accessible name of the scroll container (`role="region"`). The container\nis keyboard-focusable so wide tables can be scrolled with the arrow keys.\nDefaults to `"Tabela"`; pass something specific when a page has more than\none table.',defaultValue:{value:'"Tabela"',computed:!1}},density:{required:!1,tsType:{name:"union",raw:'"default" | "compact"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"compact"'}]},description:'Altura das linhas. `compact` cabe mais linhas por tela. Padrão: "default".',defaultValue:{value:'"default"',computed:!1}}}};h.__docgenInfo={description:"Renders a `<thead>` section with consistent styling.\n\nShould contain one or more `TableRow` elements with `TableHead` cells.\n\n@component\n@param {THeadProps} props - Props for the `<thead>` element.\n@returns {JSX.Element}",methods:[],displayName:"TableHeader"};f.__docgenInfo={description:"Renders a `<tbody>` element to wrap the main table rows.\n\n@component\n@param {TBodyProps} props - Props for the `<tbody>` element.\n@returns {JSX.Element}",methods:[],displayName:"TableBody"};P.__docgenInfo={description:"Renders a `<tfoot>` section, usually for summary or totals.\n\n@component\n@param {TFootProps} props - Props for the `<tfoot>` element.\n@returns {JSX.Element}",methods:[],displayName:"TableFooter"};c.__docgenInfo={description:'Renders a `<tr>` (table row) with optional styling hooks.\n\nShould be used inside `TableHeader`, `TableBody`, or `TableFooter`. To mark a\nrow as selected, pass `data-state="selected"` (visual only) or\n`aria-selected` (also exposed to assistive tech, for tables with\n`role="grid"`); both get the selected style: a `--muted` background and a\n3px `--primary` bar on the first cell.\n\n@component\n@param {TRProps} props - Props for the `<tr>` element.\n@returns {JSX.Element}',methods:[],displayName:"TableRow"};s.__docgenInfo={description:"Renders a `<th>` (header cell) inside a table row.\n\nUsually placed inside `TableHeader`.\n\n@component\n@param {THProps} props - Props for the `<th>` element.\n@returns {JSX.Element}",methods:[],displayName:"TableHead",props:{numeric:{required:!1,tsType:{name:"boolean"},description:"Coluna de número: alinha à direita, com algarismos da mesma largura."},sort:{required:!1,tsType:{name:"union",raw:'"ascending" | "descending"',elements:[{name:"literal",value:'"ascending"'},{name:"literal",value:'"descending"'}]},description:"Ordem atual desta coluna. Sem valor: ainda não ordenada."},onSort:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Torna o cabeçalho um botão de ordenar. Quem ordena os dados é o app."}}};o.__docgenInfo={description:"Renders a `<td>` (data cell) inside a table row.\n\n@component\n@param {TDProps} props - Props for the `<td>` element.\n@returns {JSX.Element}",methods:[],displayName:"TableCell",props:{numeric:{required:!1,tsType:{name:"boolean"},description:"Célula de número: alinha à direita, com algarismos da mesma largura."}}};q.__docgenInfo={description:`Renders a \`<caption>\` for the table.

Used for describing the table's purpose or context (for accessibility).

@component
@param {CaptionProps} props - Props for the \`<caption>\` element.
@returns {JSX.Element}`,methods:[],displayName:"TableCaption"};const de={title:"Components/general/Table",component:p,tags:["autodocs"],argTypes:{containerLabel:{control:{type:"text"},description:'Nome acessível do contêiner com rolagem (`role="region"`). Padrão: "Tabela".'},density:{control:{type:"radio"},options:["default","compact"],description:"Altura das linhas"}}},F=[{id:"INV001",status:"Pago",method:"Cartão",amount:"R$ 250,00"},{id:"INV002",status:"Pendente",method:"Pix",amount:"R$ 150,00"},{id:"INV003",status:"Em aberto",method:"Boleto",amount:"R$ 350,00"},{id:"INV004",status:"Pago",method:"Cartão",amount:"R$ 450,00"}],T={args:{containerLabel:"Faturas recentes"},render:t(n=>e.jsxs(p,{...n,children:[e.jsx(q,{children:"Lista das faturas recentes."}),e.jsx(h,{children:e.jsxs(c,{children:[e.jsx(s,{children:"Fatura"}),e.jsx(s,{children:"Status"}),e.jsx(s,{children:"Método"}),e.jsx(s,{numeric:!0,children:"Valor"})]})}),e.jsx(f,{children:F.map(a=>e.jsxs(c,{children:[e.jsx(o,{style:{fontWeight:"var(--font-weight-medium)"},children:a.id}),e.jsx(o,{children:a.status}),e.jsx(o,{children:a.method}),e.jsx(o,{numeric:!0,children:a.amount})]},a.id))}),e.jsx(P,{children:e.jsxs(c,{children:[e.jsx(o,{colSpan:3,children:"Total"}),e.jsx(o,{numeric:!0,children:"R$ 1.200,00"})]})})]}),"render")},b={render:t(n=>e.jsxs(p,{...n,children:[e.jsx(h,{children:e.jsxs(c,{children:[e.jsx(s,{children:"Fatura"}),e.jsx(s,{children:"Status"}),e.jsx(s,{numeric:!0,children:"Valor"})]})}),e.jsx(f,{children:F.map((a,l)=>e.jsxs(c,{"data-state":l===1?"selected":void 0,children:[e.jsx(o,{children:a.id}),e.jsx(o,{children:a.status}),e.jsx(o,{numeric:!0,children:a.amount})]},a.id))})]}),"render")},Z=[{name:"Capa",size:48},{name:"Banner",size:1250},{name:"Vitrine",size:310}],ee=t(()=>{const[n,a]=J.useState("descending"),l=n==="ascending"?1:-1;return e.jsxs(p,{density:"compact",containerLabel:"Arquivos",children:[e.jsx(h,{children:e.jsxs(c,{children:[e.jsx(s,{children:"Arquivo"}),e.jsx(s,{numeric:!0,sort:n,onSort:t(()=>a(n==="ascending"?"descending":"ascending"),"onSort"),children:"Tamanho (KB)"})]})}),e.jsx(f,{children:[...Z].sort((r,u)=>(r.size-u.size)*l).map(r=>e.jsxs(c,{children:[e.jsx(o,{children:r.name}),e.jsx(o,{numeric:!0,children:r.size.toLocaleString("pt-BR")})]},r.name))})]})},"SortableFiles"),m={render:t(()=>e.jsx(ee,{}),"render")};var x,y,g;T.parameters={...T.parameters,docs:{...(x=T.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    containerLabel: "Faturas recentes"
  },
  render: args => <Table {...args}>
      <TableCaption>Lista das faturas recentes.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Fatura</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Método</TableHead>
          <TableHead numeric>Valor</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map(invoice => <TableRow key={invoice.id}>
            <TableCell style={{
          fontWeight: "var(--font-weight-medium)"
        }}>
              {invoice.id}
            </TableCell>
            <TableCell>{invoice.status}</TableCell>
            <TableCell>{invoice.method}</TableCell>
            <TableCell numeric>{invoice.amount}</TableCell>
          </TableRow>)}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell numeric>R$ 1.200,00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
}`,...(g=(y=T.parameters)==null?void 0:y.docs)==null?void 0:g.source}}};var w,j,C,_,H;b.parameters={...b.parameters,docs:{...(w=b.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: args => <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>Fatura</TableHead>
          <TableHead>Status</TableHead>
          <TableHead numeric>Valor</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice, index) => <TableRow key={invoice.id} data-state={index === 1 ? "selected" : undefined}>
            <TableCell>{invoice.id}</TableCell>
            <TableCell>{invoice.status}</TableCell>
            <TableCell numeric>{invoice.amount}</TableCell>
          </TableRow>)}
      </TableBody>
    </Table>
}`,...(C=(j=b.parameters)==null?void 0:j.docs)==null?void 0:C.source},description:{story:'Linha selecionada com `data-state="selected"`.',...(H=(_=b.parameters)==null?void 0:_.docs)==null?void 0:H.description}}};var R,v,S,N,B;m.parameters={...m.parameters,docs:{...(R=m.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => <SortableFiles />
}`,...(S=(v=m.parameters)==null?void 0:v.docs)==null?void 0:S.source},description:{story:"Linhas baixas e coluna de número ordenável. Quem ordena os dados é o app.",...(B=(N=m.parameters)==null?void 0:N.docs)==null?void 0:B.description}}};const ie=["Default","SelectedRow","CompactAndSortable"];export{m as CompactAndSortable,T as Default,b as SelectedRow,ie as __namedExportsOrder,de as default};
