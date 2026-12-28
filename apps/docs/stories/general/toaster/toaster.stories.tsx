import { Button, toast, Toaster } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Toaster> = {
  title: "Components/general/Toaster",
  component: Toaster,
  tags: ["autodocs"],
  argTypes: {
    position: {
      options: [
        "top-left",
        "top-center",
        "top-right",
        "bottom-left",
        "bottom-center",
        "bottom-right",
      ],
      control: { type: "select" },
      description: "Posição dos toasts na tela",
    },
    richColors: {
      control: { type: "boolean" },
      description:
        "Pinta o fundo dos toasts de status (sucesso, info, aviso, erro) com as cores suaves do tema",
    },
    closeButton: {
      control: { type: "boolean" },
      description: "Mostra o botão de fechar em cada toast",
    },
    expand: {
      control: { type: "boolean" },
      description: "Mostra os toasts empilhados abertos, sem precisar de hover",
    },
    invert: {
      control: { type: "boolean" },
      description: "Inverte as cores (superfície escura no tema claro)",
    },
    duration: {
      control: { type: "number" },
      description: "Tempo (ms) até o toast sumir",
    },
    theme: {
      options: ["system", "light", "dark"],
      control: { type: "radio" },
      description:
        "Tema interno do sonner; as cores vêm dos tokens e seguem o color-scheme da página",
    },
  },
  args: {
    position: "bottom-right",
  },
};

export default meta;
type Story = StoryObj<typeof Toaster>;

const buttonsStyle = { display: "flex", flexWrap: "wrap" as const, gap: 8 };

// Cada história usa um Toaster com id próprio: na página de Docs todas
// aparecem juntas, e assim um clique não repete o toast em todas.
const Triggers = ({ toasterId }: { toasterId: string }) => (
  <div style={buttonsStyle}>
    <Button
      variant="outline"
      onClick={() =>
        toast("Projeto criado", {
          toasterId,
          description: "Campanha de verão, sexta às 14h.",
          action: { label: "Desfazer", onClick: () => undefined },
        })
      }
    >
      Padrão
    </Button>
    <Button
      variant="outline"
      onClick={() => toast.success("Alterações salvas", { toasterId })}
    >
      Sucesso
    </Button>
    <Button
      variant="outline"
      onClick={() =>
        toast.info("Nova versão disponível", {
          toasterId,
          description: "Recarregue a página para atualizar.",
        })
      }
    >
      Info
    </Button>
    <Button
      variant="outline"
      onClick={() =>
        toast.warning("Seu plano vence em 3 dias", {
          toasterId,
          cancel: { label: "Depois", onClick: () => undefined },
        })
      }
    >
      Aviso
    </Button>
    <Button
      variant="outline"
      onClick={() =>
        toast.error("Não foi possível enviar", {
          toasterId,
          description: "Verifique a conexão e tente de novo.",
        })
      }
    >
      Erro
    </Button>
    <Button
      variant="outline"
      onClick={() =>
        toast.promise(
          new Promise((resolve) => {
            setTimeout(resolve, 2000);
          }),
          {
            toasterId,
            loading: "Gerando peças…",
            success: "Peças geradas",
            error: "Falha ao gerar",
          },
        )
      }
    >
      Promessa
    </Button>
  </div>
);

export const Default: Story = {
  render: (args) => (
    <>
      <Triggers toasterId="default" />
      <Toaster {...args} id="default" />
    </>
  ),
};

export const RichColors: Story = {
  args: {
    richColors: true,
  },
  render: (args) => (
    <>
      <Triggers toasterId="rich-colors" />
      <Toaster {...args} id="rich-colors" />
    </>
  ),
};

export const WithCloseButton: Story = {
  args: {
    closeButton: true,
    expand: true,
  },
  render: (args) => (
    <>
      <Triggers toasterId="close-button" />
      <Toaster {...args} id="close-button" />
    </>
  ),
};

export const TopCenter: Story = {
  args: {
    position: "top-center",
  },
  render: (args) => (
    <>
      <Triggers toasterId="top-center" />
      <Toaster {...args} id="top-center" />
    </>
  ),
};
