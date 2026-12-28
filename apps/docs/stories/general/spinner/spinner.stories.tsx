import { Badge, Button, Spinner } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Spinner> = {
  title: "Components/general/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  argTypes: {
    "aria-label": {
      control: "text",
      description: "Nome acessível anunciado por leitores de tela",
    },
    strokeWidth: {
      control: { type: "number", min: 1, max: 4, step: 0.5 },
      description: "Espessura do traço do ícone",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Spinner>;

export const Default: Story = {
  args: { "aria-label": "Carregando" },
};

/** Tamanho via `style` (ou classe); a cor segue o texto (`currentColor`). */
export const TamanhosECores: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <Spinner style={{ width: 12, height: 12 }} />
      <Spinner />
      <Spinner style={{ width: 24, height: 24 }} />
      <Spinner style={{ width: 32, height: 32, color: "var(--primary)" }} />
      <Spinner
        style={{ width: 32, height: 32, color: "var(--muted-foreground)" }}
      />
    </div>
  ),
};

/** Em botões desabilitados durante o carregamento. */
export const EmBotao: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <Button disabled size="sm">
        <Spinner data-icon="inline-start" />
        Carregando…
      </Button>
      <Button variant="outline" disabled size="sm">
        <Spinner data-icon="inline-start" />
        Enviando
      </Button>
      <Button variant="secondary" disabled size="sm">
        Processando
        <Spinner data-icon="inline-end" />
      </Button>
    </div>
  ),
};

export const EmBadge: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8 }}>
      <Badge>
        <Spinner />
        Sincronizando
      </Badge>
      <Badge variant="secondary">
        <Spinner />
        Atualizando
      </Badge>
    </div>
  ),
};
