import { Button, Kbd, KbdGroup } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { ArrowBigUpIcon, CommandIcon, CornerDownLeftIcon } from "lucide-react";

const meta: Meta<typeof Kbd> = {
  title: "Components/general/Kbd",
  component: Kbd,
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: "text",
      description: "Tecla exibida (texto ou ícone)",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Kbd>;

export const Default: Story = {
  args: { children: "Esc" },
};

/** Ícones no lugar do texto. */
export const ComIcone: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8 }}>
      <Kbd>
        <CommandIcon role="img" aria-label="Command" />
      </Kbd>
      <Kbd>
        <ArrowBigUpIcon role="img" aria-label="Shift" />
      </Kbd>
      <Kbd>
        <CornerDownLeftIcon role="img" aria-label="Enter" />
      </Kbd>
    </div>
  ),
};

/** Atalho com várias teclas usando KbdGroup. */
export const Grupo: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12, fontSize: "var(--text-sm)" }}>
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>⇧</Kbd>
        <Kbd>⌥</Kbd>
        <Kbd>⌃</Kbd>
      </KbdGroup>
      <p>
        Use{" "}
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <span>+</span>
          <Kbd>B</Kbd>
        </KbdGroup>{" "}
        para abrir e fechar a barra lateral.
      </p>
    </div>
  ),
};

/** Dentro de um botão, como dica de atalho. */
export const EmBotao: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8 }}>
      <Button variant="outline">
        Aceitar <Kbd>⏎</Kbd>
      </Button>
      <Button variant="outline">
        Cancelar <Kbd>Esc</Kbd>
      </Button>
    </div>
  ),
};
