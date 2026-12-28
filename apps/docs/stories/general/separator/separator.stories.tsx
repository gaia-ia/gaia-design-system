import { Separator } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Separator> = {
  title: "Components/general/Separator",
  component: Separator,
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      options: ["horizontal", "vertical"],
      control: { type: "radio" },
      description: "Direção da linha",
    },
    decorative: {
      control: "boolean",
      description:
        "Se verdadeiro, é só visual (role none); se falso, é anunciado como separador",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Separator>;

export const Default: Story = {
  args: { orientation: "horizontal", decorative: true },
  decorators: [
    (Story, { args }) => (
      <div
        style={{
          display: "flex",
          flexDirection: args.orientation === "vertical" ? "row" : "column",
          gap: 16,
          width: 240,
          height: args.orientation === "vertical" ? 40 : undefined,
        }}
      >
        <span>Antes</span>
        <Story />
        <span>Depois</span>
      </div>
    ),
  ],
};

/** Exemplo do shadcn: horizontal separando blocos e vertical entre links. */
export const Composicao: Story = {
  render: () => (
    <div style={{ fontSize: "var(--text-sm)" }}>
      <div style={{ display: "grid", gap: 4 }}>
        <strong>Radix Primitives</strong>
        <p style={{ color: "var(--muted-foreground)" }}>
          Uma biblioteca de componentes de UI de código aberto.
        </p>
      </div>
      <Separator style={{ marginBlock: 16 }} />
      <div
        style={{ display: "flex", alignItems: "center", gap: 16, height: 20 }}
      >
        <span>Blog</span>
        <Separator orientation="vertical" />
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Código</span>
      </div>
    </div>
  ),
};

/** Semântico (decorative=false): leitores de tela anunciam o separador. */
export const Semantico: Story = {
  args: { decorative: false },
  decorators: [
    (Story) => (
      <div style={{ width: 240 }}>
        <Story />
      </div>
    ),
  ],
};
