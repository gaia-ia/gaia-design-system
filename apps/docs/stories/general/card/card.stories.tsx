import {
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Card> = {
  title: "Components/general/Card",
  component: Card,
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: { type: "text" },
      description: "Conteúdo do card",
    },
    className: {
      control: { type: "text" },
      description: "Classes extras",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 380 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof Card>;

/** Uso antigo: conteúdo solto dentro do Card. */
export const Default: Story = {
  args: {
    children: "Conteúdo do card",
  },
};

/** API composta do shadcn: cabeçalho, ação, conteúdo e rodapé. */
export const Composto: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Plano Pro</CardTitle>
        <CardDescription>Uso de créditos deste mês</CardDescription>
        <CardAction>
          <Button variant="link" size="sm">
            Detalhes
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>Você usou 1.240 de 2.000 créditos. O ciclo renova em 12 dias.</p>
      </CardContent>
      <CardFooter>
        <Button variant="outline">Cancelar</Button>
        <Button>Fazer upgrade</Button>
      </CardFooter>
    </Card>
  ),
};

export const SoCabecalho: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Notificações</CardTitle>
        <CardDescription>Você tem 3 mensagens não lidas.</CardDescription>
      </CardHeader>
    </Card>
  ),
};
