import { Input } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Input> = {
  title: "Components/inputs/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: { type: "text" },
      description: "Rótulo exibido acima do campo",
    },
    id: {
      control: { type: "text" },
      description: "ID do input (liga o rótulo, a dica e o erro)",
    },
    error: {
      control: { type: "text" },
      description: "Mensagem de erro; marca o campo com aria-invalid",
    },
    hint: {
      control: { type: "text" },
      description: "Texto de ajuda abaixo do campo",
    },
    placeholder: {
      control: { type: "text" },
      description: "Texto de exemplo dentro do campo",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Desabilita o campo",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    label: "E-mail",
    id: "input-default",
    type: "email",
    placeholder: "voce@empresa.com",
    required: true,
  },
};

export const WithHint: Story = {
  args: {
    label: "E-mail",
    id: "input-hint",
    placeholder: "voce@empresa.com",
    hint: "Nunca compartilhamos seu e-mail.",
  },
};

export const WithError: Story = {
  args: {
    label: "E-mail",
    id: "input-error",
    defaultValue: "voce@",
    error: "Digite um e-mail válido.",
  },
};

export const Disabled: Story = {
  args: {
    label: "E-mail",
    id: "input-disabled",
    placeholder: "voce@empresa.com",
    disabled: true,
  },
};
