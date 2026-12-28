import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { CalendarIcon } from "lucide-react";

type ExampleProps = {
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  openDelay?: number;
  closeDelay?: number;
};

const HoverCardExample = ({
  side = "bottom",
  align = "center",
  openDelay = 700,
  closeDelay = 300,
}: ExampleProps) => (
  <HoverCard openDelay={openDelay} closeDelay={closeDelay}>
    <HoverCardTrigger asChild>
      <Button variant="link">@nextjs</Button>
    </HoverCardTrigger>
    <HoverCardContent side={side} align={align} style={{ width: 320 }}>
      <div style={{ display: "flex", gap: 16 }}>
        <Avatar>
          <AvatarImage src="https://github.com/vercel.png" alt="" />
          <AvatarFallback>VC</AvatarFallback>
        </Avatar>
        <div style={{ display: "grid", gap: 4 }}>
          <strong>@nextjs</strong>
          <p>O framework React, criado e mantido por @vercel.</p>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              color: "var(--muted-foreground)",
              fontSize: "var(--text-xs)",
            }}
          >
            <CalendarIcon size={16} /> Desde dezembro de 2021
          </span>
        </div>
      </div>
    </HoverCardContent>
  </HoverCard>
);

const meta: Meta<typeof HoverCardExample> = {
  title: "Components/general/HoverCard",
  component: HoverCardExample,
  tags: ["autodocs"],
  argTypes: {
    side: {
      options: ["top", "right", "bottom", "left"],
      control: { type: "radio" },
      description: "Lado do gatilho em que o card abre",
    },
    align: {
      options: ["start", "center", "end"],
      control: { type: "radio" },
      description: "Alinhamento do card em relação ao gatilho",
    },
    openDelay: {
      control: "number",
      description: "Espera (ms) antes de abrir ao passar o mouse",
    },
    closeDelay: {
      control: "number",
      description: "Espera (ms) antes de fechar ao tirar o mouse",
    },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: 260,
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof HoverCardExample>;

export const Default: Story = {
  args: {},
};

/** Abre do lado direito, alinhado ao início, sem espera. */
export const LadoDireito: Story = {
  args: { side: "right", align: "start", openDelay: 0 },
};
