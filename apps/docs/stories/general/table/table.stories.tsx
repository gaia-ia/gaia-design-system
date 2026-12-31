import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";

const meta: Meta<typeof Table> = {
  title: "Components/general/Table",
  component: Table,
  tags: ["autodocs"],
  argTypes: {
    containerLabel: {
      control: { type: "text" },
      description:
        'Nome acessível do contêiner com rolagem (`role="region"`). Padrão: "Tabela".',
    },
    density: {
      control: { type: "radio" },
      options: ["default", "compact"],
      description: "Altura das linhas",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Table>;

const invoices = [
  { id: "INV001", status: "Pago", method: "Cartão", amount: "R$ 250,00" },
  { id: "INV002", status: "Pendente", method: "Pix", amount: "R$ 150,00" },
  { id: "INV003", status: "Em aberto", method: "Boleto", amount: "R$ 350,00" },
  { id: "INV004", status: "Pago", method: "Cartão", amount: "R$ 450,00" },
];

export const Default: Story = {
  args: { containerLabel: "Faturas recentes" },
  render: (args) => (
    <Table {...args}>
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
        {invoices.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableCell style={{ fontWeight: "var(--font-weight-medium)" }}>
              {invoice.id}
            </TableCell>
            <TableCell>{invoice.status}</TableCell>
            <TableCell>{invoice.method}</TableCell>
            <TableCell numeric>{invoice.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell numeric>R$ 1.200,00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
};

/** Linha selecionada com `data-state="selected"`. */
export const SelectedRow: Story = {
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>Fatura</TableHead>
          <TableHead>Status</TableHead>
          <TableHead numeric>Valor</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice, index) => (
          <TableRow
            key={invoice.id}
            data-state={index === 1 ? "selected" : undefined}
          >
            <TableCell>{invoice.id}</TableCell>
            <TableCell>{invoice.status}</TableCell>
            <TableCell numeric>{invoice.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

const files = [
  { name: "Capa", size: 48 },
  { name: "Banner", size: 1250 },
  { name: "Vitrine", size: 310 },
];

const SortableFiles = () => {
  const [sort, setSort] = useState<"ascending" | "descending">("descending");
  const sign = sort === "ascending" ? 1 : -1;

  return (
    <Table density="compact" containerLabel="Arquivos">
      <TableHeader>
        <TableRow>
          <TableHead>Arquivo</TableHead>
          <TableHead
            numeric
            sort={sort}
            onSort={() =>
              setSort(sort === "ascending" ? "descending" : "ascending")
            }
          >
            Tamanho (KB)
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[...files]
          .sort((a, b) => (a.size - b.size) * sign)
          .map((file) => (
            <TableRow key={file.name}>
              <TableCell>{file.name}</TableCell>
              <TableCell numeric>{file.size.toLocaleString("pt-BR")}</TableCell>
            </TableRow>
          ))}
      </TableBody>
    </Table>
  );
};

/** Linhas baixas e coluna de número ordenável. Quem ordena os dados é o app. */
export const CompactAndSortable: Story = {
  render: () => <SortableFiles />,
};
