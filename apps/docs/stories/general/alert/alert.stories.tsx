import { Alert, AlertDescription, AlertTitle } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import {
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  TerminalIcon,
  TriangleAlertIcon,
} from "lucide-react";

const meta: Meta<typeof Alert> = {
  title: "Components/general/Alert",
  component: Alert,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      options: ["default", "destructive", "success", "warning", "info"],
      control: { type: "radio" },
      description: "Estilo visual do alerta",
    },
    children: {
      control: false,
      description:
        "Conteúdo: ícone opcional como primeiro filho, AlertTitle e AlertDescription",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 480 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof Alert>;

export const Default: Story = {
  args: {
    variant: "default",
    children: (
      <>
        <TerminalIcon />
        <AlertTitle>Atenção!</AlertTitle>
        <AlertDescription>
          Você pode adicionar componentes ao seu app pela linha de comando.
        </AlertDescription>
      </>
    ),
  },
};

export const Destructive: Story = {
  args: {
    variant: "destructive",
    children: (
      <>
        <CircleAlertIcon />
        <AlertTitle>Não foi possível processar o pagamento.</AlertTitle>
        <AlertDescription>
          <p>Verifique os dados de cobrança e tente de novo.</p>
          <ul style={{ paddingInlineStart: 20, listStyle: "disc" }}>
            <li>Confira os dados do cartão</li>
            <li>Garanta saldo suficiente</li>
            <li>Verifique o endereço de cobrança</li>
          </ul>
        </AlertDescription>
      </>
    ),
  },
};

/** Sem ícone: título e descrição ocupam toda a largura. */
export const SemIcone: Story = {
  args: {
    children: (
      <>
        <AlertTitle>Atualização disponível</AlertTitle>
        <AlertDescription>
          Uma nova versão está pronta para instalar.
        </AlertDescription>
      </>
    ),
  },
};

/** Só o título, sem descrição. */
export const SoTitulo: Story = {
  args: {
    children: (
      <>
        <CircleCheckIcon />
        <AlertTitle>Alterações salvas com sucesso.</AlertTitle>
      </>
    ),
  },
};

/** Todas as variantes, incluindo os status suaves (success, warning, info). */
export const Variantes: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <Alert>
        <TerminalIcon />
        <AlertTitle>Default</AlertTitle>
        <AlertDescription>Informação neutra sobre o sistema.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <CircleAlertIcon />
        <AlertTitle>Destructive</AlertTitle>
        <AlertDescription>Sua sessão expirou. Entre de novo.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <CircleCheckIcon />
        <AlertTitle>Success</AlertTitle>
        <AlertDescription>Campanha publicada.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <TriangleAlertIcon />
        <AlertTitle>Warning</AlertTitle>
        <AlertDescription>Seu plano vence em 3 dias.</AlertDescription>
      </Alert>
      <Alert variant="info">
        <InfoIcon />
        <AlertTitle>Info</AlertTitle>
        <AlertDescription>
          Novos modelos chegam na próxima semana.
        </AlertDescription>
      </Alert>
    </div>
  ),
};
