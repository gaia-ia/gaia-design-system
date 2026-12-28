import { Skeleton } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Skeleton> = {
  title: "Components/general/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  argTypes: {
    style: {
      control: { type: "object" },
      description: "Estilo customizado para o Skeleton",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Default: Story = {
  args: {
    style: {
      width: "200px",
      height: "200px",
    },
  },
};

/** Composição típica: avatar + duas linhas de texto. */
export const Card: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <Skeleton
        style={{ width: 48, height: 48, borderRadius: "var(--radius-full)" }}
      />
      <div style={{ display: "grid", gap: 8 }}>
        <Skeleton style={{ width: 250, height: 16 }} />
        <Skeleton style={{ width: 200, height: 16 }} />
      </div>
    </div>
  ),
};
