import { Badge } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { BadgeCheck } from "lucide-react";

const VARIANTS = [
  "default",
  "secondary",
  "destructive",
  "outline",
  "ghost",
  "link",
  "success",
  "warning",
  "info",
] as const;

const meta: Meta<typeof Badge> = {
  title: "Components/general/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: { type: "text" },
      description: "Texto exibido dentro do badge",
    },
    variant: {
      options: VARIANTS,
      control: { type: "radio" },
      description:
        "Estilo visual. As do shadcn (default, secondary, destructive, outline, ghost, link) e as de status em versão suave (success, warning, info).",
    },
    asChild: {
      control: { type: "boolean" },
      description: "Renderiza o filho (ex.: um link) no lugar do `<span>`",
    },
  },
  args: {
    children: "Badge",
    variant: "default",
  },
};

export default meta;

type Story = StoryObj<typeof Badge>;

export const Default: Story = {};

export const Secondary: Story = {
  args: { variant: "secondary" },
};

export const Destructive: Story = {
  args: { variant: "destructive", children: "Erro" },
};

export const Outline: Story = {
  args: { variant: "outline" },
};

/** Todas as variantes lado a lado, para comparar. */
export const Variantes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {VARIANTS.map((variant) => (
        <Badge key={variant} variant={variant}>
          {variant}
        </Badge>
      ))}
    </div>
  ),
};

/** Status em versão suave, para tabelas e listas. */
export const Status: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <Badge variant="success">Ativo</Badge>
      <Badge variant="warning">Pendente</Badge>
      <Badge variant="info">Em análise</Badge>
      <Badge variant="destructive">Cancelado</Badge>
    </div>
  ),
};

export const ComIcone: Story = {
  render: () => (
    <Badge variant="secondary">
      <BadgeCheck />
      Verificado
    </Badge>
  ),
};

export const ComoLink: Story = {
  render: () => (
    <Badge asChild variant="outline">
      <a href="#notificacoes">3 notificações</a>
    </Badge>
  ),
};
