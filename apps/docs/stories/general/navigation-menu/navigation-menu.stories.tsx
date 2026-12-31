import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { CircleCheckIcon, CircleHelpIcon, CircleIcon } from "lucide-react";
import * as React from "react";

const meta: Meta<typeof NavigationMenu> = {
  title: "Components/general/NavigationMenu",
  component: NavigationMenu,
  tags: ["autodocs"],
  argTypes: {
    viewport: {
      control: { type: "boolean" },
      description:
        "Usa um viewport compartilhado que anima a troca entre conteúdos; desligado, cada conteúdo abre embaixo do próprio item",
    },
    orientation: {
      options: ["horizontal", "vertical"],
      control: { type: "radio" },
      description: "Orientação da lista",
    },
    delayDuration: {
      control: { type: "number" },
      description: "Tempo (ms) com o ponteiro em cima até abrir",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ minHeight: 320 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NavigationMenu>;

const products = [
  {
    title: "Análises",
    href: "#analises",
    description: "Acompanhe os números do seu time em painéis.",
  },
  {
    title: "Arquivos",
    href: "#arquivos",
    description: "Guarde e compartilhe documentos em um só lugar.",
  },
  {
    title: "Automações",
    href: "#automacoes",
    description: "Crie fluxos que rodam sozinhos.",
  },
  {
    title: "Integrações",
    href: "#integracoes",
    description: "Conecte as ferramentas que você já usa.",
  },
];

const linkTitleStyle: React.CSSProperties = {
  fontWeight: "var(--font-weight-medium)" as React.CSSProperties["fontWeight"],
  lineHeight: 1,
};

const linkTextStyle: React.CSSProperties = {
  color: "var(--muted-foreground)",
  lineHeight: "var(--leading-tight)",
};

const ListItem = ({
  title,
  href,
  children,
}: {
  title: string;
  href: string;
  children: React.ReactNode;
}) => (
  <li>
    <NavigationMenuLink href={href}>
      <div style={linkTitleStyle}>{title}</div>
      <p style={linkTextStyle}>{children}</p>
    </NavigationMenuLink>
  </li>
);

const Example = (args: React.ComponentProps<typeof NavigationMenu>) => (
  <NavigationMenu {...args}>
    <NavigationMenuList>
      <NavigationMenuItem>
        <NavigationMenuTrigger>Início</NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul
            style={{
              display: "grid",
              gridTemplateColumns: "0.75fr 1fr",
              gap: 8,
              width: "min(460px, 100vw - 60px)",
            }}
          >
            <li style={{ gridRow: "span 3" }}>
              <NavigationMenuLink
                href="#inicio"
                style={{
                  height: "100%",
                  justifyContent: "flex-end",
                  padding: 16,
                  background: "var(--primary-soft)",
                  color: "var(--primary-soft-foreground)",
                }}
              >
                <div style={{ ...linkTitleStyle, fontSize: "var(--text-lg)" }}>
                  Acme
                </div>
                <p style={{ lineHeight: "var(--leading-tight)" }}>
                  Uma plataforma de exemplo para times.
                </p>
              </NavigationMenuLink>
            </li>
            <ListItem href="#comecar" title="Começar">
              Crie sua conta e o primeiro projeto.
            </ListItem>
            <ListItem href="#instalar" title="Instalação">
              Como instalar os pacotes do design system.
            </ListItem>
            <ListItem href="#tipografia" title="Tipografia">
              Fontes, tamanhos e pesos do tema.
            </ListItem>
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuTrigger>Produtos</NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 8,
              width: "min(520px, 100vw - 60px)",
            }}
          >
            {products.map((product) => (
              <ListItem
                key={product.title}
                title={product.title}
                href={product.href}
              >
                {product.description}
              </ListItem>
            ))}
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuTrigger>Status</NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul
            style={{
              display: "grid",
              gap: 4,
              width: "min(200px, 100vw - 60px)",
            }}
          >
            <li>
              <NavigationMenuLink
                href="#backlog"
                style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
              >
                <CircleHelpIcon />
                Backlog
              </NavigationMenuLink>
            </li>
            <li>
              <NavigationMenuLink
                href="#todo"
                style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
              >
                <CircleIcon />A fazer
              </NavigationMenuLink>
            </li>
            <li>
              <NavigationMenuLink
                href="#feito"
                style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
              >
                <CircleCheckIcon />
                Feito
              </NavigationMenuLink>
            </li>
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink
          href="#docs"
          active
          className={navigationMenuTriggerStyle}
        >
          Documentação
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuIndicator />
    </NavigationMenuList>
  </NavigationMenu>
);

export const Default: Story = {
  args: {
    viewport: true,
  },
  render: (args) => <Example {...args} />,
};

export const WithoutViewport: Story = {
  args: {
    viewport: false,
  },
  render: (args) => <Example {...args} />,
};

export const LinksOnly: Story = {
  render: (args) => (
    <NavigationMenu {...args}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink
            href="#visao-geral"
            active
            className={navigationMenuTriggerStyle}
          >
            Visão geral
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink
            href="#projetos"
            className={navigationMenuTriggerStyle}
          >
            Projetos
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink
            href="#configuracoes"
            className={navigationMenuTriggerStyle}
          >
            Configurações
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
};
