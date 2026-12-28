import { ToggleGroup, ToggleGroupItem } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
} from "lucide-react";

const meta: Meta<typeof ToggleGroup> = {
  title: "Components/buttons/ToggleGroup",
  component: ToggleGroup,
  tags: ["autodocs"],
  argTypes: {
    type: {
      options: ["single", "multiple"],
      control: { type: "radio" },
      description: "Seleção única (`single`) ou múltipla (`multiple`)",
    },
    variant: {
      options: ["default", "outline"],
      control: { type: "radio" },
      description: "Estilo visual dos itens",
    },
    size: {
      options: ["default", "sm", "lg"],
      control: { type: "radio" },
      description: "Tamanho dos itens",
    },
    spacing: {
      control: { type: "number", min: 0, max: 4 },
      description:
        "Espaço entre os itens em passos de 0,25rem; `0` deixa os itens colados",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Desabilita todos os itens",
    },
  },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="bold" aria-label="Negrito">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Itálico">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Sublinhado">
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
};

export default meta;
type Story = StoryObj<typeof ToggleGroup>;

export const Default: Story = {
  args: {
    type: "multiple",
  },
};

export const Outline: Story = {
  args: {
    type: "multiple",
    variant: "outline",
    defaultValue: ["bold"],
  },
};

export const Single: Story = {
  args: {
    type: "single",
    variant: "outline",
    defaultValue: "left",
  },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="left" aria-label="Alinhar à esquerda">
        <AlignLeftIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Centralizar">
        <AlignCenterIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Alinhar à direita">
        <AlignRightIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
};

export const WithSpacing: Story = {
  args: {
    type: "multiple",
    variant: "outline",
    spacing: 2,
  },
};

export const WithText: Story = {
  args: {
    type: "single",
    variant: "outline",
    defaultValue: "mes",
  },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="dia">Dia</ToggleGroupItem>
      <ToggleGroupItem value="semana">Semana</ToggleGroupItem>
      <ToggleGroupItem value="mes">Mês</ToggleGroupItem>
    </ToggleGroup>
  ),
};

export const Sizes: Story = {
  args: {
    type: "multiple",
    variant: "outline",
  },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {(["sm", "default", "lg"] as const).map((size) => (
        <ToggleGroup key={size} {...args} size={size}>
          <ToggleGroupItem value="bold" aria-label="Negrito">
            <BoldIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Itálico">
            <ItalicIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Sublinhado">
            <UnderlineIcon />
          </ToggleGroupItem>
        </ToggleGroup>
      ))}
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    type: "multiple",
    variant: "outline",
    disabled: true,
  },
};
