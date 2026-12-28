import { AspectRatio } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const IMAGE =
  "https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80";

const meta: Meta<typeof AspectRatio> = {
  title: "Components/general/AspectRatio",
  component: AspectRatio,
  tags: ["autodocs"],
  argTypes: {
    ratio: {
      control: { type: "number", step: 0.1 },
      description: "Proporção largura ÷ altura (ex.: 16 / 9 = 1,78)",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 400 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof AspectRatio>;

export const Default: Story = {
  args: {
    ratio: 16 / 9,
    style: { borderRadius: "var(--radius-lg)", overflow: "hidden" },
    children: <img src={IMAGE} alt="Foto de Drew Beamer" />,
  },
};

/** Proporções comuns lado a lado. */
export const Proporcoes: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      {[
        { label: "16 / 9", ratio: 16 / 9 },
        { label: "4 / 3", ratio: 4 / 3 },
        { label: "1 / 1", ratio: 1 },
      ].map(({ label, ratio }) => (
        <div key={label}>
          <span style={{ fontSize: "var(--text-sm)" }}>{label}</span>
          <AspectRatio
            ratio={ratio}
            style={{
              display: "grid",
              placeItems: "center",
              borderRadius: "var(--radius-lg)",
              background: "var(--muted)",
              color: "var(--muted-foreground)",
            }}
          >
            {label}
          </AspectRatio>
        </div>
      ))}
    </div>
  ),
};
