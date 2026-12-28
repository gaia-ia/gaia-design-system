import { Body, Title } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Title> = {
  title: "Components/typography/Title",
  tags: ["autodocs"],
  component: Title,
  argTypes: {
    variant: {
      options: [
        "display",
        "headline",
        "title",
        "subheading-bold",
        "subheading",
        "subtitle",
        "subtitle-small",
      ],
      control: { type: "radio" },
      defaultValue: "title",
      description: "Estilo do título (usa --font-heading e a escala --text-*)",
    },
    tone: {
      options: ["strong", "default", "soft", "muted", "subtle"],
      control: { type: "radio" },
      description:
        "Tom do texto, do mais forte ao mais fraco. O padrão é `strong`. `subtle` é só para detalhe decorativo.",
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
      description: "Conteúdo do título",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Title>;

export const Default: Story = {
  args: {
    children: "Some text here",
    variant: "title",
    as: "span",
  },
};

/** Título forte, subtítulo e texto de apoio mais leves. */
export const ComHierarquia: Story = {
  name: "Com hierarquia",
  render: () => (
    <div style={{ display: "grid", gap: 4 }}>
      <Title as="h2">Relatório mensal</Title>
      <Title as="h3" variant="subheading" tone="soft">
        Últimos 30 dias
      </Title>
      <Body as="p">O total subiu 12% em relação ao mês anterior.</Body>
      <Body as="p" variant="caption" tone="muted">
        Atualizado há 2 horas
      </Body>
    </div>
  ),
};
