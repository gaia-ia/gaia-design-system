import { Body } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Body> = {
  title: "Components/typography/Body",
  tags: ["autodocs"],
  component: Body,
  argTypes: {
    variant: {
      options: [
        "body",
        "body_medium",
        "body_bold",
        "small_body",
        "small_body_medium",
        "small_body_bold",
        "caption",
        "caption_bold",
        "label",
        "button",
        "link",
      ],
      control: { type: "radio" },
      defaultValue: "body",
      description: "Estilo do texto (tamanho e peso da escala --text-*)",
    },
    tone: {
      options: ["strong", "default", "soft", "muted", "subtle"],
      control: { type: "radio" },
      description:
        "Tom do texto, do mais forte ao mais fraco. Sem ele, vale a cor da variante. `subtle` é só para detalhe decorativo.",
    },
    as: {
      options: ["span", "h1", "h2", "h3", "h4", "h5", "h6", "p", "label"],
      control: { type: "radio" },
      defaultValue: "span",
      description: "Tag HTML renderizada",
    },
    children: {
      defaultValue: "Some text here",
      control: { type: "text" },
      description: "Conteúdo do texto",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Body>;

export const Default: Story = {
  args: {
    children: "Some text here",
    variant: "body",
    as: "span",
  },
};

/** A mesma família de texto em cada tom. */
export const Tons: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 8 }}>
      <Body tone="strong">strong: destaque dentro do texto</Body>
      <Body tone="default">default: texto corrido</Body>
      <Body tone="soft">soft: descrição abaixo de um título</Body>
      <Body tone="muted">muted: legenda, dica</Body>
      <Body tone="subtle" aria-hidden>
        subtle: só detalhe decorativo
      </Body>
    </div>
  ),
};
