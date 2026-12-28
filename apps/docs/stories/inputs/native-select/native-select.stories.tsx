import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof NativeSelect> = {
  title: "Components/inputs/NativeSelect",
  component: NativeSelect,
  tags: ["autodocs"],
  argTypes: {
    size: {
      options: ["default", "sm"],
      control: { type: "radio" },
      description: "Altura do campo: `default` (36px) ou `sm` (32px)",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Desabilita o select",
    },
    "aria-invalid": {
      control: { type: "boolean" },
      description: "Marca o campo como inválido (borda vermelha)",
    },
    onChange: {
      action: "change",
      description: "Chamado quando a opção muda",
    },
  },
  args: {
    "aria-label": "Status",
    defaultValue: "",
  },
  render: (args) => (
    <NativeSelect {...args}>
      <NativeSelectOption value="" disabled>
        Selecione o status
      </NativeSelectOption>
      <NativeSelectOption value="rascunho">Rascunho</NativeSelectOption>
      <NativeSelectOption value="revisao">Em revisão</NativeSelectOption>
      <NativeSelectOption value="publicado">Publicado</NativeSelectOption>
    </NativeSelect>
  ),
};

export default meta;
type Story = StoryObj<typeof NativeSelect>;

export const Default: Story = {};

export const Small: Story = {
  args: {
    size: "sm",
  },
};

export const WithGroups: Story = {
  args: {
    "aria-label": "Estado",
    defaultValue: "SP",
  },
  render: (args) => (
    <NativeSelect {...args}>
      <NativeSelectOptGroup label="Sudeste">
        <NativeSelectOption value="SP">São Paulo</NativeSelectOption>
        <NativeSelectOption value="RJ">Rio de Janeiro</NativeSelectOption>
        <NativeSelectOption value="MG">Minas Gerais</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Sul">
        <NativeSelectOption value="PR">Paraná</NativeSelectOption>
        <NativeSelectOption value="SC">Santa Catarina</NativeSelectOption>
        <NativeSelectOption value="RS">Rio Grande do Sul</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  ),
};

export const Invalid: Story = {
  args: {
    "aria-invalid": true,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};
