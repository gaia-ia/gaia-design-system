import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { Plus } from "lucide-react";

const meta: Meta<typeof TooltipContent> = {
  title: "Components/general/Tooltip",
  component: TooltipContent,
  tags: ["autodocs"],
  argTypes: {
    side: {
      options: ["top", "right", "bottom", "left"],
      control: { type: "select" },
      description: "Lado do gatilho em que a dica aparece",
    },
    sideOffset: {
      control: { type: "number" },
      description: "Distância (px) entre a dica e o gatilho",
    },
    children: {
      control: { type: "text" },
      description: "Texto da dica",
    },
  },
  args: {
    side: "top",
    sideOffset: 4,
    children: "Adicionar à biblioteca",
  },
  decorators: [
    (Story) => (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: 120,
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TooltipContent>;

export const Default: Story = {
  render: (args) => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Passe o mouse</Button>
      </TooltipTrigger>
      <TooltipContent {...args} />
    </Tooltip>
  ),
};

/** Botão só com ícone: a dica repete o nome acessível. */
export const IconButton: Story = {
  render: (args) => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Adicionar">
          <Plus />
        </Button>
      </TooltipTrigger>
      <TooltipContent {...args}>Adicionar</TooltipContent>
    </Tooltip>
  ),
};

/** Os quatro lados, com um provider compartilhado. */
export const Sides: Story = {
  render: () => (
    <TooltipProvider>
      <div style={{ display: "flex", gap: 8 }}>
        {(["top", "right", "bottom", "left"] as const).map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger asChild>
              <Button variant="outline">{side}</Button>
            </TooltipTrigger>
            <TooltipContent side={side}>Dica em {side}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  ),
};
