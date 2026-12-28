import { Input, Label } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Label> = {
  title: "Components/inputs/Label",
  component: Label,
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: "text",
      description: "Texto do rótulo",
    },
    htmlFor: {
      control: "text",
      description: "Id do campo associado ao rótulo",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Label>;

/** Rótulo com um checkbox nativo dentro: clicar no texto marca o campo. */
export const Default: Story = {
  args: {
    children: (
      <>
        <input type="checkbox" id="terms" />
        Aceito os termos e condições
      </>
    ),
  },
};

/** Rótulo acima de um campo de texto, ligado por `htmlFor`. */
export const ComCampo: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 8, width: 280 }}>
      <Label htmlFor="email">E-mail</Label>
      <Input id="email" type="email" placeholder="voce@empresa.com" />
    </div>
  ),
};

/**
 * Desabilitado: o rótulo fica esmaecido quando o campo dentro dele, logo
 * antes ou logo depois está desabilitado, ou quando um ancestral tem
 * `data-disabled="true"`.
 */
export const Desabilitado: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16, width: 280 }}>
      <Label>
        <input type="checkbox" disabled />
        Campo dentro do rótulo
      </Label>

      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <input type="checkbox" id="after" disabled />
        <Label htmlFor="after">Rótulo depois do campo</Label>
      </div>

      <div style={{ display: "grid", gap: 8 }}>
        <Label htmlFor="name">Rótulo antes do campo</Label>
        <Input id="name" placeholder="Nome" disabled />
      </div>

      <div data-disabled="true" style={{ display: "grid", gap: 8 }}>
        <Label htmlFor="group">Grupo com data-disabled</Label>
        <Input id="group" placeholder="Grupo" disabled />
      </div>
    </div>
  ),
};
