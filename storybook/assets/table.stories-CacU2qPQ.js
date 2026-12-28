var R=Object.defineProperty;var n=(t,a)=>R(t,"name",{value:a,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{c as o}from"./clsx-DBe7CcG5.js";import"./index-BTKtewIM.js";const N="_tableContainer_eaglk_1",P="_table_eaglk_1",S="_tableHeader_eaglk_21",k="_tableBody_eaglk_25",v="_tableFooter_eaglk_29",B="_tableRow_eaglk_38",F="_tableHead_eaglk_21",A="_tableCell_eaglk_77",I="_tableCaption_eaglk_88",s={tableContainer:N,table:P,tableHeader:S,tableBody:k,tableFooter:v,tableRow:B,tableHead:F,tableCell:A,tableCaption:I};function c({className:t,containerLabel:a="Tabela",...p}){return e.jsx("div",{"data-slot":"table-container",className:o(s.tableContainer),role:"region","aria-label":a,tabIndex:0,children:e.jsx("table",{"data-slot":"table",className:o(s.table,t),...p})})}n(c,"Table");function m({className:t,...a}){return e.jsx("thead",{"data-slot":"table-header",className:o(s.tableHeader,t),...a})}n(m,"TableHeader");function T({className:t,...a}){return e.jsx("tbody",{"data-slot":"table-body",className:o(s.tableBody,t),...a})}n(T,"TableBody");function C({className:t,...a}){return e.jsx("tfoot",{"data-slot":"table-footer",className:o(s.tableFooter,t),...a})}n(C,"TableFooter");function d({className:t,...a}){return e.jsx("tr",{"data-slot":"table-row",className:o(s.tableRow,t),...a})}n(d,"TableRow");function r({className:t,...a}){return e.jsx("th",{"data-slot":"table-head",className:o(s.tableHead,t),...a})}n(r,"TableHead");function l({className:t,...a}){return e.jsx("td",{"data-slot":"table-cell",className:o(s.tableCell,t),...a})}n(l,"TableCell");function H({className:t,...a}){return e.jsx("caption",{"data-slot":"table-caption",className:o(s.tableCaption,t),...a})}n(H,"TableCaption");c.__docgenInfo={description:`A responsive table wrapper component with consistent layout and styling.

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
</Table>`,methods:[],displayName:"Table",props:{containerLabel:{required:!1,tsType:{name:"string"},description:'Accessible name of the scroll container (`role="region"`). The container\nis keyboard-focusable so wide tables can be scrolled with the arrow keys.\nDefaults to `"Tabela"`; pass something specific when a page has more than\none table.',defaultValue:{value:'"Tabela"',computed:!1}}}};m.__docgenInfo={description:"Renders a `<thead>` section with consistent styling.\n\nShould contain one or more `TableRow` elements with `TableHead` cells.\n\n@component\n@param {THeadProps} props - Props for the `<thead>` element.\n@returns {JSX.Element}",methods:[],displayName:"TableHeader"};T.__docgenInfo={description:"Renders a `<tbody>` element to wrap the main table rows.\n\n@component\n@param {TBodyProps} props - Props for the `<tbody>` element.\n@returns {JSX.Element}",methods:[],displayName:"TableBody"};C.__docgenInfo={description:"Renders a `<tfoot>` section, usually for summary or totals.\n\n@component\n@param {TFootProps} props - Props for the `<tfoot>` element.\n@returns {JSX.Element}",methods:[],displayName:"TableFooter"};d.__docgenInfo={description:'Renders a `<tr>` (table row) with optional styling hooks.\n\nShould be used inside `TableHeader`, `TableBody`, or `TableFooter`. To mark a\nrow as selected, pass `data-state="selected"` (visual only) or\n`aria-selected` (also exposed to assistive tech, for tables with\n`role="grid"`); both get the selected style: a `--muted` background and a\n3px `--primary` bar on the first cell.\n\n@component\n@param {TRProps} props - Props for the `<tr>` element.\n@returns {JSX.Element}',methods:[],displayName:"TableRow"};r.__docgenInfo={description:"Renders a `<th>` (header cell) inside a table row.\n\nUsually placed inside `TableHeader`.\n\n@component\n@param {THProps} props - Props for the `<th>` element.\n@returns {JSX.Element}",methods:[],displayName:"TableHead"};l.__docgenInfo={description:"Renders a `<td>` (data cell) inside a table row.\n\n@component\n@param {TDProps} props - Props for the `<td>` element.\n@returns {JSX.Element}",methods:[],displayName:"TableCell"};H.__docgenInfo={description:`Renders a \`<caption>\` for the table.

Used for describing the table's purpose or context (for accessibility).

@component
@param {CaptionProps} props - Props for the \`<caption>\` element.
@returns {JSX.Element}`,methods:[],displayName:"TableCaption"};const X={title:"Components/general/Table",component:c,tags:["autodocs"],argTypes:{containerLabel:{control:{type:"text"},description:'Nome acessível do contêiner com rolagem (`role="region"`). Padrão: "Tabela".'}}},j=[{id:"INV001",status:"Pago",method:"Cartão",amount:"R$ 250,00"},{id:"INV002",status:"Pendente",method:"Pix",amount:"R$ 150,00"},{id:"INV003",status:"Em aberto",method:"Boleto",amount:"R$ 350,00"},{id:"INV004",status:"Pago",method:"Cartão",amount:"R$ 450,00"}],b={args:{containerLabel:"Faturas recentes"},render:n(t=>e.jsxs(c,{...t,children:[e.jsx(H,{children:"Lista das faturas recentes."}),e.jsx(m,{children:e.jsxs(d,{children:[e.jsx(r,{children:"Fatura"}),e.jsx(r,{children:"Status"}),e.jsx(r,{children:"Método"}),e.jsx(r,{style:{textAlign:"right"},children:"Valor"})]})}),e.jsx(T,{children:j.map(a=>e.jsxs(d,{children:[e.jsx(l,{style:{fontWeight:"var(--font-weight-medium)"},children:a.id}),e.jsx(l,{children:a.status}),e.jsx(l,{children:a.method}),e.jsx(l,{style:{textAlign:"right"},children:a.amount})]},a.id))}),e.jsx(C,{children:e.jsxs(d,{children:[e.jsx(l,{colSpan:3,children:"Total"}),e.jsx(l,{style:{textAlign:"right"},children:"R$ 1.200,00"})]})})]}),"render")},i={render:n(t=>e.jsxs(c,{...t,children:[e.jsx(m,{children:e.jsxs(d,{children:[e.jsx(r,{children:"Fatura"}),e.jsx(r,{children:"Status"}),e.jsx(r,{style:{textAlign:"right"},children:"Valor"})]})}),e.jsx(T,{children:j.map((a,p)=>e.jsxs(d,{"data-state":p===1?"selected":void 0,children:[e.jsx(l,{children:a.id}),e.jsx(l,{children:a.status}),e.jsx(l,{style:{textAlign:"right"},children:a.amount})]},a.id))})]}),"render")};var h,u,g;b.parameters={...b.parameters,docs:{...(h=b.parameters)==null?void 0:h.docs,source:{originalSource:`{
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
          <TableHead style={{
          textAlign: "right"
        }}>Valor</TableHead>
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
            <TableCell style={{
          textAlign: "right"
        }}>
              {invoice.amount}
            </TableCell>
          </TableRow>)}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell style={{
          textAlign: "right"
        }}>R$ 1.200,00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
}`,...(g=(u=b.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var x,y,f,w,_;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: args => <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>Fatura</TableHead>
          <TableHead>Status</TableHead>
          <TableHead style={{
          textAlign: "right"
        }}>Valor</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice, index) => <TableRow key={invoice.id} data-state={index === 1 ? "selected" : undefined}>
            <TableCell>{invoice.id}</TableCell>
            <TableCell>{invoice.status}</TableCell>
            <TableCell style={{
          textAlign: "right"
        }}>
              {invoice.amount}
            </TableCell>
          </TableRow>)}
      </TableBody>
    </Table>
}`,...(f=(y=i.parameters)==null?void 0:y.docs)==null?void 0:f.source},description:{story:'Linha selecionada com `data-state="selected"`.',...(_=(w=i.parameters)==null?void 0:w.docs)==null?void 0:_.description}}};const $=["Default","SelectedRow"];export{b as Default,i as SelectedRow,$ as __namedExportsOrder,X as default};
