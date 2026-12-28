import {
  Button,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
  Input,
  NativeSelect,
  NativeSelectOption,
  Switch,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Field> = {
  title: "Components/inputs/Field",
  component: Field,
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      options: ["vertical", "horizontal", "responsive"],
      control: { type: "radio" },
      description:
        "Direção do campo. `responsive` fica lado a lado quando o FieldGroup tem 28rem ou mais",
    },
    "data-invalid": {
      control: { type: "boolean" },
      description: "Marca o campo como inválido (rótulo em vermelho)",
    },
    "data-disabled": {
      control: { type: "boolean" },
      description: "Esmaece o rótulo quando o controle está desabilitado",
    },
  } as Meta<typeof Field>["argTypes"],
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: 420 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Field>;

export const Default: Story = {
  args: {
    orientation: "vertical",
  },
  render: (args) => (
    <Field {...args}>
      <FieldLabel htmlFor="field-nome">Nome completo</FieldLabel>
      <Input id="field-nome" placeholder="Maria Silva" />
      <FieldDescription>Como aparece no seu documento.</FieldDescription>
    </Field>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field data-invalid>
      <FieldLabel htmlFor="field-email">E-mail</FieldLabel>
      <Input id="field-email" type="email" defaultValue="maria@" aria-invalid />
      <FieldError errors={[{ message: "Informe um e-mail válido." }]} />
    </Field>
  ),
};

export const MultipleErrors: Story = {
  render: () => (
    <Field data-invalid>
      <FieldLabel htmlFor="field-senha">Senha</FieldLabel>
      <Input id="field-senha" type="password" defaultValue="123" aria-invalid />
      <FieldError
        errors={[
          { message: "Use pelo menos 8 caracteres." },
          { message: "Inclua um número e uma letra." },
          { message: "Use pelo menos 8 caracteres." },
        ]}
      />
    </Field>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <Field orientation="horizontal">
      <FieldContent>
        <FieldLabel htmlFor="field-notificacoes">Notificações</FieldLabel>
        <FieldDescription>
          Avisos por e-mail sobre seus projetos.
        </FieldDescription>
      </FieldContent>
      <Switch id="field-notificacoes" defaultChecked />
    </Field>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Field data-disabled>
      <FieldLabel htmlFor="field-empresa">Empresa</FieldLabel>
      <Input id="field-empresa" defaultValue="Acme" disabled />
      <FieldDescription>Definida pelo administrador da conta.</FieldDescription>
    </Field>
  ),
};

export const Responsive: Story = {
  render: () => (
    <FieldGroup>
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel htmlFor="field-cargo">Cargo</FieldLabel>
          <FieldDescription>Aparece no seu perfil.</FieldDescription>
        </FieldContent>
        <Input id="field-cargo" placeholder="Designer" />
      </Field>
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel htmlFor="field-idioma">Idioma</FieldLabel>
          <FieldDescription>Idioma da interface.</FieldDescription>
        </FieldContent>
        <NativeSelect id="field-idioma" defaultValue="pt">
          <NativeSelectOption value="pt">Português</NativeSelectOption>
          <NativeSelectOption value="en">Inglês</NativeSelectOption>
          <NativeSelectOption value="es">Espanhol</NativeSelectOption>
        </NativeSelect>
      </Field>
    </FieldGroup>
  ),
};

export const ChoiceCard: Story = {
  render: () => (
    <FieldGroup>
      <FieldLabel htmlFor="field-plano-pro">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Plano Pro</FieldTitle>
            <FieldDescription>Projetos ilimitados e suporte.</FieldDescription>
          </FieldContent>
          <Switch id="field-plano-pro" defaultChecked />
        </Field>
      </FieldLabel>
      <FieldLabel htmlFor="field-plano-time">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Plano Time</FieldTitle>
            <FieldDescription>Para equipes de até 20 pessoas.</FieldDescription>
          </FieldContent>
          <Switch id="field-plano-time" />
        </Field>
      </FieldLabel>
    </FieldGroup>
  ),
};

export const Form: Story = {
  render: () => (
    <form onSubmit={(event) => event.preventDefault()}>
      <FieldSet>
        <FieldLegend>Endereço de cobrança</FieldLegend>
        <FieldDescription>Usado na nota fiscal.</FieldDescription>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="field-rua">Rua</FieldLabel>
            <Input id="field-rua" placeholder="Av. Paulista, 1000" />
          </Field>
          <div style={{ display: "flex", gap: 16 }}>
            <Field>
              <FieldLabel htmlFor="field-cidade">Cidade</FieldLabel>
              <Input id="field-cidade" placeholder="São Paulo" />
            </Field>
            <Field>
              <FieldLabel htmlFor="field-uf">Estado</FieldLabel>
              <NativeSelect id="field-uf" defaultValue="SP">
                <NativeSelectOption value="SP">SP</NativeSelectOption>
                <NativeSelectOption value="RJ">RJ</NativeSelectOption>
                <NativeSelectOption value="MG">MG</NativeSelectOption>
              </NativeSelect>
            </Field>
          </div>
          <FieldSeparator>ou</FieldSeparator>
          <Field orientation="horizontal">
            <FieldLabel htmlFor="field-mesmo">
              Usar o endereço da empresa
            </FieldLabel>
            <Switch id="field-mesmo" />
          </Field>
          <Field orientation="horizontal">
            <Button type="submit">Salvar</Button>
            <Button type="button" variant="outline">
              Cancelar
            </Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  ),
};
