import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
  Kbd,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import {
  ArrowUpIcon,
  CopyIcon,
  InfoIcon,
  MailIcon,
  SearchIcon,
} from "lucide-react";

const meta: Meta<typeof InputGroupAddon> = {
  title: "Components/inputs/InputGroup",
  component: InputGroupAddon,
  tags: ["autodocs"],
  argTypes: {
    align: {
      options: ["inline-start", "inline-end", "block-start", "block-end"],
      control: { type: "radio" },
      description:
        "Posição do complemento: nas laterais (inline) ou acima/abaixo do campo (block)",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: 380 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof InputGroupAddon>;

export const Default: Story = {
  args: {
    align: "inline-start",
  },
  render: (args) => (
    <InputGroup>
      <InputGroupInput placeholder="Buscar..." aria-label="Buscar" />
      <InputGroupAddon {...args}>
        <SearchIcon />
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const WithText: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>R$</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput placeholder="0,00" aria-label="Valor" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>BRL</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput placeholder="meusite" aria-label="Site" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.com.br</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
};

export const WithButton: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <InputGroup>
        <InputGroupInput
          readOnly
          defaultValue="https://exemplo.com/convite/8f2a"
          aria-label="Link de convite"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label="Copiar link">
            <CopyIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <MailIcon />
        </InputGroupAddon>
        <InputGroupInput
          type="email"
          placeholder="voce@empresa.com"
          aria-label="E-mail"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="secondary">Assinar</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
};

export const WithKbd: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput placeholder="Buscar comandos" aria-label="Buscar" />
      <InputGroupAddon align="inline-end">
        <Kbd>⌘K</Kbd>
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const BlockStart: Story = {
  render: () => (
    <InputGroup>
      <InputGroupInput id="ig-nome" placeholder="Maria Silva" />
      <InputGroupAddon align="block-start">
        <label htmlFor="ig-nome">Nome completo</label>
        <InfoIcon style={{ marginLeft: "auto" }} />
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const Textarea: Story = {
  render: () => (
    <InputGroup>
      <InputGroupTextarea
        placeholder="Pergunte qualquer coisa..."
        aria-label="Mensagem"
      />
      <InputGroupAddon align="block-end">
        <InputGroupText>0/280</InputGroupText>
        <InputGroupButton
          variant="default"
          size="icon-xs"
          aria-label="Enviar"
          style={{ marginLeft: "auto" }}
        >
          <ArrowUpIcon />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const Invalid: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon>
        <MailIcon />
      </InputGroupAddon>
      <InputGroupInput
        type="email"
        defaultValue="maria@"
        aria-invalid
        aria-label="E-mail"
      />
    </InputGroup>
  ),
};

export const Disabled: Story = {
  render: () => (
    <InputGroup data-disabled="true">
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput placeholder="Buscar..." aria-label="Buscar" disabled />
    </InputGroup>
  ),
};
