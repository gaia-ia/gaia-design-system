import {
  Button,
  ButtonGroup,
  ButtonGroupItem,
  ButtonGroupRoot,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowLeft,
  ArrowRight,
  Copy,
  Minus,
  Plus,
} from "lucide-react";

const meta: Meta<typeof ButtonGroup> = {
  title: "Components/buttons/ButtonGroup",
  component: ButtonGroup,
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      options: ["horizontal", "vertical"],
      control: { type: "radio" },
      description: "Direção do grupo",
    },
  },
  args: {
    orientation: "horizontal",
  },
};

export default meta;
type Story = StoryObj<typeof ButtonGroup>;

export const Default: Story = {
  render: (args) => (
    <ButtonGroup aria-label="Navegação" {...args}>
      <Button variant="outline" size="icon" aria-label="Voltar">
        <ArrowLeft />
      </Button>
      <Button variant="outline">Arquivar</Button>
      <Button variant="outline">Denunciar</Button>
      <Button variant="outline" size="icon" aria-label="Avançar">
        <ArrowRight />
      </Button>
    </ButtonGroup>
  ),
};

export const Vertical: Story = {
  args: { orientation: "vertical" },
  render: (args) => (
    <ButtonGroup aria-label="Zoom" {...args}>
      <Button variant="outline" size="icon" aria-label="Aumentar">
        <Plus />
      </Button>
      <Button variant="outline" size="icon" aria-label="Diminuir">
        <Minus />
      </Button>
    </ButtonGroup>
  ),
};

export const WithSeparator: Story = {
  render: (args) => (
    <ButtonGroup aria-label="Área de transferência" {...args}>
      <Button variant="secondary">Copiar</Button>
      <ButtonGroupSeparator />
      <Button variant="secondary">Colar</Button>
    </ButtonGroup>
  ),
};

export const WithText: Story = {
  render: (args) => (
    <ButtonGroup aria-label="Link" {...args}>
      <ButtonGroupText>https://exemplo.com/convite</ButtonGroupText>
      <Button variant="outline" size="icon" aria-label="Copiar link">
        <Copy />
      </Button>
    </ButtonGroup>
  ),
};

export const Nested: Story = {
  render: (args) => (
    <ButtonGroup aria-label="Editor" {...args}>
      <ButtonGroup aria-label="Alinhamento">
        <Button variant="outline" size="icon" aria-label="À esquerda">
          <AlignLeft />
        </Button>
        <Button variant="outline" size="icon" aria-label="Centralizar">
          <AlignCenter />
        </Button>
        <Button variant="outline" size="icon" aria-label="À direita">
          <AlignRight />
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Ações">
        <Button variant="outline">Desfazer</Button>
        <Button variant="outline">Refazer</Button>
      </ButtonGroup>
    </ButtonGroup>
  ),
};

/** API antiga (radio group com cara de botão). Prefira `ButtonGroup` + `Button`. */
export const LegacyRadioGroup: Story = {
  name: "Legado: ButtonGroupRoot",
  render: () => (
    <ButtonGroupRoot defaultValue="option1" aria-label="Opções">
      <ButtonGroupItem value="option1">Opção 1</ButtonGroupItem>
      <ButtonGroupItem value="option2">Opção 2</ButtonGroupItem>
      <ButtonGroupItem value="option3">Opção 3</ButtonGroupItem>
    </ButtonGroupRoot>
  ),
};
