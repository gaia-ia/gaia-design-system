import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Select> = {
  title: "Components/inputs/Select",
  component: Select,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Duas APIs: a composta do shadcn (`Select` + `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`…) e a de campo (legado), com `options`, `label`, `hint` e `error`.",
      },
    },
  },
  argTypes: {
    label: {
      control: { type: "text" },
      description: "Rótulo do campo (API de campo)",
    },
    id: {
      control: { type: "text" },
      description: "ID do gatilho (API de campo)",
    },
    error: {
      control: { type: "text" },
      description: "Mensagem de erro (API de campo)",
    },
    hint: {
      control: { type: "text" },
      description: "Texto de ajuda (API de campo)",
    },
    placeholder: {
      control: { type: "text" },
      description: "Texto quando nada está escolhido",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Desabilita o select",
    },
    required: {
      control: { type: "boolean" },
      description: "Marca o campo como obrigatório",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Select>;

const mockOptions = [
  { value: "option1", label: "Primeira opção" },
  { value: "option2", label: "Segunda opção" },
  { value: "option3", label: "Terceira opção" },
  { value: "option4", label: "Quarta opção", disabled: true },
];

export const Composed: Story = {
  name: "Composto (shadcn)",
  render: () => (
    <Select defaultValue="banana">
      <SelectTrigger aria-label="Fruta" style={{ width: 200 }}>
        <SelectValue placeholder="Escolha uma fruta" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Frutas</SelectLabel>
          <SelectItem value="maca">Maçã</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="uva">Uva</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Legumes</SelectLabel>
          <SelectItem value="cenoura">Cenoura</SelectItem>
          <SelectItem value="abobora" disabled>
            Abóbora
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
};

export const ComposedSmallInvalid: Story = {
  name: "Composto: pequeno e inválido",
  render: () => (
    <Select>
      <SelectTrigger size="sm" aria-label="Ordenar" aria-invalid="true">
        <SelectValue placeholder="Ordenar por" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="recentes">Mais recentes</SelectItem>
        <SelectItem value="antigos">Mais antigos</SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const Default: Story = {
  name: "Campo (legado)",
  args: {
    label: "Selecione uma opção",
    id: "select-default",
    options: mockOptions,
    placeholder: "Escolha uma opção...",
  },
};

export const WithError: Story = {
  name: "Campo com erro",
  args: {
    label: "Status",
    id: "select-error",
    options: mockOptions,
    required: true,
    error: "Escolha um status.",
  },
};
