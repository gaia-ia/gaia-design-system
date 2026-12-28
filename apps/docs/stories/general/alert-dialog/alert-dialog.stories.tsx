import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { Trash2Icon } from "lucide-react";
import { useState } from "react";

type ExampleProps = {
  title?: string;
  description?: string;
  size?: "default" | "sm";
  actionVariant?: "default" | "destructive";
  withMedia?: boolean;
};

const AlertDialogExample = ({
  title = "Tem certeza?",
  description = "Essa ação não pode ser desfeita. A conta e os dados serão excluídos dos nossos servidores.",
  size = "default",
  actionVariant = "default",
  withMedia = false,
}: ExampleProps) => (
  <AlertDialog>
    <AlertDialogTrigger asChild>
      <Button variant="outline">Abrir alerta</Button>
    </AlertDialogTrigger>
    <AlertDialogContent size={size}>
      <AlertDialogHeader>
        {withMedia && (
          <AlertDialogMedia>
            <Trash2Icon />
          </AlertDialogMedia>
        )}
        <AlertDialogTitle>{title}</AlertDialogTitle>
        <AlertDialogDescription>{description}</AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancelar</AlertDialogCancel>
        <AlertDialogAction variant={actionVariant}>Continuar</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
);

const meta: Meta<typeof AlertDialogExample> = {
  title: "Components/general/AlertDialog",
  component: AlertDialogExample,
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Título do alerta (AlertDialogTitle)",
    },
    description: {
      control: "text",
      description: "Texto de apoio (AlertDialogDescription)",
    },
    size: {
      options: ["default", "sm"],
      control: { type: "radio" },
      description:
        "Tamanho do AlertDialogContent: `sm` é mais estreito, centralizado e com botões lado a lado",
    },
    actionVariant: {
      options: ["default", "destructive"],
      control: { type: "radio" },
      description: "Variante do botão AlertDialogAction",
    },
    withMedia: {
      control: "boolean",
      description: "Mostra um ícone (AlertDialogMedia) no cabeçalho",
    },
  },
};

export default meta;

type Story = StoryObj<typeof AlertDialogExample>;

export const Default: Story = {
  args: {},
};

/** Tamanho pequeno: centralizado e com os dois botões dividindo a largura. */
export const Pequeno: Story = {
  args: {
    size: "sm",
    title: "Permitir acesso?",
    description: "O app poderá ver seus arquivos recentes.",
  },
};

/** Com ícone no cabeçalho e ação destrutiva. */
export const ComMidiaDestrutivo: Story = {
  args: {
    withMedia: true,
    actionVariant: "destructive",
    title: "Excluir projeto?",
    description:
      "Todos os arquivos do projeto serão apagados. Essa ação não pode ser desfeita.",
  },
};

export const PequenoComMidia: Story = {
  args: {
    size: "sm",
    withMedia: true,
    actionVariant: "destructive",
    title: "Excluir arquivo?",
    description: "O arquivo vai para a lixeira por 30 dias.",
  },
};

/** Controlado: o estado `open` fica no componente pai. */
export const Controlado: Story = {
  render: function Render() {
    const [open, setOpen] = useState(false);
    const [result, setResult] = useState("nenhuma");

    return (
      <div style={{ display: "grid", gap: 12, justifyItems: "start" }}>
        <Button onClick={() => setOpen(true)}>Sair da conta</Button>
        <span>Última escolha: {result}</span>
        <AlertDialog open={open} onOpenChange={setOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Sair da conta?</AlertDialogTitle>
              <AlertDialogDescription>
                Alterações não salvas serão perdidas.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setResult("cancelou")}>
                Ficar
              </AlertDialogCancel>
              <AlertDialogAction onClick={() => setResult("saiu")}>
                Sair
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    );
  },
};
