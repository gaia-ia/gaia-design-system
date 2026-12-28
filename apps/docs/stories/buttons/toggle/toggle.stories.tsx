import { Toggle } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import {
  BoldIcon,
  BookmarkIcon,
  ItalicIcon,
  UnderlineIcon,
} from "lucide-react";

const meta: Meta<typeof Toggle> = {
  title: "Components/buttons/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      options: ["default", "outline"],
      control: { type: "radio" },
      description: "Estilo visual do botão",
    },
    size: {
      options: ["default", "sm", "lg"],
      control: { type: "radio" },
      description: "Tamanho do botão",
    },
    pressed: {
      control: { type: "boolean" },
      description: "Estado ligado (controlado)",
    },
    defaultPressed: {
      control: { type: "boolean" },
      description: "Estado inicial ligado (não controlado)",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Desabilita o botão",
    },
    onPressedChange: {
      action: "pressedChange",
      description: "Chamado quando o estado muda",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Toggle>;

export const Default: Story = {
  args: {
    "aria-label": "Negrito",
    children: <BoldIcon />,
  },
};

export const Outline: Story = {
  args: {
    variant: "outline",
    "aria-label": "Itálico",
    children: <ItalicIcon />,
  },
};

export const WithText: Story = {
  args: {
    "aria-label": "Salvar nos favoritos",
    children: (
      <>
        <BookmarkIcon />
        Favorito
      </>
    ),
  },
};

export const Pressed: Story = {
  args: {
    defaultPressed: true,
    "aria-label": "Sublinhado",
    children: <UnderlineIcon />,
  },
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <Toggle {...args} size="sm" aria-label="Negrito pequeno">
        <BoldIcon />
      </Toggle>
      <Toggle {...args} size="default" aria-label="Negrito padrão">
        <BoldIcon />
      </Toggle>
      <Toggle {...args} size="lg" aria-label="Negrito grande">
        <BoldIcon />
      </Toggle>
    </div>
  ),
  args: {
    variant: "outline",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    "aria-label": "Negrito",
    children: <BoldIcon />,
  },
};
