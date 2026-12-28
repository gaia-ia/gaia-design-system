const a=`import {
  Badge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@gaia-dev/ui";

const rows = [
  { id: "001", status: "Pago", variant: "success", total: "R$ 250,00" },
  { id: "002", status: "Pendente", variant: "warning", total: "R$ 150,00" },
  { id: "003", status: "Pago", variant: "success", total: "R$ 350,00" },
] as const;

export default function Example() {
  return (
    <Table containerLabel="Faturas">
      <TableHeader>
        <TableRow>
          <TableHead>Fatura</TableHead>
          <TableHead>Situação</TableHead>
          <TableHead style={{ textAlign: "right" }}>Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.id}>
            <TableCell>{row.id}</TableCell>
            <TableCell>
              <Badge variant={row.variant}>{row.status}</Badge>
            </TableCell>
            <TableCell style={{ textAlign: "right" }}>{row.total}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
`;export{a as default};
