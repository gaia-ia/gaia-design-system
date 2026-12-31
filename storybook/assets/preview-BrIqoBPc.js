var A=Object.defineProperty;var l=(n,e)=>A(n,"name",{value:e,configurable:!0});import{j as c}from"./jsx-runtime-CI4hjjks.js";import{r as S}from"./index-BTKtewIM.js";import{U as D,e as B}from"./index-CL1R56LD.js";import{M as P}from"./chunk-D4RADZKF-Be_V-Zj3.js";import"./iframe-CG1Y84Aa.js";import"./index-CX8MsQtg.js";import"./index-COz_CE_n.js";import"./index-B7qynYb3.js";import"./index-BD1fnYAf.js";const w={brandTitle:"GAIA Design System",brandUrl:"./",brandTarget:"_self",colorPrimary:"#9c4a22",colorSecondary:"#9c4a22",fontBase:'"Inter", ui-sans-serif, system-ui, sans-serif',fontCode:'"JetBrains Mono", ui-monospace, monospace',appBorderRadius:8,inputBorderRadius:4},F=D({...w,base:"light",brandImage:"./gaia-logo-dark.svg",appBg:"#f0f2f5",appContentBg:"#f6f7f9",appPreviewBg:"#f6f7f9",appBorderColor:"#d8dce4",textColor:"#1c2230",textInverseColor:"#fdfdfc",textMutedColor:"#5c6475",barBg:"#fdfdfc",barTextColor:"#5c6475",barSelectedColor:"#9c4a22",barHoverColor:"#9c4a22",inputBg:"#fdfdfc",inputBorder:"#7d8696",inputTextColor:"#1c2230"}),L=D({...w,base:"dark",brandImage:"./gaia-logo-light.svg",appBg:"#0c0b0b",appContentBg:"#131211",appPreviewBg:"#131211",appBorderColor:"#383531",textColor:"#faf9f7",textInverseColor:"#1c1a18",textMutedColor:"#a5a09a",barBg:"#1c1b19",barTextColor:"#a5a09a",barSelectedColor:"#e8a57c",barHoverColor:"#e8a57c",inputBg:"#1c1b19",inputBorder:"#867f77",inputTextColor:"#faf9f7"}),O=l(n=>n==="dark"?L:F,"themeFor"),_=`import { Button } from "@gaia-dev/ui";
import type { Meta, StoryContext, StoryFn, StoryObj } from "@storybook/react";
import {
  Download,
  Edit,
  Heart,
  Mail,
  Plus,
  Search,
  Settings,
  Star,
  Trash2,
  Upload,
} from "lucide-react";
import { Link as RouterLink } from "react-router-dom";

import styles from "./styles.module.css";

const iconMap: Record<string, React.ReactNode> = {
  none: null,
  Mail: <Mail size={16} />,
  Plus: <Plus size={16} />,
  Trash2: <Trash2 size={16} />,
  Heart: <Heart size={16} />,
  Star: <Star size={16} />,
  Search: <Search size={16} />,
  Settings: <Settings size={16} />,
  Download: <Download size={16} />,
  Upload: <Upload size={16} />,
  Edit: <Edit size={16} />,
};

const ButtonDecorator = (Story: StoryFn, context: StoryContext) => {
  const { icon, ...restArgs } = context.args;
  const selectedIcon = iconMap[icon as string] ?? null;

  const children = selectedIcon ?? restArgs.children;

  return (
    <div className={styles.panel}>
      <Story
        args={{
          ...restArgs,
          children,
          onClick: () => window.alert("Clicked!"),
        }}
      />
    </div>
  );
};

const meta: Meta<typeof Button> & { argTypes: Record<string, unknown> } = {
  title: "Components/buttons/Button",
  component: Button,
  tags: ["autodocs"],
  decorators: [ButtonDecorator],
  argTypes: {
    loading: {
      control: { type: "boolean" },
      description: "Mostra um Spinner no lugar do texto e ignora cliques",
    },
    variant: {
      options: [
        "default",
        "outline",
        "secondary",
        "ghost",
        "destructive",
        "link",
      ],
      control: { type: "radio" },
      description: "Estilo visual do botão",
    },
    size: {
      options: [
        "default",
        "xs",
        "sm",
        "lg",
        "icon",
        "icon-xs",
        "icon-sm",
        "icon-lg",
      ],
      control: { type: "radio" },
      description: "Tamanho do botão",
    },
    children: {
      control: { type: "text" },
      description: "Conteúdo do botão",
    },
    asChild: {
      control: { type: "boolean" },
      description: "Renderiza o elemento filho como root usando Radix Slot",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Desabilita o botão",
    },
    icon: {
      options: Object.keys(iconMap),
      control: { type: "select" },
      description: "Ícone exibido ao lado do texto",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    children: "Click me",
    variant: "default",
    size: "default",
  },
};

export const Outline: Story = {
  args: {
    children: "Outline",
    variant: "outline",
  },
};

export const Secondary: Story = {
  args: {
    children: "Secondary",
    variant: "secondary",
  },
};

export const Ghost: Story = {
  args: {
    children: "Ghost",
    variant: "ghost",
  },
};

export const Destructive: Story = {
  args: {
    children: "Delete",
    variant: "destructive",
  },
};

export const Link: Story = {
  args: {
    children: "Link button",
    variant: "link",
  },
};

export const Small: Story = {
  args: {
    children: "Small",
    size: "sm",
  },
};

export const Large: Story = {
  args: {
    children: "Large",
    size: "lg",
  },
};

export const ExtraSmall: Story = {
  args: {
    children: "Extra small",
    size: "xs",
  },
};

export const WithIcon: Story = {
  args: {
    children: (
      <>
        <Mail size={16} />
        Send email
      </>
    ),
  },
};

export const IconOnly: Story = {
  args: {
    children: <Plus size={16} />,
    size: "icon",
    "aria-label": "Add item",
  },
};

export const IconDestructive: Story = {
  args: {
    children: <Trash2 size={16} />,
    variant: "destructive",
    size: "icon",
    "aria-label": "Delete item",
  },
};

export const Disabled: Story = {
  args: {
    children: "Disabled",
    disabled: true,
  },
};

export const AsChildLink: Story = {
  args: {
    asChild: true,
    variant: "default",
    children: (
      <RouterLink to="https://google.com" target="_blank">
        Navigate to Google
      </RouterLink>
    ),
  },
};

export const Loading: Story = {
  args: {
    children: "Salvar",
    loading: true,
  },
};
`,G=`import {
  Button,
  ButtonGroup,
  ButtonGroupItem,
  ButtonGroupRoot,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowLeft,
  ArrowRight,
  Copy,
  Minus,
  Plus,
} from "lucide-react";

const meta: Meta<typeof ButtonGroup> = {
  title: "Components/buttons/ButtonGroup",
  component: ButtonGroup,
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      options: ["horizontal", "vertical"],
      control: { type: "radio" },
      description: "Direção do grupo",
    },
  },
  args: {
    orientation: "horizontal",
  },
};

export default meta;
type Story = StoryObj<typeof ButtonGroup>;

export const Default: Story = {
  render: (args) => (
    <ButtonGroup aria-label="Navegação" {...args}>
      <Button variant="outline" size="icon" aria-label="Voltar">
        <ArrowLeft />
      </Button>
      <Button variant="outline">Arquivar</Button>
      <Button variant="outline">Denunciar</Button>
      <Button variant="outline" size="icon" aria-label="Avançar">
        <ArrowRight />
      </Button>
    </ButtonGroup>
  ),
};

export const Vertical: Story = {
  args: { orientation: "vertical" },
  render: (args) => (
    <ButtonGroup aria-label="Zoom" {...args}>
      <Button variant="outline" size="icon" aria-label="Aumentar">
        <Plus />
      </Button>
      <Button variant="outline" size="icon" aria-label="Diminuir">
        <Minus />
      </Button>
    </ButtonGroup>
  ),
};

export const WithSeparator: Story = {
  render: (args) => (
    <ButtonGroup aria-label="Área de transferência" {...args}>
      <Button variant="secondary">Copiar</Button>
      <ButtonGroupSeparator />
      <Button variant="secondary">Colar</Button>
    </ButtonGroup>
  ),
};

export const WithText: Story = {
  render: (args) => (
    <ButtonGroup aria-label="Link" {...args}>
      <ButtonGroupText>https://exemplo.com/convite</ButtonGroupText>
      <Button variant="outline" size="icon" aria-label="Copiar link">
        <Copy />
      </Button>
    </ButtonGroup>
  ),
};

export const Nested: Story = {
  render: (args) => (
    <ButtonGroup aria-label="Editor" {...args}>
      <ButtonGroup aria-label="Alinhamento">
        <Button variant="outline" size="icon" aria-label="À esquerda">
          <AlignLeft />
        </Button>
        <Button variant="outline" size="icon" aria-label="Centralizar">
          <AlignCenter />
        </Button>
        <Button variant="outline" size="icon" aria-label="À direita">
          <AlignRight />
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Ações">
        <Button variant="outline">Desfazer</Button>
        <Button variant="outline">Refazer</Button>
      </ButtonGroup>
    </ButtonGroup>
  ),
};

/** API antiga (radio group com cara de botão). Prefira \`ButtonGroup\` + \`Button\`. */
export const LegacyRadioGroup: Story = {
  name: "Legado: ButtonGroupRoot",
  render: () => (
    <ButtonGroupRoot defaultValue="option1" aria-label="Opções">
      <ButtonGroupItem value="option1">Opção 1</ButtonGroupItem>
      <ButtonGroupItem value="option2">Opção 2</ButtonGroupItem>
      <ButtonGroupItem value="option3">Opção 3</ButtonGroupItem>
    </ButtonGroupRoot>
  ),
};
`,E=`import { ButtonLink } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { Cookie, Croissant, Pizza } from "lucide-react";

const meta: Meta<typeof ButtonLink> = {
  title: "Components/buttons/ButtonLink [Deprecated]",
  component: ButtonLink,
  parameters: {
    docs: {
      description: {
        component:
          '⚠️ **Deprecated:** Use \`<Button asChild><Link to="...">...</Link></Button>\` instead.',
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: {
        type: "text",
      },
      description: "The text to display inside the button",
      defaultValue: "Click me",
    },
    to: {
      control: {
        type: "text",
      },
      defaultValue: "https://exemplo.com",
      description: "The link to navigate to",
    },
    variant: {
      options: ["primary", "secondary", "outlined", "text"],
      control: { type: "radio" },
      defaultValue: "primary",
    },
    size: {
      options: ["extra_large", "large", "small"],
      control: { type: "radio" },
      defaultValue: "large",
    },
    icon: {
      options: ["Sem Ícone", "Pizza", "Cookie", "Croissant"],
      mapping: {
        "Sem Ícone": undefined,
        Pizza,
        Cookie,
        Croissant,
      },
      control: { type: "radio" },
      defaultValue: undefined,
      description:
        "Icon to be displayed on the left or right side of the button, the icon can be any Lucide icon",
    },
    iconPosition: {
      options: ["left", "right"],
      control: { type: "radio" },
      defaultValue: "left",
    },
  },
};

export default meta;
type Story = StoryObj<typeof ButtonLink>;

export const Primary: Story = {
  args: {
    children: "Click me",
    variant: "primary",
    to: "https://exemplo.com",
    target: "_blank",
  },
};

export const Icon: Story = {
  args: {
    variant: "icon",
    "aria-label": "Ver pizzas",
    to: "https://exemplo.com",
    target: "_blank",
    icon: Pizza,
    iconPosition: "left",
  },
};
`,R=`import { ToggleGroup, ToggleGroupItem } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
} from "lucide-react";

const meta: Meta<typeof ToggleGroup> = {
  title: "Components/buttons/ToggleGroup",
  component: ToggleGroup,
  tags: ["autodocs"],
  argTypes: {
    type: {
      options: ["single", "multiple"],
      control: { type: "radio" },
      description: "Seleção única (\`single\`) ou múltipla (\`multiple\`)",
    },
    variant: {
      options: ["default", "outline"],
      control: { type: "radio" },
      description: "Estilo visual dos itens",
    },
    size: {
      options: ["default", "sm", "lg"],
      control: { type: "radio" },
      description: "Tamanho dos itens",
    },
    spacing: {
      control: { type: "number", min: 0, max: 4 },
      description:
        "Espaço entre os itens em passos de 0,25rem; \`0\` deixa os itens colados",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Desabilita todos os itens",
    },
  },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="bold" aria-label="Negrito">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Itálico">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Sublinhado">
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
};

export default meta;
type Story = StoryObj<typeof ToggleGroup>;

export const Default: Story = {
  args: {
    type: "multiple",
  },
};

export const Outline: Story = {
  args: {
    type: "multiple",
    variant: "outline",
    defaultValue: ["bold"],
  },
};

export const Single: Story = {
  args: {
    type: "single",
    variant: "outline",
    defaultValue: "left",
  },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="left" aria-label="Alinhar à esquerda">
        <AlignLeftIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Centralizar">
        <AlignCenterIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Alinhar à direita">
        <AlignRightIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
};

export const WithSpacing: Story = {
  args: {
    type: "multiple",
    variant: "outline",
    spacing: 2,
  },
};

export const WithText: Story = {
  args: {
    type: "single",
    variant: "outline",
    defaultValue: "mes",
  },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="dia">Dia</ToggleGroupItem>
      <ToggleGroupItem value="semana">Semana</ToggleGroupItem>
      <ToggleGroupItem value="mes">Mês</ToggleGroupItem>
    </ToggleGroup>
  ),
};

export const Sizes: Story = {
  args: {
    type: "multiple",
    variant: "outline",
  },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {(["sm", "default", "lg"] as const).map((size) => (
        <ToggleGroup key={size} {...args} size={size}>
          <ToggleGroupItem value="bold" aria-label="Negrito">
            <BoldIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Itálico">
            <ItalicIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Sublinhado">
            <UnderlineIcon />
          </ToggleGroupItem>
        </ToggleGroup>
      ))}
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    type: "multiple",
    variant: "outline",
    disabled: true,
  },
};
`,z=`import { Toggle } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import {
  BoldIcon,
  BookmarkIcon,
  ItalicIcon,
  UnderlineIcon,
} from "lucide-react";

const meta: Meta<typeof Toggle> = {
  title: "Components/buttons/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      options: ["default", "outline"],
      control: { type: "radio" },
      description: "Estilo visual do botão",
    },
    size: {
      options: ["default", "sm", "lg"],
      control: { type: "radio" },
      description: "Tamanho do botão",
    },
    pressed: {
      control: { type: "boolean" },
      description: "Estado ligado (controlado)",
    },
    defaultPressed: {
      control: { type: "boolean" },
      description: "Estado inicial ligado (não controlado)",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Desabilita o botão",
    },
    onPressedChange: {
      action: "pressedChange",
      description: "Chamado quando o estado muda",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Toggle>;

export const Default: Story = {
  args: {
    "aria-label": "Negrito",
    children: <BoldIcon />,
  },
};

export const Outline: Story = {
  args: {
    variant: "outline",
    "aria-label": "Itálico",
    children: <ItalicIcon />,
  },
};

export const WithText: Story = {
  args: {
    "aria-label": "Salvar nos favoritos",
    children: (
      <>
        <BookmarkIcon />
        Favorito
      </>
    ),
  },
};

export const Pressed: Story = {
  args: {
    defaultPressed: true,
    "aria-label": "Sublinhado",
    children: <UnderlineIcon />,
  },
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <Toggle {...args} size="sm" aria-label="Negrito pequeno">
        <BoldIcon />
      </Toggle>
      <Toggle {...args} size="default" aria-label="Negrito padrão">
        <BoldIcon />
      </Toggle>
      <Toggle {...args} size="lg" aria-label="Negrito grande">
        <BoldIcon />
      </Toggle>
    </div>
  ),
  args: {
    variant: "outline",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    "aria-label": "Negrito",
    children: <BoldIcon />,
  },
};
`,N=`import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@gaia-dev/ui";
import type { Meta } from "@storybook/react";

const meta: Meta<typeof Accordion> = {
  title: "Components/general/Accordion",
  component: Accordion,
  tags: ["autodocs"],
};

export default meta;

type Item = {
  question: string;
  answer: string | JSX.Element;
};

export const Default = () => {
  const qa: Item[] = [
    {
      question: "Product Information",
      answer: (
        <>
          <p>
            Our flagship product combines cutting-edge technology with sleek
            design. Built with premium materials, it offers unparalleled
            performance and reliability.
          </p>
          <p>
            Key features include advanced processing capabilities, and an
            intuitive user interface designed for both beginners and experts.
          </p>
        </>
      ),
    },
    {
      question: "Shipping Details",
      answer: (
        <>
          <p>
            We offer worldwide shipping through trusted courier partners.
            Standard delivery takes 3-5 business days, while express shipping
            ensures delivery within 1-2 business days.
          </p>
          <p>
            All orders are carefully packaged and fully insured. Track your
            shipment in real-time through our dedicated tracking portal.
          </p>
        </>
      ),
    },
    {
      question: "Return Policy",
      answer: (
        <>
          <p>
            We stand behind our products with a comprehensive 30-day return
            policy. If you&apos;re not completely satisfied, simply return the
            item in its original condition.
          </p>
          <p>
            Our hassle-free return process includes free return shipping and
            full refunds processed within 48 hours of receiving the returned
            item.
          </p>
        </>
      ),
    },
  ];

  return (
    <Accordion
      type="single"
      collapsible
      className="w-full"
      defaultValue="item-0"
    >
      {qa.map(({ question, answer }, index) => (
        <AccordionItem key={index} value={\`item-\${index}\`}>
          <AccordionTrigger>{question}</AccordionTrigger>
          <AccordionContent className="flex flex-col gap-4 text-balance">
            {answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};
`,j=`import {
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
        "Tamanho do AlertDialogContent: \`sm\` é mais estreito, centralizado e com botões lado a lado",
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

/** Controlado: o estado \`open\` fica no componente pai. */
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
`,V=`import { Alert, AlertDescription, AlertTitle } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import {
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  TerminalIcon,
  TriangleAlertIcon,
} from "lucide-react";

const meta: Meta<typeof Alert> = {
  title: "Components/general/Alert",
  component: Alert,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      options: ["default", "destructive", "success", "warning", "info"],
      control: { type: "radio" },
      description: "Estilo visual do alerta",
    },
    children: {
      control: false,
      description:
        "Conteúdo: ícone opcional como primeiro filho, AlertTitle e AlertDescription",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 480 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof Alert>;

export const Default: Story = {
  args: {
    variant: "default",
    children: (
      <>
        <TerminalIcon />
        <AlertTitle>Atenção!</AlertTitle>
        <AlertDescription>
          Você pode adicionar componentes ao seu app pela linha de comando.
        </AlertDescription>
      </>
    ),
  },
};

export const Destructive: Story = {
  args: {
    variant: "destructive",
    children: (
      <>
        <CircleAlertIcon />
        <AlertTitle>Não foi possível processar o pagamento.</AlertTitle>
        <AlertDescription>
          <p>Verifique os dados de cobrança e tente de novo.</p>
          <ul style={{ paddingInlineStart: 20, listStyle: "disc" }}>
            <li>Confira os dados do cartão</li>
            <li>Garanta saldo suficiente</li>
            <li>Verifique o endereço de cobrança</li>
          </ul>
        </AlertDescription>
      </>
    ),
  },
};

/** Sem ícone: título e descrição ocupam toda a largura. */
export const SemIcone: Story = {
  args: {
    children: (
      <>
        <AlertTitle>Atualização disponível</AlertTitle>
        <AlertDescription>
          Uma nova versão está pronta para instalar.
        </AlertDescription>
      </>
    ),
  },
};

/** Só o título, sem descrição. */
export const SoTitulo: Story = {
  args: {
    children: (
      <>
        <CircleCheckIcon />
        <AlertTitle>Alterações salvas com sucesso.</AlertTitle>
      </>
    ),
  },
};

/** Todas as variantes, incluindo os status suaves (success, warning, info). */
export const Variantes: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <Alert>
        <TerminalIcon />
        <AlertTitle>Default</AlertTitle>
        <AlertDescription>Informação neutra sobre o sistema.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <CircleAlertIcon />
        <AlertTitle>Destructive</AlertTitle>
        <AlertDescription>Sua sessão expirou. Entre de novo.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <CircleCheckIcon />
        <AlertTitle>Success</AlertTitle>
        <AlertDescription>Campanha publicada.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <TriangleAlertIcon />
        <AlertTitle>Warning</AlertTitle>
        <AlertDescription>Seu plano vence em 3 dias.</AlertDescription>
      </Alert>
      <Alert variant="info">
        <InfoIcon />
        <AlertTitle>Info</AlertTitle>
        <AlertDescription>
          Novos modelos chegam na próxima semana.
        </AlertDescription>
      </Alert>
    </div>
  ),
};
`,q=`import { AspectRatio } from "@gaia-dev/ui";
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
`,H=`import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@gaia-dev/ui";
import type { Meta, StoryFn, StoryObj } from "@storybook/react";

import styles from "./styles.module.css";

const avatarImages = {
  woman:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  man: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  person:
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
};

const AvatarDecorator = (Story: StoryFn) => {
  return (
    <div className={styles.panel}>
      <Story />
    </div>
  );
};

const meta: Meta<typeof Avatar> & { argTypes: Record<string, unknown> } = {
  title: "Components/general/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  decorators: [AvatarDecorator],
  argTypes: {
    size: {
      options: ["default", "sm", "lg"],
      control: { type: "radio" },
      description: "Tamanho do avatar",
    },
    children: {
      control: false,
      description: "Conteúdo interno do avatar",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const Default: Story = {
  args: {
    size: "default",
    children: (
      <>
        <AvatarImage src={avatarImages.woman} alt="Olivia Rhye" />
        <AvatarFallback>OR</AvatarFallback>
      </>
    ),
  },
};

export const Small: Story = {
  args: {
    size: "sm",
    children: (
      <>
        <AvatarImage src={avatarImages.man} alt="Noah Kim" />
        <AvatarFallback>NK</AvatarFallback>
      </>
    ),
  },
};

export const Large: Story = {
  args: {
    size: "lg",
    children: (
      <>
        <AvatarImage src={avatarImages.person} alt="Sophia Lee" />
        <AvatarFallback>SL</AvatarFallback>
      </>
    ),
  },
};

export const Fallback: Story = {
  args: {
    size: "default",
    children: <AvatarFallback>ER</AvatarFallback>,
  },
};

export const BrokenImage: Story = {
  args: {
    size: "default",
    children: (
      <>
        <AvatarImage src="https://invalid-url/avatar.png" alt="Broken avatar" />
        <AvatarFallback>BR</AvatarFallback>
      </>
    ),
  },
};

export const WithBadge: Story = {
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage src={avatarImages.woman} alt="Emma Wilson" />
      <AvatarFallback>EW</AvatarFallback>
      <AvatarBadge />
    </Avatar>
  ),
  args: {
    size: "default",
  },
};

export const Group: Story = {
  render: () => (
    <AvatarGroup>
      <Avatar size="default">
        <AvatarImage src={avatarImages.woman} alt="Olivia Rhye" />
        <AvatarFallback>OR</AvatarFallback>
      </Avatar>

      <Avatar size="default">
        <AvatarImage src={avatarImages.man} alt="Noah Kim" />
        <AvatarFallback>NK</AvatarFallback>
      </Avatar>

      <Avatar size="default">
        <AvatarImage src={avatarImages.person} alt="Sophia Lee" />
        <AvatarFallback>SL</AvatarFallback>
      </Avatar>
    </AvatarGroup>
  ),
};

export const GroupWithCount: Story = {
  render: () => (
    <AvatarGroup>
      <Avatar size="default">
        <AvatarImage src={avatarImages.woman} alt="Olivia Rhye" />
        <AvatarFallback>OR</AvatarFallback>
      </Avatar>

      <Avatar size="default">
        <AvatarImage src={avatarImages.man} alt="Noah Kim" />
        <AvatarFallback>NK</AvatarFallback>
      </Avatar>

      <Avatar size="default">
        <AvatarImage src={avatarImages.person} alt="Sophia Lee" />
        <AvatarFallback>SL</AvatarFallback>
      </Avatar>

      <AvatarGroupCount>+4</AvatarGroupCount>
    </AvatarGroup>
  ),
};

export const SizesComparison: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "16px",
      }}
    >
      <Avatar size="sm">
        <AvatarImage src={avatarImages.woman} alt="Small avatar" />
        <AvatarFallback>SM</AvatarFallback>
      </Avatar>

      <Avatar size="default">
        <AvatarImage src={avatarImages.man} alt="Default avatar" />
        <AvatarFallback>DF</AvatarFallback>
      </Avatar>

      <Avatar size="lg">
        <AvatarImage src={avatarImages.person} alt="Large avatar" />
        <AvatarFallback>LG</AvatarFallback>
      </Avatar>
    </div>
  ),
};
`,U=`import { Badge } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { BadgeCheck } from "lucide-react";

const VARIANTS = [
  "default",
  "secondary",
  "destructive",
  "outline",
  "ghost",
  "link",
  "success",
  "warning",
  "info",
] as const;

const meta: Meta<typeof Badge> = {
  title: "Components/general/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: { type: "text" },
      description: "Texto exibido dentro do badge",
    },
    variant: {
      options: VARIANTS,
      control: { type: "radio" },
      description:
        "Estilo visual. As do shadcn (default, secondary, destructive, outline, ghost, link) e as de status em versão suave (success, warning, info).",
    },
    asChild: {
      control: { type: "boolean" },
      description: "Renderiza o filho (ex.: um link) no lugar do \`<span>\`",
    },
  },
  args: {
    children: "Badge",
    variant: "default",
  },
};

export default meta;

type Story = StoryObj<typeof Badge>;

export const Default: Story = {};

export const Secondary: Story = {
  args: { variant: "secondary" },
};

export const Destructive: Story = {
  args: { variant: "destructive", children: "Erro" },
};

export const Outline: Story = {
  args: { variant: "outline" },
};

/** Todas as variantes lado a lado, para comparar. */
export const Variantes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {VARIANTS.map((variant) => (
        <Badge key={variant} variant={variant}>
          {variant}
        </Badge>
      ))}
    </div>
  ),
};

/** Status em versão suave, para tabelas e listas. */
export const Status: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <Badge variant="success">Ativo</Badge>
      <Badge variant="warning">Pendente</Badge>
      <Badge variant="info">Em análise</Badge>
      <Badge variant="destructive">Cancelado</Badge>
    </div>
  ),
};

export const ComIcone: Story = {
  render: () => (
    <Badge variant="secondary">
      <BadgeCheck />
      Verificado
    </Badge>
  ),
};

export const ComoLink: Story = {
  render: () => (
    <Badge asChild variant="outline">
      <a href="#notificacoes">3 notificações</a>
    </Badge>
  ),
};
`,W=`import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
} from "@gaia-dev/ui";
import type { Meta, StoryFn, StoryObj } from "@storybook/react";

import styles from "./styles.module.css";

const ThemeDecorator = (Story: StoryFn) => (
  <div className={styles.panel}>
    <Story />
  </div>
);

const meta: Meta = {
  title: "Components/general/Breadcrumb",
  tags: ["autodocs"],
  decorators: [ThemeDecorator],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/produtos">Produtos</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/produtos/categoria">Categoria</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Página atual</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
};

export const WithEllipsis: Story = {
  render: () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Página atual</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
};

export const AsChildLink: Story = {
  render: () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Button type="button">Home</Button>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Página atual</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
};
`,K=`import {
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Card> = {
  title: "Components/general/Card",
  component: Card,
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: { type: "text" },
      description: "Conteúdo do card",
    },
    className: {
      control: { type: "text" },
      description: "Classes extras",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 380 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof Card>;

/** Uso antigo: conteúdo solto dentro do Card. */
export const Default: Story = {
  args: {
    children: "Conteúdo do card",
  },
};

/** API composta do shadcn: cabeçalho, ação, conteúdo e rodapé. */
export const Composto: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Plano Pro</CardTitle>
        <CardDescription>Uso de créditos deste mês</CardDescription>
        <CardAction>
          <Button variant="link" size="sm">
            Detalhes
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>Você usou 1.240 de 2.000 créditos. O ciclo renova em 12 dias.</p>
      </CardContent>
      <CardFooter>
        <Button variant="outline">Cancelar</Button>
        <Button>Fazer upgrade</Button>
      </CardFooter>
    </Card>
  ),
};

export const SoCabecalho: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Notificações</CardTitle>
        <CardDescription>Você tem 3 mensagens não lidas.</CardDescription>
      </CardHeader>
    </Card>
  ),
};
`,$=`import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

import styles from "./styles.module.css";

const meta: Meta<typeof Carousel> = {
  title: "Components/general/Carousel",
  component: Carousel,
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      control: "radio",
      options: ["horizontal", "vertical"],
      description: "Direção de rolagem do carrossel",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "3rem" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Carousel>;

export const Default: Story = {
  args: {
    orientation: "horizontal",
  },
  render: (args) => (
    <Carousel aria-label="Exemplo" {...args}>
      <CarouselContent>
        {Array.from({ length: 5 }, (_, i) => (
          <CarouselItem key={i}>
            <div className={styles.slide}>Slide {i + 1}</div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
};

export const Vertical: Story = {
  args: {
    orientation: "vertical",
  },
  render: (args) => (
    <Carousel aria-label="Exemplo" {...args}>
      <CarouselContent height="200px">
        {Array.from({ length: 5 }, (_, i) => (
          <CarouselItem key={i}>
            <div className={styles.slide}>Slide {i + 1}</div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
};

export const Loop: Story = {
  args: {
    orientation: "horizontal",
    opts: { loop: true },
  },
  render: (args) => (
    <Carousel aria-label="Exemplo" {...args}>
      <CarouselContent>
        {Array.from({ length: 5 }, (_, i) => (
          <CarouselItem key={i}>
            <div className={styles.slide}>Slide {i + 1}</div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
};

export const MultipleSlidesPerView: Story = {
  args: {
    orientation: "horizontal",
    opts: { align: "start" },
  },
  render: (args) => (
    <Carousel aria-label="Exemplo" {...args}>
      <CarouselContent>
        {Array.from({ length: 8 }, (_, i) => (
          <CarouselItem key={i} style={{ flexBasis: "33.333%" }}>
            <div className={styles.slide}>Slide {i + 1}</div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
};

export const WithoutNavigation: Story = {
  args: {
    orientation: "horizontal",
  },
  render: (args) => (
    <Carousel aria-label="Exemplo" {...args}>
      <CarouselContent className={styles.carouselContent}>
        {Array.from({ length: 5 }, (_, i) => (
          <CarouselItem key={i}>
            <div className={styles.slide}>Slide {i + 1}</div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  ),
};
`,J=`import type { ChartConfig } from "@gaia-dev/ui";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@gaia-dev/ui";
import type { Meta } from "@storybook/react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";

const meta: Meta<typeof ChartContainer> = {
  title: "Components/general/Charts",
  component: ChartContainer,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div
        style={{
          width: "100%",
          maxWidth: 600,
          margin: "0 auto",
          padding: "2rem",
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default meta;

// -- Bar Chart (Default) --

const barData = [
  { mes: "Jan", vendas: 186 },
  { mes: "Fev", vendas: 305 },
  { mes: "Mar", vendas: 237 },
  { mes: "Abr", vendas: 173 },
  { mes: "Mai", vendas: 209 },
  { mes: "Jun", vendas: 214 },
];

const barConfig: ChartConfig = {
  vendas: { label: "Vendas", color: "var(--chart-1)" },
};

export const Default = () => (
  <ChartContainer
    config={barConfig}
    aria-label="Vendas por mês, de janeiro a junho"
    description="Vendas: janeiro 186, fevereiro 305, março 237, abril 173, maio 209, junho 214. O pico foi em fevereiro."
  >
    <BarChart data={barData}>
      <CartesianGrid vertical={false} />
      <XAxis dataKey="mes" tickLine={false} axisLine={false} />
      <YAxis tickLine={false} axisLine={false} />
      <ChartTooltip content={<ChartTooltipContent />} />
      <ChartLegend content={<ChartLegendContent />} />
      <Bar dataKey="vendas" fill="var(--color-vendas)" radius={4} />
    </BarChart>
  </ChartContainer>
);

// -- Line Chart --

const lineData = [
  { mes: "Jan", visitantes: 420 },
  { mes: "Fev", visitantes: 380 },
  { mes: "Mar", visitantes: 510 },
  { mes: "Abr", visitantes: 470 },
  { mes: "Mai", visitantes: 590 },
  { mes: "Jun", visitantes: 620 },
];

const lineConfig: ChartConfig = {
  visitantes: { label: "Visitantes", color: "var(--chart-3)" },
};

export const LineChartStory = () => (
  <ChartContainer config={lineConfig}>
    <LineChart data={lineData}>
      <CartesianGrid vertical={false} />
      <XAxis dataKey="mes" tickLine={false} axisLine={false} />
      <YAxis tickLine={false} axisLine={false} />
      <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
      <Line
        type="monotone"
        dataKey="visitantes"
        stroke="var(--color-visitantes)"
        strokeWidth={2}
        dot={{ fill: "var(--color-visitantes)" }}
      />
    </LineChart>
  </ChartContainer>
);

// -- Pie Chart --

const pieData = [
  { navegador: "chrome", usuarios: 275, fill: "var(--color-chrome)" },
  { navegador: "safari", usuarios: 200, fill: "var(--color-safari)" },
  { navegador: "firefox", usuarios: 187, fill: "var(--color-firefox)" },
  { navegador: "edge", usuarios: 173, fill: "var(--color-edge)" },
  { navegador: "outro", usuarios: 90, fill: "var(--color-outro)" },
];

const pieConfig: ChartConfig = {
  usuarios: { label: "Usuários" },
  chrome: { label: "Chrome", color: "var(--chart-1)" },
  safari: { label: "Safari", color: "var(--chart-2)" },
  firefox: { label: "Firefox", color: "var(--chart-3)" },
  edge: { label: "Edge", color: "var(--chart-4)" },
  outro: { label: "Outro", color: "var(--chart-5)" },
};

export const PieChartStory = () => (
  <ChartContainer config={pieConfig}>
    <PieChart>
      <ChartTooltip
        content={<ChartTooltipContent nameKey="navegador" hideLabel />}
      />
      <Pie data={pieData} dataKey="usuarios" nameKey="navegador" />
    </PieChart>
  </ChartContainer>
);

// -- Area Chart --

const areaData = [
  { mes: "Jan", receita: 1200 },
  { mes: "Fev", receita: 1800 },
  { mes: "Mar", receita: 1400 },
  { mes: "Abr", receita: 2200 },
  { mes: "Mai", receita: 1900 },
  { mes: "Jun", receita: 2600 },
];

const areaConfig: ChartConfig = {
  receita: { label: "Receita", color: "var(--chart-2)" },
};

export const AreaChartStory = () => (
  <ChartContainer config={areaConfig}>
    <AreaChart data={areaData}>
      <defs>
        <linearGradient id="fillReceita" x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="5%"
            stopColor="var(--color-receita)"
            stopOpacity={0.8}
          />
          <stop
            offset="95%"
            stopColor="var(--color-receita)"
            stopOpacity={0.1}
          />
        </linearGradient>
      </defs>
      <CartesianGrid vertical={false} />
      <XAxis dataKey="mes" tickLine={false} axisLine={false} />
      <YAxis tickLine={false} axisLine={false} />
      <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
      <Area
        type="monotone"
        dataKey="receita"
        stroke="var(--color-receita)"
        fill="url(#fillReceita)"
        strokeWidth={2}
      />
    </AreaChart>
  </ChartContainer>
);

// -- Multi Series --

const multiData = [
  { mes: "Jan", desktop: 186, mobile: 80 },
  { mes: "Fev", desktop: 305, mobile: 200 },
  { mes: "Mar", desktop: 237, mobile: 120 },
  { mes: "Abr", desktop: 173, mobile: 190 },
  { mes: "Mai", desktop: 209, mobile: 130 },
  { mes: "Jun", desktop: 214, mobile: 140 },
];

const multiConfig: ChartConfig = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-2)" },
};

export const MultiSeries = () => (
  <ChartContainer config={multiConfig}>
    <BarChart data={multiData}>
      <CartesianGrid vertical={false} />
      <XAxis dataKey="mes" tickLine={false} axisLine={false} />
      <YAxis tickLine={false} axisLine={false} />
      <ChartTooltip content={<ChartTooltipContent />} />
      <ChartLegend content={<ChartLegendContent />} />
      <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
      <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
    </BarChart>
  </ChartContainer>
);

// -- Cores padrão do tema --
// Sem \`color\` no config, cada série recebe --chart-1…5 na ordem.

const defaultColorsConfig: ChartConfig = {
  desktop: { label: "Desktop" },
  mobile: { label: "Mobile" },
};

export const CoresPadrao = () => (
  <ChartContainer
    config={defaultColorsConfig}
    aria-label="Visitantes por dispositivo, de janeiro a junho"
    description="Desktop e mobile por mês, com as cores padrão do tema."
  >
    <BarChart data={multiData}>
      <CartesianGrid vertical={false} />
      <XAxis dataKey="mes" tickLine={false} axisLine={false} />
      <YAxis tickLine={false} axisLine={false} />
      <ChartTooltip content={<ChartTooltipContent />} />
      <ChartLegend content={<ChartLegendContent />} />
      <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
      <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
    </BarChart>
  </ChartContainer>
);
`,Y=`import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { ChevronsUpDownIcon } from "lucide-react";
import { type CSSProperties, useState } from "react";

const itemStyle: CSSProperties = {
  padding: "8px 16px",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius-md)",
  fontFamily: "var(--font-mono)",
  fontSize: "var(--text-sm)",
};

const CollapsibleExample = ({
  defaultOpen = false,
  disabled = false,
}: {
  defaultOpen?: boolean;
  disabled?: boolean;
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      disabled={disabled}
      style={{ display: "grid", gap: 8, width: 350 }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          paddingInline: 16,
        }}
      >
        <strong style={{ fontSize: "var(--text-sm)" }}>
          @acme marcou 3 repositórios
        </strong>
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label={open ? "Recolher" : "Expandir"}
          >
            <ChevronsUpDownIcon />
          </Button>
        </CollapsibleTrigger>
      </div>
      <div style={itemStyle}>@radix-ui/primitives</div>
      <CollapsibleContent>
        <div style={{ display: "grid", gap: 8 }}>
          <div style={itemStyle}>@radix-ui/colors</div>
          <div style={itemStyle}>@stitches/react</div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};

const meta: Meta<typeof CollapsibleExample> = {
  title: "Components/general/Collapsible",
  component: CollapsibleExample,
  tags: ["autodocs"],
  argTypes: {
    defaultOpen: {
      control: "boolean",
      description: "Se começa aberto",
    },
    disabled: {
      control: "boolean",
      description: "Desabilita o gatilho (não abre nem fecha)",
    },
  },
};

export default meta;

type Story = StoryObj<typeof CollapsibleExample>;

export const Default: Story = {
  args: {},
};

export const Aberto: Story = {
  args: { defaultOpen: true },
};

export const Desabilitado: Story = {
  args: { disabled: true },
};
`,X=`import {
  Button,
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@gaia-dev/ui";
import type { Meta } from "@storybook/react";
import {
  Calculator,
  Calendar,
  CreditCard,
  Settings,
  Smile,
  User,
} from "lucide-react";
import { useState } from "react";

const meta: Meta<typeof Command> = {
  title: "Components/general/Command",
  component: Command,
  tags: ["autodocs"],
};

export default meta;

export const Default = () => {
  return (
    <div
      style={{
        width: 350,
        height: 300,
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        boxShadow: "var(--shadow-md)",
        overflow: "hidden",
      }}
    >
      <Command>
        <CommandInput placeholder="Buscar comando..." />
        <CommandList>
          <CommandEmpty>Nenhum resultado encontrado.</CommandEmpty>
          <CommandGroup heading="Sugestões">
            <CommandItem>
              <Calendar />
              Calendário
            </CommandItem>
            <CommandItem>
              <Smile />
              Buscar Emoji
            </CommandItem>
            <CommandItem>
              <Calculator />
              Calculadora
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Configurações">
            <CommandItem>
              <User />
              Perfil
              <CommandShortcut>⌘P</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <CreditCard />
              Cobrança
              <CommandShortcut>⌘B</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <Settings />
              Configurações
              <CommandShortcut>⌘S</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
};

export const DialogVariant = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Abrir Command Palette</Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Buscar comando..." />
        <CommandList>
          <CommandEmpty>Nenhum resultado encontrado.</CommandEmpty>
          <CommandGroup heading="Sugestões">
            <CommandItem>
              <Calendar />
              Calendário
            </CommandItem>
            <CommandItem>
              <Smile />
              Buscar Emoji
            </CommandItem>
            <CommandItem>
              <Calculator />
              Calculadora
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Configurações">
            <CommandItem>
              <User />
              Perfil
              <CommandShortcut>⌘P</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <CreditCard />
              Cobrança
              <CommandShortcut>⌘B</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <Settings />
              Configurações
              <CommandShortcut>⌘S</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
};

export const WithDisabledItems = () => {
  return (
    <div
      style={{
        width: 350,
        height: 250,
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        boxShadow: "var(--shadow-md)",
        overflow: "hidden",
      }}
    >
      <Command>
        <CommandInput placeholder="Buscar comando..." />
        <CommandList>
          <CommandEmpty>Nenhum resultado encontrado.</CommandEmpty>
          <CommandGroup heading="Ações">
            <CommandItem>
              <User />
              Perfil
            </CommandItem>
            <CommandItem disabled>
              <CreditCard />
              Cobrança (indisponível)
            </CommandItem>
            <CommandItem>
              <Settings />
              Configurações
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
};
`,Q=`import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
  PortalContainerProvider,
} from "@gaia-dev/ui";
import type { Meta, StoryFn, StoryObj } from "@storybook/react";
import {
  CreditCardIcon,
  LogOutIcon,
  MailIcon,
  MessageSquareIcon,
  PlusCircleIcon,
  Settings2Icon,
  TrashIcon,
  UserIcon,
  UserPlusIcon,
} from "lucide-react";
import * as React from "react";

import styles from "./styles.module.css";

const ThemePanel = ({
  theme,
  children,
}: {
  theme: "dark" | "light";
  children: React.ReactNode;
}) => {
  const [container, setContainer] = React.useState<HTMLElement | null>(null);
  return (
    <PortalContainerProvider value={container}>
      <div ref={setContainer} className={styles[theme]}>
        {children}
      </div>
    </PortalContainerProvider>
  );
};

const ContextMenuDecorator = (Story: StoryFn) => (
  <div className={styles.wrapper}>
    <ThemePanel theme="dark">
      <Story />
    </ThemePanel>
    <ThemePanel theme="light">
      <Story />
    </ThemePanel>
  </div>
);

const ContextMenuExample = () => (
  <ContextMenu>
    <ContextMenuTrigger className={styles.trigger}>
      Clique com o botão direito
    </ContextMenuTrigger>
    <ContextMenuContent>
      <ContextMenuLabel>Minha Conta</ContextMenuLabel>
      <ContextMenuSeparator />
      <ContextMenuGroup>
        <ContextMenuItem>
          <UserIcon />
          Perfil
        </ContextMenuItem>
        <ContextMenuItem>
          <CreditCardIcon />
          Faturamento
        </ContextMenuItem>
        <ContextMenuItem>
          <Settings2Icon />
          Configurações
        </ContextMenuItem>
      </ContextMenuGroup>
      <ContextMenuSeparator />
      <ContextMenuItem>
        <LogOutIcon />
        Sair
      </ContextMenuItem>
    </ContextMenuContent>
  </ContextMenu>
);

const meta: Meta<typeof ContextMenuExample> = {
  title: "Components/general/ContextMenu",
  component: ContextMenuExample,
  tags: ["autodocs"],
  decorators: [ContextMenuDecorator],
};

export default meta;

type Story = StoryObj<typeof ContextMenuExample>;

export const Default: Story = {};

export const WithInset: Story = {
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className={styles.trigger}>
        Clique com o botão direito
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel inset>Minha Conta</ContextMenuLabel>
        <ContextMenuSeparator />
        <ContextMenuItem inset>Perfil</ContextMenuItem>
        <ContextMenuItem inset>Faturamento</ContextMenuItem>
        <ContextMenuItem inset>Configurações</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem inset>Sair</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
};

export const WithSubMenu: Story = {
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className={styles.trigger}>
        Clique com o botão direito
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuItem>
            <UserIcon />
            Perfil
          </ContextMenuItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger>
              <UserPlusIcon />
              Convidar usuários
            </ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem>
                <MailIcon />
                Por e-mail
              </ContextMenuItem>
              <ContextMenuItem>
                <MessageSquareIcon />
                Por mensagem
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem>
                <PlusCircleIcon />
                Mais opções
              </ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuItem>
          <LogOutIcon />
          Sair
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
};

export const WithShortcuts: Story = {
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className={styles.trigger}>
        Clique com o botão direito
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <UserIcon />
          Perfil
          <ContextMenuShortcut>⇧⌘P</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <CreditCardIcon />
          Faturamento
          <ContextMenuShortcut>⌘B</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Settings2Icon />
          Configurações
          <ContextMenuShortcut>⌘S</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>
          <LogOutIcon />
          Sair
          <ContextMenuShortcut>⇧⌘Q</ContextMenuShortcut>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
};

const CheckboxExample = () => {
  const [showStatus, setShowStatus] = React.useState(true);
  const [showPanel, setShowPanel] = React.useState(false);
  const [showActivity, setShowActivity] = React.useState(true);

  return (
    <ContextMenu>
      <ContextMenuTrigger className={styles.trigger}>
        Clique com o botão direito
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel>Visibilidade</ContextMenuLabel>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem
          checked={showStatus}
          onCheckedChange={setShowStatus}
        >
          Exibir status
        </ContextMenuCheckboxItem>
        <ContextMenuCheckboxItem
          checked={showPanel}
          onCheckedChange={setShowPanel}
        >
          Exibir painel lateral
        </ContextMenuCheckboxItem>
        <ContextMenuCheckboxItem
          checked={showActivity}
          onCheckedChange={setShowActivity}
        >
          Exibir atividade recente
        </ContextMenuCheckboxItem>
      </ContextMenuContent>
    </ContextMenu>
  );
};

export const WithCheckboxItems: Story = {
  render: () => <CheckboxExample />,
};

const RadioExample = () => {
  const [theme, setTheme] = React.useState("system");

  return (
    <ContextMenu>
      <ContextMenuTrigger className={styles.trigger}>
        Clique com o botão direito
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel>Tema</ContextMenuLabel>
        <ContextMenuSeparator />
        <ContextMenuRadioGroup value={theme} onValueChange={setTheme}>
          <ContextMenuRadioItem value="light">Claro</ContextMenuRadioItem>
          <ContextMenuRadioItem value="dark">Escuro</ContextMenuRadioItem>
          <ContextMenuRadioItem value="system">Sistema</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
      </ContextMenuContent>
    </ContextMenu>
  );
};

export const WithRadioItems: Story = {
  render: () => <RadioExample />,
};

export const WithDestructive: Story = {
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className={styles.trigger}>
        Clique com o botão direito
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel>Conta</ContextMenuLabel>
        <ContextMenuSeparator />
        <ContextMenuItem>
          <UserIcon />
          Perfil
        </ContextMenuItem>
        <ContextMenuItem>
          <Settings2Icon />
          Configurações
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">
          <TrashIcon />
          Excluir conta
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
};

export const WithDisabledItems: Story = {
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className={styles.trigger}>
        Clique com o botão direito
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel>Conta</ContextMenuLabel>
        <ContextMenuSeparator />
        <ContextMenuItem>
          <UserIcon />
          Perfil
        </ContextMenuItem>
        <ContextMenuItem disabled>
          <CreditCardIcon />
          Faturamento
          <ContextMenuShortcut>⌘B</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem disabled>
          <Settings2Icon />
          Configurações
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>
          <LogOutIcon />
          Sair
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
};
`,Z=`import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const DialogExample = ({
  title = "Título do Dialog",
  description = "Descrição do dialog vai aqui.",
  showCloseButton = true,
  hasFooter = true,
}: {
  title?: string;
  description?: string;
  showCloseButton?: boolean;
  hasFooter?: boolean;
}) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Abrir Dialog</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={showCloseButton}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <p>Conteúdo principal do dialog.</p>
        {hasFooter && (
          <DialogFooter>
            <Button>Confirmar</Button>
            <DialogClose asChild>
              <Button variant="secondary">Cancelar</Button>
            </DialogClose>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
};

const meta: Meta<typeof DialogExample> = {
  title: "Components/general/Dialog",
  component: DialogExample,
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Título exibido no cabeçalho do dialog",
    },
    description: {
      control: "text",
      description: "Descrição exibida abaixo do título",
    },
    showCloseButton: {
      control: "boolean",
      description: "Se deve exibir o botão de fechar no canto superior direito",
    },
    hasFooter: {
      control: "boolean",
      description: "Se deve exibir o rodapé com botões de ação",
    },
  },
};

export default meta;

type Story = StoryObj<typeof DialogExample>;

export const Default: Story = {
  args: {
    title: "Título do Dialog",
    description: "Descrição do dialog vai aqui.",
    showCloseButton: true,
    hasFooter: true,
  },
};

export const WithoutCloseButton: Story = {
  args: {
    title: "Dialog sem Botão de Fechar",
    description: "Este dialog não possui o ícone de fechar no canto.",
    showCloseButton: false,
    hasFooter: true,
  },
};

export const WithoutFooter: Story = {
  args: {
    title: "Dialog sem Rodapé",
    description: "Este dialog não possui botões de ação no rodapé.",
    showCloseButton: true,
    hasFooter: false,
  },
};

export const LongContent: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Abrir Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dialog com Conteúdo Longo</DialogTitle>
          <DialogDescription>
            Este dialog demonstra como o componente se comporta com bastante
            conteúdo.
          </DialogDescription>
        </DialogHeader>
        <div>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
            auctor, nisl eget ultricies ultrices, nisl nisl aliquet nisl, eget
            ultricies nisl nisl eget nisl. Nullam auctor, nisl eget ultricies
            ultrices, nisl nisl aliquet nisl, eget ultricies nisl nisl eget
            nisl.
          </p>
          <p style={{ marginTop: "12px" }}>
            Nullam auctor, nisl eget ultricies ultrices, nisl nisl aliquet nisl,
            eget ultricies nisl nisl eget nisl. Nullam auctor, nisl eget
            ultricies ultrices, nisl nisl aliquet nisl, eget ultricies nisl nisl
            eget nisl.
          </p>
          <p style={{ marginTop: "12px" }}>
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>
        <DialogFooter>
          <Button>Confirmar</Button>
          <DialogClose asChild>
            <Button variant="secondary">Cancelar</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};
`,nn=`import {
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const DrawerExample = ({
  title = "Título do Drawer",
  description = "Descrição do drawer vai aqui.",
  direction = "bottom",
  hasFooter = true,
}: {
  title?: string;
  description?: string;
  direction?: "bottom" | "top" | "left" | "right";
  hasFooter?: boolean;
}) => {
  return (
    <Drawer direction={direction}>
      <DrawerTrigger asChild>
        <Button>Abrir Drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
          <DrawerDescription>{description}</DrawerDescription>
        </DrawerHeader>
        <div style={{ padding: "0 1rem" }}>
          <p>Conteúdo principal do drawer.</p>
        </div>
        {hasFooter && (
          <DrawerFooter>
            <Button>Confirmar</Button>
            <DrawerClose asChild>
              <Button variant="secondary">Cancelar</Button>
            </DrawerClose>
          </DrawerFooter>
        )}
      </DrawerContent>
    </Drawer>
  );
};

const meta: Meta<typeof DrawerExample> = {
  title: "Components/general/Drawer",
  component: DrawerExample,
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Título exibido no cabeçalho do drawer",
    },
    description: {
      control: "text",
      description: "Descrição exibida abaixo do título",
    },
    direction: {
      options: ["bottom", "top", "left", "right"],
      control: { type: "select" },
      description: "Direção de abertura do drawer",
    },
    hasFooter: {
      control: "boolean",
      description: "Se deve exibir o rodapé com botões de ação",
    },
  },
};

export default meta;

type Story = StoryObj<typeof DrawerExample>;

export const Default: Story = {
  args: {
    title: "Título do Drawer",
    description: "Descrição do drawer vai aqui.",
    direction: "bottom",
    hasFooter: true,
  },
};

export const Top: Story = {
  args: {
    title: "Drawer pelo Topo",
    description: "Este drawer abre a partir do topo da tela.",
    direction: "top",
    hasFooter: true,
  },
};

export const Left: Story = {
  args: {
    title: "Drawer pela Esquerda",
    description: "Este drawer abre a partir da esquerda.",
    direction: "left",
    hasFooter: true,
  },
};

export const Right: Story = {
  args: {
    title: "Drawer pela Direita",
    description: "Este drawer abre a partir da direita.",
    direction: "right",
    hasFooter: true,
  },
};

export const WithoutFooter: Story = {
  args: {
    title: "Drawer sem Rodapé",
    description: "Este drawer não possui botões de ação no rodapé.",
    direction: "bottom",
    hasFooter: false,
  },
};
`,en=`import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  PortalContainerProvider,
} from "@gaia-dev/ui";
import type { Meta, StoryFn, StoryObj } from "@storybook/react";
import {
  CreditCardIcon,
  LogOutIcon,
  MailIcon,
  MessageSquareIcon,
  PlusCircleIcon,
  Settings2Icon,
  TrashIcon,
  UserIcon,
  UserPlusIcon,
} from "lucide-react";
import * as React from "react";

import styles from "./styles.module.css";

const ThemePanel = ({
  theme,
  children,
}: {
  theme: "dark" | "light";
  children: React.ReactNode;
}) => {
  const [container, setContainer] = React.useState<HTMLElement | null>(null);
  return (
    <PortalContainerProvider value={container}>
      <div ref={setContainer} className={styles[theme]}>
        {children}
      </div>
    </PortalContainerProvider>
  );
};

const DropdownMenuDecorator = (Story: StoryFn) => (
  <div className={styles.wrapper}>
    <ThemePanel theme="dark">
      <Story />
    </ThemePanel>
    <ThemePanel theme="light">
      <Story />
    </ThemePanel>
  </div>
);

const DropdownMenuExample = () => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button>Abrir Menu</Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent>
      <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuItem>
          <UserIcon />
          Perfil
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CreditCardIcon />
          Faturamento
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings2Icon />
          Configurações
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem>
        <LogOutIcon />
        Sair
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
);

const meta: Meta<typeof DropdownMenuExample> = {
  title: "Components/general/DropdownMenu",
  component: DropdownMenuExample,
  tags: ["autodocs"],
  decorators: [DropdownMenuDecorator],
};

export default meta;

type Story = StoryObj<typeof DropdownMenuExample>;

export const Default: Story = {};

export const WithInset: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Com Inset</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel inset>Minha Conta</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>Perfil</DropdownMenuItem>
        <DropdownMenuItem inset>Faturamento</DropdownMenuItem>
        <DropdownMenuItem inset>Configurações</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>Sair</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const WithDestructive: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Com Destrutivo</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Conta</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <UserIcon />
          Perfil
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings2Icon />
          Configurações
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <TrashIcon />
          Excluir conta
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

const CheckboxExample = () => {
  const [showStatus, setShowStatus] = React.useState(true);
  const [showPanel, setShowPanel] = React.useState(false);
  const [showActivity, setShowActivity] = React.useState(true);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Com Checkboxes</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Visibilidade</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem
          checked={showStatus}
          onCheckedChange={setShowStatus}
        >
          Exibir status
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={showPanel}
          onCheckedChange={setShowPanel}
        >
          Exibir painel lateral
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={showActivity}
          onCheckedChange={setShowActivity}
        >
          Exibir atividade recente
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export const WithCheckboxItems: Story = {
  render: () => <CheckboxExample />,
};

const RadioExample = () => {
  const [theme, setTheme] = React.useState("system");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Com Rádio</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Tema</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
          <DropdownMenuRadioItem value="light">Claro</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark">Escuro</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="system">Sistema</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export const WithRadioItems: Story = {
  render: () => <RadioExample />,
};

export const WithSubMenu: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Com Sub-menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <UserIcon />
            Perfil
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <UserPlusIcon />
              Convidar usuários
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>
                <MailIcon />
                Por e-mail
              </DropdownMenuItem>
              <DropdownMenuItem>
                <MessageSquareIcon />
                Por mensagem
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <PlusCircleIcon />
                Mais opções
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOutIcon />
          Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const WithShortcuts: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Com Atalhos</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <UserIcon />
          Perfil
          <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CreditCardIcon />
          Faturamento
          <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings2Icon />
          Configurações
          <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOutIcon />
          Sair
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const WithDisabledItems: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Com Itens Desabilitados</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Conta</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <UserIcon />
          Perfil
        </DropdownMenuItem>
        <DropdownMenuItem disabled>
          <CreditCardIcon />
          Faturamento
          <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem disabled>
          <Settings2Icon />
          Configurações
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOutIcon />
          Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};
`,tn=`import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@gaia-dev/ui";
import type { Meta, StoryFn, StoryObj } from "@storybook/react";
import { FileSearch, Inbox, PackageOpen, Plus } from "lucide-react";

import styles from "./styles.module.css";

const EmptyDecorator = (Story: StoryFn) => {
  return (
    <div className={styles.panel}>
      <Story />
    </div>
  );
};

const meta: Meta<typeof EmptyMedia> & { argTypes: Record<string, unknown> } = {
  title: "Components/general/Empty",
  component: EmptyMedia,
  tags: ["autodocs"],
  decorators: [EmptyDecorator],
  argTypes: {
    variant: {
      options: ["default", "icon"],
      control: { type: "radio" },
      description:
        "Tratamento visual do slot de mídia: \`icon\` para um quadrado arredondado com fundo suave, \`default\` para artes maiores sem fundo",
    },
  },
};

export default meta;
type Story = StoryObj<typeof EmptyMedia>;

export const Default: Story = {
  args: {
    variant: "icon",
  },
  render: (args) => (
    <Empty>
      <EmptyHeader>
        <EmptyMedia {...args}>
          <Inbox />
        </EmptyMedia>
        <EmptyTitle>Nenhuma mensagem por aqui</EmptyTitle>
        <EmptyDescription>
          Quando você receber novas mensagens, elas aparecerão neste espaço.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
};

export const WithAction: Story = {
  args: {
    variant: "icon",
  },
  render: (args) => (
    <Empty>
      <EmptyHeader>
        <EmptyMedia {...args}>
          <PackageOpen />
        </EmptyMedia>
        <EmptyTitle>Sem produtos cadastrados</EmptyTitle>
        <EmptyDescription>
          Cadastre seu primeiro produto para começar a vender.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={() => window.alert("Criar produto")}>
          <Plus size={16} />
          Criar produto
        </Button>
      </EmptyContent>
    </Empty>
  ),
};

export const IconVariant: Story = {
  args: {
    variant: "icon",
  },
  render: (args) => (
    <Empty>
      <EmptyHeader>
        <EmptyMedia {...args}>
          <FileSearch />
        </EmptyMedia>
        <EmptyTitle>Nenhum resultado encontrado</EmptyTitle>
        <EmptyDescription>
          Tente ajustar os filtros ou refazer sua busca.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
};

export const DefaultVariant: Story = {
  args: {
    variant: "default",
  },
  render: (args) => (
    <Empty>
      <EmptyHeader>
        <EmptyMedia {...args}>
          <Inbox size={48} color="var(--muted-foreground)" />
        </EmptyMedia>
        <EmptyTitle>Tudo limpo por aqui</EmptyTitle>
        <EmptyDescription>
          Você está em dia. Vamos descansar um pouco.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
};

export const WithLink: Story = {
  args: {
    variant: "icon",
  },
  render: (args) => (
    <Empty>
      <EmptyHeader>
        <EmptyMedia {...args}>
          <Inbox />
        </EmptyMedia>
        <EmptyTitle>Sua caixa de entrada está vazia</EmptyTitle>
        <EmptyDescription>
          Saiba mais em{" "}
          <a href="#configuracoes">configurações de notificação</a> para começar
          a receber atualizações.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
};
`,on=`import {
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
`,an=`import { Button, Kbd, KbdGroup } from "@gaia-dev/ui";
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
`,rn=`import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { FilePlusIcon, PrinterIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";

const meta: Meta<typeof Menubar> = {
  title: "Components/general/Menubar",
  component: Menubar,
  tags: ["autodocs"],
  argTypes: {
    loop: {
      control: { type: "boolean" },
      description:
        "Volta ao primeiro menu ao navegar com as setas depois do último",
    },
    dir: {
      options: ["ltr", "rtl"],
      control: { type: "radio" },
      description: "Direção da leitura",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Menubar>;

const ViewMenu = () => {
  const [bookmarks, setBookmarks] = useState(true);
  const [fullUrls, setFullUrls] = useState(false);

  return (
    <MenubarMenu>
      <MenubarTrigger>Exibir</MenubarTrigger>
      <MenubarContent>
        <MenubarCheckboxItem checked={bookmarks} onCheckedChange={setBookmarks}>
          Barra de favoritos
        </MenubarCheckboxItem>
        <MenubarCheckboxItem checked={fullUrls} onCheckedChange={setFullUrls}>
          URLs completas
        </MenubarCheckboxItem>
        <MenubarSeparator />
        <MenubarItem inset>
          Recarregar <MenubarShortcut>⌘R</MenubarShortcut>
        </MenubarItem>
        <MenubarItem inset disabled>
          Forçar recarga <MenubarShortcut>⇧⌘R</MenubarShortcut>
        </MenubarItem>
      </MenubarContent>
    </MenubarMenu>
  );
};

const ProfilesMenu = () => {
  const [profile, setProfile] = useState("ana");

  return (
    <MenubarMenu>
      <MenubarTrigger>Perfis</MenubarTrigger>
      <MenubarContent>
        <MenubarLabel inset>Perfil ativo</MenubarLabel>
        <MenubarRadioGroup value={profile} onValueChange={setProfile}>
          <MenubarRadioItem value="ana">Ana</MenubarRadioItem>
          <MenubarRadioItem value="bruno">Bruno</MenubarRadioItem>
          <MenubarRadioItem value="carla">Carla</MenubarRadioItem>
        </MenubarRadioGroup>
        <MenubarSeparator />
        <MenubarItem inset>Editar perfis…</MenubarItem>
      </MenubarContent>
    </MenubarMenu>
  );
};

export const Default: Story = {
  render: (args) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>Arquivo</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarItem>
              <FilePlusIcon />
              Novo projeto <MenubarShortcut>⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              Nova janela <MenubarShortcut>⌘⇧N</MenubarShortcut>
            </MenubarItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Compartilhar</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Copiar link</MenubarItem>
              <MenubarItem>E-mail</MenubarItem>
              <MenubarItem>Mensagem</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem>
            <PrinterIcon />
            Imprimir… <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem variant="destructive">
            <Trash2Icon />
            Excluir projeto
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Editar</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Desfazer <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Refazer <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Recortar</MenubarItem>
          <MenubarItem>Copiar</MenubarItem>
          <MenubarItem>Colar</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <ViewMenu />
      <ProfilesMenu />
    </Menubar>
  ),
};

export const CheckboxItems: Story = {
  render: (args) => (
    <Menubar {...args}>
      <ViewMenu />
    </Menubar>
  ),
};

export const RadioItems: Story = {
  render: (args) => (
    <Menubar {...args}>
      <ProfilesMenu />
    </Menubar>
  ),
};
`,sn=`import { Button, ModalButtons, ModalContent } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";

// Componente de exemplo para demonstrar o uso do Modal
const ModalExample = ({
  title = "Título do Modal",
  content = "Conteúdo do modal vai aqui.",
  hasButtons = true,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ height: "200px" }}>
      <Button onClick={() => setOpen(true)}>Abrir Modal</Button>
      {open && (
        <ModalContent title={title} onOpenChange={setOpen}>
          <div>{content}</div>
          {hasButtons && (
            <ModalButtons>
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={() => setOpen(false)}>Confirmar</Button>
            </ModalButtons>
          )}
        </ModalContent>
      )}
    </div>
  );
};

const meta: Meta<typeof ModalExample> = {
  title: "Components/general/Modal",
  component: ModalExample,
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Título exibido no topo do modal",
    },
    content: {
      control: "text",
      description: "Conteúdo exibido no corpo do modal",
    },
    hasButtons: {
      control: "boolean",
      description: "Se deve exibir botões de ação no modal",
    },
  },
};

export default meta;

type Story = StoryObj<typeof ModalExample>;

export const Default: Story = {
  args: {
    title: "Título do Modal",
    content: "Conteúdo do modal vai aqui.",
    hasButtons: true,
  },
};

export const WithoutButtons: Story = {
  args: {
    title: "Modal sem Botões",
    content: "Este modal não possui botões de ação.",
    hasButtons: false,
  },
};

export const LongContent: Story = {
  args: {
    title: "Modal com Conteúdo Longo",
    content: \`Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
    Nullam auctor, nisl eget ultricies ultrices, nisl nisl aliquet nisl, 
    eget ultricies nisl nisl eget nisl. Nullam auctor, nisl eget ultricies 
    ultrices, nisl nisl aliquet nisl, eget ultricies nisl nisl eget nisl.
    Nullam auctor, nisl eget ultricies ultrices, nisl nisl aliquet nisl, 
    eget ultricies nisl nisl eget nisl. Nullam auctor, nisl eget ultricies 
    ultrices, nisl nisl aliquet nisl, eget ultricies nisl nisl eget nisl.\`,
    hasButtons: true,
  },
};
`,ln=`import {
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
`,dn=`import {
  Pagination,
  PaginationAll,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@gaia-dev/ui";
import { Meta, StoryObj } from "@storybook/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const PaginationExample = ({ totalPages = 20 }) => {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <PaginationAll
      page={currentPage}
      totalPages={totalPages}
      setPage={setCurrentPage}
    />
  );
};

const meta: Meta<typeof PaginationExample> = {
  title: "Components/general/Pagination",
  component: PaginationExample,
  tags: ["autodocs"],
  argTypes: {
    totalPages: {
      control: { type: "range", min: 1, max: 50, step: 1 },
      description: "Total de páginas",
    },
  },
};

export default meta;

type Story = StoryObj<typeof PaginationExample>;

/** \`PaginationAll\`: monta tudo a partir de \`page\`, \`totalPages\` e \`setPage\`. */
export const Default: Story = {
  args: {
    totalPages: 20,
  },
};

/** Composição manual (API do shadcn), com links reais via \`asChild\`. */
export const Composed: Story = {
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious asChild>
            <a href="#pagina-1">
              <ChevronLeft aria-hidden />
            </a>
          </PaginationPrevious>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink asChild>
            <a href="#pagina-1">1</a>
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink isActive asChild>
            <a href="#pagina-2">2</a>
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink asChild>
            <a href="#pagina-3">3</a>
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext asChild>
            <a href="#pagina-3">
              <ChevronRight aria-hidden />
            </a>
          </PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
};
`,pn=`import {
  Body,
  Button,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const PopoverExample = ({
  align = "center",
  sideOffset = 4,
  content = "Conteúdo do popover vai aqui.",
}: {
  align?: "start" | "center" | "end";
  sideOffset?: number;
  content?: string;
}) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "200px",
      }}
    >
      <Popover>
        <PopoverTrigger asChild>
          <Button>Abrir Popover</Button>
        </PopoverTrigger>
        <PopoverContent
          align={align}
          sideOffset={sideOffset}
          aria-label="Exemplo de popover"
        >
          <p>{content}</p>
        </PopoverContent>
      </Popover>
    </div>
  );
};

const meta: Meta<typeof PopoverExample> = {
  title: "Components/general/Popover",
  component: PopoverExample,
  tags: ["autodocs"],
  argTypes: {
    align: {
      options: ["start", "center", "end"],
      control: { type: "select" },
      description: "Alinhamento do popover em relação ao gatilho",
    },
    sideOffset: {
      control: { type: "number" },
      description:
        "Distância em pixels entre o gatilho e o conteúdo do popover",
    },
    content: {
      control: "text",
      description: "Conteúdo exibido dentro do popover",
    },
  },
};

export default meta;

type Story = StoryObj<typeof PopoverExample>;

export const Default: Story = {
  args: {
    align: "center",
    sideOffset: 4,
    content: "Conteúdo do popover vai aqui.",
  },
};

export const AlignStart: Story = {
  args: {
    align: "start",
    sideOffset: 4,
    content: "Popover alinhado ao início do gatilho.",
  },
};

export const AlignEnd: Story = {
  args: {
    align: "end",
    sideOffset: 4,
    content: "Popover alinhado ao final do gatilho.",
  },
};

export const WithForm: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "300px",
      }}
    >
      <Popover>
        <PopoverTrigger asChild>
          <Button>Editar Nome</Button>
        </PopoverTrigger>
        {/* role="dialog" precisa de nome: aria-labelledby aponta para um texto do conteúdo. */}
        <PopoverContent aria-labelledby="edit-name-title">
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <Body
              variant="label"
              htmlFor="name"
              as="label"
              id="edit-name-title"
            >
              Nome
            </Body>
            <Input id="name" defaultValue="Projeto exemplo" />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  ),
};
`,cn=`import { Progress, ProgressBar } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof ProgressBar> = {
  title: "Components/general/ProgressBar",
  component: ProgressBar,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: { type: "number", min: 1, max: 10 },
      description: "Número total de etapas da barra de progresso",
    },
    currentStep: {
      control: { type: "number", min: 0, max: 10 },
      description: "Etapa atual da barra de progresso",
    },
    color: {
      control: { type: "color" },
      description:
        "Cor do preenchimento. Padrão: \`var(--primary)\` sobre o trilho \`--primary-soft\`. Uma cor própria precisa manter 3:1 sobre o trilho.",
    },
  },
};

export default meta;

type Story = StoryObj<typeof ProgressBar>;

export const Default: Story = {
  args: {
    "aria-label": "Etapas do cadastro",
    size: 5,
    currentStep: 2,
  },
};

export const Empty: Story = {
  args: {
    "aria-label": "Etapas do cadastro",
    size: 5,
    currentStep: 0,
  },
};

export const Halfway: Story = {
  args: {
    "aria-label": "Etapas do cadastro",
    size: 10,
    currentStep: 5,
  },
};

export const Complete: Story = {
  args: {
    "aria-label": "Etapas do cadastro",
    size: 5,
    currentStep: 5,
  },
};

/** Espera sem previsão: \`currentStep={null}\`. */
export const Indeterminate: Story = {
  args: {
    "aria-label": "Etapas do cadastro",
    size: 5,
    currentStep: null,
  },
};

/** \`Progress\`: mesma barra com a API do shadcn (\`value\` de 0 a 100). */
export const ShadcnProgress: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <Progress value={66} aria-label="Progresso do envio" />
    </div>
  ),
};
`,un=`import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const panelStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  height: "100%",
  color: "var(--muted-foreground)",
  fontSize: "var(--text-sm)",
};

const groupStyle: React.CSSProperties = {
  border: "1px solid var(--border)",
  borderRadius: "var(--radius-lg)",
};

const meta: Meta<typeof ResizablePanelGroup> = {
  title: "Components/general/Resizable",
  component: ResizablePanelGroup,
  tags: ["autodocs"],
  argTypes: {
    direction: {
      control: { type: "select" },
      options: ["horizontal", "vertical"],
      description: "Direção do layout dos painéis",
    },
  },
};

export default meta;
type Story = StoryObj<typeof ResizablePanelGroup>;

export const Horizontal: Story = {
  render: () => (
    <ResizablePanelGroup
      direction="horizontal"
      style={{ ...groupStyle, height: 200 }}
    >
      <ResizablePanel defaultSize={50}>
        <div style={panelStyle}>Painel esquerdo</div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={50}>
        <div style={panelStyle}>Painel direito</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
};

export const Vertical: Story = {
  render: () => (
    <ResizablePanelGroup
      direction="vertical"
      style={{ ...groupStyle, height: 300 }}
    >
      <ResizablePanel defaultSize={50}>
        <div style={panelStyle}>Painel superior</div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={50}>
        <div style={panelStyle}>Painel inferior</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
};

export const WithHandleGrip: Story = {
  render: () => (
    <ResizablePanelGroup
      direction="horizontal"
      style={{ ...groupStyle, height: 200 }}
    >
      <ResizablePanel defaultSize={50}>
        <div style={panelStyle}>Painel esquerdo</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={50}>
        <div style={panelStyle}>Painel direito</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
};

export const ThreePanels: Story = {
  render: () => (
    <ResizablePanelGroup
      direction="horizontal"
      style={{ ...groupStyle, height: 200 }}
    >
      <ResizablePanel defaultSize={25}>
        <div style={panelStyle}>Lateral</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={50}>
        <div style={panelStyle}>Principal</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={25}>
        <div style={panelStyle}>Propriedades</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
};
`,mn=`import { ScrollArea, ScrollBar } from "@gaia-dev/ui";
import type { Meta, StoryFn, StoryObj } from "@storybook/react";
import * as React from "react";

import styles from "./styles.module.css";

const ThemePanel = ({
  theme,
  children,
}: {
  theme: "dark" | "light";
  children: React.ReactNode;
}) => <div className={styles[theme]}>{children}</div>;

const ScrollAreaDecorator = (Story: StoryFn) => (
  <div className={styles.wrapper}>
    <ThemePanel theme="dark">
      <Story />
    </ThemePanel>
    <ThemePanel theme="light">
      <Story />
    </ThemePanel>
  </div>
);

const TAGS = [
  "React",
  "TypeScript",
  "CSS Modules",
  "Design System",
  "Radix UI",
  "Storybook",
  "Figma",
  "Tailwind",
  "Accessibility",
  "Component Library",
  "Dark Mode",
  "Light Mode",
  "Monorepo",
  "Turbo",
  "Yarn Workspaces",
];

const ScrollAreaExample = ({
  height = 200,
  width = 220,
  orientation = "vertical",
}: {
  height?: number;
  width?: number;
  orientation?: "vertical" | "horizontal" | "both";
}) => {
  if (orientation === "horizontal") {
    return (
      <ScrollArea
        aria-label="Conteúdo de exemplo"
        style={{ width, height: 60 }}
      >
        <div className={styles.horizontalContent}>
          {TAGS.map((tag) => (
            <div key={tag} className={styles.tag}>
              {tag}
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    );
  }

  if (orientation === "both") {
    return (
      <ScrollArea aria-label="Conteúdo de exemplo" style={{ width, height }}>
        <div className={styles.wideContent}>
          {TAGS.map((tag, i) => (
            <div key={tag} className={styles.listItem}>
              {i + 1}. {tag}
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    );
  }

  return (
    <ScrollArea aria-label="Conteúdo de exemplo" style={{ width, height }}>
      <div className={styles.verticalContent}>
        {TAGS.map((tag, i) => (
          <div key={tag} className={styles.listItem}>
            {i + 1}. {tag}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
};

const meta: Meta<typeof ScrollAreaExample> = {
  title: "Components/general/ScrollArea",
  component: ScrollAreaExample,
  tags: ["autodocs"],
  decorators: [ScrollAreaDecorator],
  argTypes: {
    height: {
      control: { type: "number" },
      description: "Altura da área de rolagem em pixels",
    },
    width: {
      control: { type: "number" },
      description: "Largura da área de rolagem em pixels",
    },
    orientation: {
      options: ["vertical", "horizontal", "both"],
      control: { type: "select" },
      description: "Direção da barra de rolagem exibida",
    },
  },
};

export default meta;

type Story = StoryObj<typeof ScrollAreaExample>;

export const Default: Story = {
  args: {
    height: 200,
    width: 220,
    orientation: "vertical",
  },
};

export const Horizontal: Story = {
  args: {
    width: 280,
    orientation: "horizontal",
  },
};

export const Both: Story = {
  args: {
    height: 200,
    width: 280,
    orientation: "both",
  },
};
`,gn=`import { Separator } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Separator> = {
  title: "Components/general/Separator",
  component: Separator,
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      options: ["horizontal", "vertical"],
      control: { type: "radio" },
      description: "Direção da linha",
    },
    decorative: {
      control: "boolean",
      description:
        "Se verdadeiro, é só visual (role none); se falso, é anunciado como separador",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Separator>;

export const Default: Story = {
  args: { orientation: "horizontal", decorative: true },
  decorators: [
    (Story, { args }) => (
      <div
        style={{
          display: "flex",
          flexDirection: args.orientation === "vertical" ? "row" : "column",
          gap: 16,
          width: 240,
          height: args.orientation === "vertical" ? 40 : undefined,
        }}
      >
        <span>Antes</span>
        <Story />
        <span>Depois</span>
      </div>
    ),
  ],
};

/** Exemplo do shadcn: horizontal separando blocos e vertical entre links. */
export const Composicao: Story = {
  render: () => (
    <div style={{ fontSize: "var(--text-sm)" }}>
      <div style={{ display: "grid", gap: 4 }}>
        <strong>Radix Primitives</strong>
        <p style={{ color: "var(--muted-foreground)" }}>
          Uma biblioteca de componentes de UI de código aberto.
        </p>
      </div>
      <Separator style={{ marginBlock: 16 }} />
      <div
        style={{ display: "flex", alignItems: "center", gap: 16, height: 20 }}
      >
        <span>Blog</span>
        <Separator orientation="vertical" />
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Código</span>
      </div>
    </div>
  ),
};

/** Semântico (decorative=false): leitores de tela anunciam o separador. */
export const Semantico: Story = {
  args: { decorative: false },
  decorators: [
    (Story) => (
      <div style={{ width: 240 }}>
        <Story />
      </div>
    ),
  ],
};
`,bn=`import {
  Button,
  PortalContainerProvider,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@gaia-dev/ui";
import type { Meta, StoryFn, StoryObj } from "@storybook/react";
import * as React from "react";

import styles from "./styles.module.css";

const ThemePanel = ({
  theme,
  children,
}: {
  theme: "dark" | "light";
  children: React.ReactNode;
}) => {
  const [container, setContainer] = React.useState<HTMLElement | null>(null);
  return (
    <PortalContainerProvider value={container}>
      <div ref={setContainer} className={styles[theme]}>
        {children}
      </div>
    </PortalContainerProvider>
  );
};

const SheetDecorator = (Story: StoryFn) => (
  <div className={styles.wrapper}>
    <ThemePanel theme="dark">
      <Story />
    </ThemePanel>
    <ThemePanel theme="light">
      <Story />
    </ThemePanel>
  </div>
);

const SheetExample = ({
  title = "Título do Sheet",
  description = "Descrição do sheet vai aqui.",
  side = "right",
  showCloseButton = true,
  hasFooter = true,
}: {
  title?: string;
  description?: string;
  side?: "top" | "right" | "bottom" | "left";
  showCloseButton?: boolean;
  hasFooter?: boolean;
}) => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button>Abrir Sheet</Button>
      </SheetTrigger>
      <SheetContent side={side} showCloseButton={showCloseButton}>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        <div style={{ padding: "0 1rem" }}>
          <p>Conteúdo principal do sheet.</p>
        </div>
        {hasFooter && (
          <SheetFooter>
            <Button>Confirmar</Button>
            <SheetClose asChild>
              <Button variant="outline">Cancelar</Button>
            </SheetClose>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
};

const meta: Meta<typeof SheetExample> = {
  title: "Components/general/Sheet",
  component: SheetExample,
  tags: ["autodocs"],
  decorators: [SheetDecorator],
  argTypes: {
    title: {
      control: "text",
      description: "Título exibido no cabeçalho do sheet",
    },
    description: {
      control: "text",
      description: "Descrição exibida abaixo do título",
    },
    side: {
      options: ["top", "right", "bottom", "left"],
      control: { type: "select" },
      description: "Borda da tela pela qual o sheet desliza para dentro",
    },
    showCloseButton: {
      control: "boolean",
      description: "Se deve exibir o botão de fechar no canto superior direito",
    },
    hasFooter: {
      control: "boolean",
      description: "Se deve exibir o rodapé com botões de ação",
    },
  },
};

export default meta;

type Story = StoryObj<typeof SheetExample>;

export const Default: Story = {
  args: {
    title: "Título do Sheet",
    description: "Descrição do sheet vai aqui.",
    side: "right",
    showCloseButton: true,
    hasFooter: true,
  },
};

export const Left: Story = {
  args: {
    title: "Sheet pela Esquerda",
    description: "Este sheet abre a partir da esquerda.",
    side: "left",
    showCloseButton: true,
    hasFooter: true,
  },
};

export const Bottom: Story = {
  args: {
    title: "Sheet pelo Rodapé",
    description: "Este sheet abre a partir do rodapé da tela.",
    side: "bottom",
    showCloseButton: true,
    hasFooter: true,
  },
};

export const Top: Story = {
  args: {
    title: "Sheet pelo Topo",
    description: "Este sheet abre a partir do topo da tela.",
    side: "top",
    showCloseButton: true,
    hasFooter: true,
  },
};

export const WithoutCloseButton: Story = {
  args: {
    title: "Sheet sem Botão de Fechar",
    description: "Este sheet não possui o ícone de fechar no canto.",
    side: "right",
    showCloseButton: false,
    hasFooter: true,
  },
};

export const WithoutFooter: Story = {
  args: {
    title: "Sheet sem Rodapé",
    description: "Este sheet não possui botões de ação no rodapé.",
    side: "right",
    showCloseButton: true,
    hasFooter: false,
  },
};
`,yn=`import {
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  Separator,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  type SidebarProps,
  SidebarProvider,
  type SidebarProviderProps,
  SidebarSeparator,
  SidebarTrigger,
  SidebarUserMenu,
} from "@gaia-dev/ui";
import { useArgs } from "@storybook/preview-api";
import type { Meta, StoryObj } from "@storybook/react";
import {
  BarChart3,
  Box,
  CheckSquare,
  FolderKanban,
  Globe,
  Home,
  LifeBuoy,
  type LucideIcon,
  PanelRight,
  Settings,
  Users,
} from "lucide-react";
import { type CSSProperties, useState } from "react";

type Item = {
  title: string;
  icon: LucideIcon;
  badge?: string;
  children?: string[];
};

// Tudo genérico: troque pelos itens do seu app.
const mainItems: Item[] = [
  { title: "Início", icon: Home },
  {
    title: "Projetos",
    icon: FolderKanban,
    children: ["Todos", "Favoritos", "Arquivados"],
  },
  { title: "Tarefas", icon: CheckSquare, badge: "3" },
  { title: "Relatórios", icon: BarChart3 },
];

const adminItems: Item[] = [
  { title: "Usuários", icon: Users },
  { title: "Configurações", icon: Settings },
];

const footerItems: Item[] = [{ title: "Ajuda", icon: LifeBuoy }];

const languages = [
  { value: "pt", label: "Português" },
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
];

const topbarStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  height: "3.5rem",
  paddingInline: 12,
  borderBottom: "1px solid var(--border)",
};

const logoStyle: CSSProperties = {
  display: "grid",
  placeItems: "center",
  flexShrink: 0,
  width: "2rem",
  height: "2rem",
  borderRadius: "var(--radius-md)",
  background: "var(--sidebar-primary)",
  color: "var(--sidebar-primary-foreground)",
};

/** O que dá para mudar no painel Controls. */
type StoryArgs = Required<Pick<SidebarProps, "side" | "collapsible">> &
  Pick<SidebarProps, "mobileTitle" | "mobileSize" | "mobileCloseLabel"> & {
    open: boolean;
    mobile: boolean;
    showHeader: boolean;
    showGroupLabels: boolean;
    showSubItems: boolean;
    showFooterItems: boolean;
    showUserMenu: boolean;
  };

/** As partes que aparecem. Sem recolher ("none"), o botão não faria nada. */
const partsOf = (args: StoryArgs) => ({
  header: args.showHeader,
  groupLabels: args.showGroupLabels,
  subItems: args.showSubItems,
  footer: args.showFooterItems || args.showUserMenu,
  footerItems: args.showFooterItems,
  userMenu: args.showUserMenu,
  toggle: args.collapsible !== "none",
  toggleLeft: args.collapsible !== "none" && args.side === "left",
  toggleRight: args.collapsible !== "none" && args.side === "right",
});

type Parts = ReturnType<typeof partsOf>;

/** Um grupo de itens; o item ativo vem do estado da story. */
const NavItems = ({
  items,
  active,
  show,
  onSelect,
}: {
  items: Item[];
  active: string;
  show: Parts;
  onSelect: (title: string) => void;
}) => (
  <SidebarMenu>
    {items.map((item) => (
      <SidebarMenuItem key={item.title}>
        <SidebarMenuButton
          asChild
          isActive={active === item.title}
          tooltip={item.title}
        >
          <a
            href="#"
            onClick={(event) => {
              event.preventDefault();
              onSelect(item.title);
            }}
          >
            <item.icon aria-hidden />
            <span>{item.title}</span>
          </a>
        </SidebarMenuButton>
        {item.badge && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
        {show.subItems && item.children && (
          <SidebarMenuSub>
            {item.children.map((child) => (
              <SidebarMenuSubItem key={child}>
                <SidebarMenuSubButton
                  href="#"
                  isActive={active === child}
                  onClick={(event) => {
                    event.preventDefault();
                    onSelect(child);
                  }}
                >
                  {child}
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        )}
      </SidebarMenuItem>
    ))}
  </SidebarMenu>
);

/** Menu da conta: os itens de dentro são livres; aqui, configurações e idioma. */
const AccountMenu = ({ onOpenSettings }: { onOpenSettings: () => void }) => {
  const [language, setLanguage] = useState("pt");

  return (
    <SidebarUserMenu
      name="Nome Sobrenome"
      description="nome@exemplo.com"
      onToggleTheme={() => window.alert("Trocar tema")}
      onLogout={() => window.alert("Sair")}
    >
      <DropdownMenuItem onSelect={onOpenSettings}>
        <Settings aria-hidden />
        Configurações
      </DropdownMenuItem>
      <DropdownMenuSub>
        <DropdownMenuSubTrigger>
          <Globe aria-hidden />
          Idioma
        </DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          <DropdownMenuRadioGroup value={language} onValueChange={setLanguage}>
            {languages.map((option) => (
              <DropdownMenuRadioItem key={option.value} value={option.value}>
                {option.label}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
    </SidebarUserMenu>
  );
};

/** Exemplo de app: sidebar montada com as partes + conteúdo ao lado. */
const App = ({
  args,
  ...provider
}: { args: StoryArgs } & SidebarProviderProps) => {
  const show = partsOf(args);
  const [active, setActive] = useState("Início");

  return (
    <SidebarProvider {...provider}>
      <Sidebar
        side={args.side}
        collapsible={args.collapsible}
        mobileTitle={args.mobileTitle}
        mobileSize={args.mobileSize}
        mobileCloseLabel={args.mobileCloseLabel}
      >
        {show.header && (
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" tooltip="Acme">
                  <span style={logoStyle} aria-hidden>
                    <Box size={16} />
                  </span>
                  <span style={{ fontWeight: 600 }}>Acme</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
        )}

        <SidebarContent>
          <SidebarGroup>
            {show.groupLabels && (
              <SidebarGroupLabel>Plataforma</SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <NavItems
                items={mainItems}
                active={active}
                show={show}
                onSelect={setActive}
              />
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup>
            {show.groupLabels && (
              <SidebarGroupLabel>Administração</SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <NavItems
                items={adminItems}
                active={active}
                show={show}
                onSelect={setActive}
              />
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        {show.footer && <SidebarSeparator />}
        {show.footer && (
          <SidebarFooter>
            {show.footerItems && (
              <NavItems
                items={footerItems}
                active={active}
                show={show}
                onSelect={setActive}
              />
            )}
            {show.userMenu && (
              <AccountMenu onOpenSettings={() => setActive("Configurações")} />
            )}
          </SidebarFooter>
        )}
      </Sidebar>

      <SidebarInset>
        <header style={topbarStyle}>
          {show.toggleLeft && <SidebarTrigger />}
          {show.toggleLeft && (
            <Separator
              orientation="vertical"
              style={{ alignSelf: "center", height: "1rem", minHeight: 0 }}
            />
          )}
          <span style={{ fontSize: "var(--text-sm)", fontWeight: 500 }}>
            {active}
          </span>
          {show.toggleRight && (
            <SidebarTrigger style={{ marginLeft: "auto" }}>
              <PanelRight aria-hidden />
            </SidebarTrigger>
          )}
        </header>
        <div style={{ padding: 24, fontSize: "var(--text-sm)" }}>
          <p style={{ margin: 0 }}>O conteúdo da página fica aqui.</p>
          {show.toggle && (
            <p style={{ color: "var(--muted-foreground)" }}>
              Use o botão no topo (ou Ctrl/⌘ + B) para recolher a sidebar.
            </p>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};

/**
 * Ajusta o código do "Show code" (ver \`.storybook/showCode.js\`) aos controles:
 * troca os \`args\` pelos valores e deixa só as partes que aparecem (\`show\`).
 */
const resolveControls = (source: string, args: StoryArgs) => {
  const show = partsOf(args);
  const isShown = (name: string) => show[name as keyof Parts];
  const dedent = (text: string) => text.replace(/^ {2}/gm, "");

  let code = source
    .replace(/^<App\\s[\\s\\S]*\\/>$/, "<App />")
    .replace(/const App = [\\s\\S]*?partsOf\\(args\\);/, "const App = () => {")
    .replace(
      " {...provider}>",
      args.open === false ? " defaultOpen={false}>" : ">",
    )
    .replace(/\\s+\\w+=\\{args\\.(\\w+)\\}/g, (match, name) => {
      const value = args[name as keyof StoryArgs];
      return value === undefined
        ? ""
        : match.replace(/=.*/, \`=\${JSON.stringify(value)}\`);
    })
    // Sem os args, a tag cabe em uma linha.
    .replace(/<Sidebar\\n[^>]*>/, (tag) =>
      tag.replace(/\\s+>/, ">").replace(/\\s+/g, " "),
    )
    .replace(/^ +show(?:,|: Parts;|=\\{show\\})\\n/gm, "")
    // {show.x && <Parte />}
    .replace(/^( *)\\{show\\.(\\w+) && (<.*>)\\}\\n/gm, (_, pad, name, part) =>
      isShown(name) ? \`\${pad}\${part}\\n\` : "",
    )
    // {show.x && outraCondicao && (…)}
    .replace(
      /^( *)\\{show\\.(\\w+) && (?!\\()([\\s\\S]*?\\n\\1\\)\\}\\n)/gm,
      (_, pad, name, rest) => (isShown(name) ? \`\${pad}{\${rest}\` : ""),
    );

  // {show.x && (…)}, de fora para dentro.
  const block = /^( *)\\{show\\.(\\w+) && \\(\\n([\\s\\S]*?\\n)\\1\\)\\}\\n/m;
  while (block.test(code)) {
    code = code.replace(block, (_, _pad, name, content) =>
      isShown(name) ? dedent(content) : "",
    );
  }

  // Linhas em branco que sobraram no começo ou no fim de uma tag.
  return code
    .replace(/(<Sidebar [^>]*>\\n)\\n/, "$1")
    .replace(/\\n\\n(?= *<\\/Sidebar>)/, "\\n");
};

const meta: Meta<StoryArgs> = {
  title: "Components/general/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
  args: {
    side: "left",
    collapsible: "icon",
    mobileTitle: "Menu",
    open: true,
    mobile: false,
    showHeader: true,
    showGroupLabels: true,
    showSubItems: true,
    showFooterItems: true,
    showUserMenu: true,
  },
  argTypes: {
    side: {
      control: { type: "inline-radio" },
      options: ["left", "right"],
      description: "Lado da tela",
      table: { category: "Sidebar" },
    },
    collapsible: {
      control: { type: "inline-radio" },
      options: ["icon", "offcanvas", "none"],
      description:
        "Como recolhe: \`icon\` fica só com os ícones, \`offcanvas\` some, \`none\` não recolhe (dispense o \`SidebarTrigger\`)",
      table: { category: "Sidebar" },
    },
    open: {
      control: { type: "boolean" },
      description:
        "Aberta ou recolhida (prop do \`SidebarProvider\`); acompanha o botão do topo. Sem efeito com \`collapsible\` \`none\`",
      table: { category: "Sidebar" },
      if: { arg: "mobile", truthy: false },
    },
    mobileTitle: {
      control: { type: "text" },
      description: "Nome do painel no celular, lido pelo leitor de tela",
      table: { category: "Sidebar" },
      if: { arg: "mobile" },
    },
    mobileSize: {
      control: { type: "inline-radio" },
      options: ["panel", "full"],
      description:
        "Tamanho no celular: \`panel\` cobre parte da tela, \`full\` cobre a tela inteira e mostra um botão de fechar",
      table: { category: "Sidebar" },
      if: { arg: "mobile" },
    },
    mobileCloseLabel: {
      control: { type: "text" },
      description:
        "Nome do botão de fechar do \`full\`, lido pelo leitor de tela",
      table: { category: "Sidebar" },
      if: { arg: "mobileSize", eq: "full" },
    },
    mobile: {
      control: { type: "boolean" },
      description:
        "Simula uma tela pequena: a sidebar abre como painel pelo botão do topo",
      table: { category: "Exemplo" },
    },
    showHeader: {
      control: { type: "boolean" },
      description: "Mostra o \`SidebarHeader\`",
      table: { category: "Exemplo" },
    },
    showGroupLabels: {
      control: { type: "boolean" },
      description: "Mostra os títulos dos grupos (\`SidebarGroupLabel\`)",
      table: { category: "Exemplo" },
    },
    showSubItems: {
      control: { type: "boolean" },
      description: "Mostra os subitens (\`SidebarMenuSub\`)",
      table: { category: "Exemplo" },
    },
    showFooterItems: {
      control: { type: "boolean" },
      description: "Mostra os itens fixos embaixo (\`SidebarFooter\`)",
      table: { category: "Exemplo" },
    },
    showUserMenu: {
      control: { type: "boolean" },
      description: "Mostra o menu da conta (\`SidebarUserMenu\`)",
      table: { category: "Exemplo" },
    },
  },
  // O botão do topo também muda o controle \`open\`.
  render: function Render(args) {
    const [, updateArgs] = useArgs<StoryArgs>();
    return (
      <App
        args={args}
        open={args.open}
        onOpenChange={(open) => updateArgs({ open })}
        // O controle \`mobile\` decide, não a largura do painel do Storybook.
        mobileBreakpoint={args.mobile ? 100000 : 0}
      />
    );
  },
  parameters: {
    layout: "fullscreen",
    showCode: resolveControls,
    docs: {
      description: {
        component:
          "Sidebar montada por partes, no modelo do shadcn/ui: \`SidebarProvider\` envolve o layout; dentro da \`Sidebar\` vão \`SidebarHeader\`, \`SidebarContent\` (com \`SidebarGroup\` e \`SidebarMenu\`) e \`SidebarFooter\`. Os itens são livres: em cima e embaixo, coloque o que o app precisar. \`SidebarUserMenu\` mostra a pessoa logada e abre um menu com os itens que você passar, mais Tema e Sair. Para usar com o router, passe o link em \`SidebarMenuButton asChild\` (o \`NavLink\` já marca o ativo com \`aria-current\`).",
      },
    },
  },
};

export default meta;

type Story = StoryObj<StoryArgs>;

/** Itens em grupos, subitens, contador, itens fixos embaixo e o menu da conta. */
export const Padrao: Story = {
  name: "Padrão",
};

/** Recolhida em ícones; o nome aparece na dica ao passar o mouse. */
export const Recolhida: Story = {
  args: { open: false },
};

/** Abaixo de \`mobileBreakpoint\`, abre como painel pelo \`SidebarTrigger\`. */
export const Celular: Story = {
  args: { mobile: true },
};

/** Com \`mobileSize="full"\`, o menu do celular cobre a tela inteira. */
export const CelularTelaInteira: Story = {
  name: "Celular em tela inteira",
  args: { mobile: true, mobileSize: "full" },
};

/** O mínimo: uma lista de links, sem rodapé; recolhida, some da tela. */
export const Simples: Story = {
  args: {
    collapsible: "offcanvas",
    showHeader: false,
    showGroupLabels: false,
    showSubItems: false,
    showFooterItems: false,
    showUserMenu: false,
  },
};
`,hn=`import { Skeleton } from "@gaia-dev/ui";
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
`,vn=`import { Badge, Button, Spinner } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Spinner> = {
  title: "Components/general/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  argTypes: {
    "aria-label": {
      control: "text",
      description: "Nome acessível anunciado por leitores de tela",
    },
    strokeWidth: {
      control: { type: "number", min: 1, max: 4, step: 0.5 },
      description: "Espessura do traço do ícone",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Spinner>;

export const Default: Story = {
  args: { "aria-label": "Carregando" },
};

/** Tamanho via \`style\` (ou classe); a cor segue o texto (\`currentColor\`). */
export const TamanhosECores: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <Spinner style={{ width: 12, height: 12 }} />
      <Spinner />
      <Spinner style={{ width: 24, height: 24 }} />
      <Spinner style={{ width: 32, height: 32, color: "var(--primary)" }} />
      <Spinner
        style={{ width: 32, height: 32, color: "var(--muted-foreground)" }}
      />
    </div>
  ),
};

/** Em botões desabilitados durante o carregamento. */
export const EmBotao: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <Button disabled size="sm">
        <Spinner data-icon="inline-start" />
        Carregando…
      </Button>
      <Button variant="outline" disabled size="sm">
        <Spinner data-icon="inline-start" />
        Enviando
      </Button>
      <Button variant="secondary" disabled size="sm">
        Processando
        <Spinner data-icon="inline-end" />
      </Button>
    </div>
  ),
};

export const EmBadge: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8 }}>
      <Badge>
        <Spinner />
        Sincronizando
      </Badge>
      <Badge variant="secondary">
        <Spinner />
        Atualizando
      </Badge>
    </div>
  ),
};
`,Sn=`import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";

const meta: Meta<typeof Table> = {
  title: "Components/general/Table",
  component: Table,
  tags: ["autodocs"],
  argTypes: {
    containerLabel: {
      control: { type: "text" },
      description:
        'Nome acessível do contêiner com rolagem (\`role="region"\`). Padrão: "Tabela".',
    },
    density: {
      control: { type: "radio" },
      options: ["default", "compact"],
      description: "Altura das linhas",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Table>;

const invoices = [
  { id: "INV001", status: "Pago", method: "Cartão", amount: "R$ 250,00" },
  { id: "INV002", status: "Pendente", method: "Pix", amount: "R$ 150,00" },
  { id: "INV003", status: "Em aberto", method: "Boleto", amount: "R$ 350,00" },
  { id: "INV004", status: "Pago", method: "Cartão", amount: "R$ 450,00" },
];

export const Default: Story = {
  args: { containerLabel: "Faturas recentes" },
  render: (args) => (
    <Table {...args}>
      <TableCaption>Lista das faturas recentes.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Fatura</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Método</TableHead>
          <TableHead numeric>Valor</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableCell style={{ fontWeight: "var(--font-weight-medium)" }}>
              {invoice.id}
            </TableCell>
            <TableCell>{invoice.status}</TableCell>
            <TableCell>{invoice.method}</TableCell>
            <TableCell numeric>{invoice.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell numeric>R$ 1.200,00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
};

/** Linha selecionada com \`data-state="selected"\`. */
export const SelectedRow: Story = {
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>Fatura</TableHead>
          <TableHead>Status</TableHead>
          <TableHead numeric>Valor</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice, index) => (
          <TableRow
            key={invoice.id}
            data-state={index === 1 ? "selected" : undefined}
          >
            <TableCell>{invoice.id}</TableCell>
            <TableCell>{invoice.status}</TableCell>
            <TableCell numeric>{invoice.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

const files = [
  { name: "Capa", size: 48 },
  { name: "Banner", size: 1250 },
  { name: "Vitrine", size: 310 },
];

const SortableFiles = () => {
  const [sort, setSort] = useState<"ascending" | "descending">("descending");
  const sign = sort === "ascending" ? 1 : -1;

  return (
    <Table density="compact" containerLabel="Arquivos">
      <TableHeader>
        <TableRow>
          <TableHead>Arquivo</TableHead>
          <TableHead
            numeric
            sort={sort}
            onSort={() =>
              setSort(sort === "ascending" ? "descending" : "ascending")
            }
          >
            Tamanho (KB)
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[...files]
          .sort((a, b) => (a.size - b.size) * sign)
          .map((file) => (
            <TableRow key={file.name}>
              <TableCell>{file.name}</TableCell>
              <TableCell numeric>{file.size.toLocaleString("pt-BR")}</TableCell>
            </TableRow>
          ))}
      </TableBody>
    </Table>
  );
};

/** Linhas baixas e coluna de número ordenável. Quem ordena os dados é o app. */
export const CompactAndSortable: Story = {
  render: () => <SortableFiles />,
};
`,fn=`import { Tabs, TabsContent, TabsList, TabsTrigger } from "@gaia-dev/ui";
import type { Meta } from "@storybook/react";

const meta: Meta<typeof Tabs> = {
  title: "Components/general/Tabs",
  component: Tabs,
  tags: ["autodocs"],
};

export default meta;

export const Default = () => {
  return (
    <Tabs defaultValue="account">
      <TabsList>
        <TabsTrigger value="account">Conta</TabsTrigger>
        <TabsTrigger value="password">Senha</TabsTrigger>
        <TabsTrigger value="settings">Configurações</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <p>Gerencie as informações da sua conta, como nome e e-mail.</p>
      </TabsContent>
      <TabsContent value="password">
        <p>Atualize sua senha para manter sua conta segura.</p>
      </TabsContent>
      <TabsContent value="settings">
        <p>Ajuste as configurações gerais do sistema.</p>
      </TabsContent>
    </Tabs>
  );
};

export const LineVariant = () => {
  return (
    <Tabs defaultValue="overview">
      <TabsList variant="line">
        <TabsTrigger value="overview">Visão Geral</TabsTrigger>
        <TabsTrigger value="analytics">Análises</TabsTrigger>
        <TabsTrigger value="reports">Relatórios</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <p>Resumo das principais métricas e indicadores.</p>
      </TabsContent>
      <TabsContent value="analytics">
        <p>Dados detalhados de uso e comportamento.</p>
      </TabsContent>
      <TabsContent value="reports">
        <p>Relatórios exportáveis com histórico completo.</p>
      </TabsContent>
    </Tabs>
  );
};

export const Vertical = () => {
  return (
    <Tabs defaultValue="profile" orientation="vertical">
      <TabsList>
        <TabsTrigger value="profile">Perfil</TabsTrigger>
        <TabsTrigger value="notifications">Notificações</TabsTrigger>
        <TabsTrigger value="billing">Cobrança</TabsTrigger>
      </TabsList>
      <TabsContent value="profile">
        <p>Edite suas informações de perfil e foto.</p>
      </TabsContent>
      <TabsContent value="notifications">
        <p>Configure suas preferências de notificação.</p>
      </TabsContent>
      <TabsContent value="billing">
        <p>Gerencie seu plano e métodos de pagamento.</p>
      </TabsContent>
    </Tabs>
  );
};

export const Disabled = () => {
  return (
    <Tabs defaultValue="active">
      <TabsList>
        <TabsTrigger value="active">Ativa</TabsTrigger>
        <TabsTrigger value="disabled" disabled>
          Desabilitada
        </TabsTrigger>
        <TabsTrigger value="other">Outra</TabsTrigger>
      </TabsList>
      <TabsContent value="active">
        <p>Esta aba está ativa e pode ser selecionada.</p>
      </TabsContent>
      <TabsContent value="disabled">
        <p>Este conteúdo não pode ser acessado.</p>
      </TabsContent>
      <TabsContent value="other">
        <p>Outra aba disponível para interação.</p>
      </TabsContent>
    </Tabs>
  );
};

export const VerticalLine = () => {
  return (
    <Tabs defaultValue="general" orientation="vertical">
      <TabsList variant="line">
        <TabsTrigger value="general">Geral</TabsTrigger>
        <TabsTrigger value="security">Segurança</TabsTrigger>
        <TabsTrigger value="integrations">Integrações</TabsTrigger>
      </TabsList>
      <TabsContent value="general">
        <p>Configurações gerais da aplicação.</p>
      </TabsContent>
      <TabsContent value="security">
        <p>Opções de segurança e autenticação.</p>
      </TabsContent>
      <TabsContent value="integrations">
        <p>Gerencie integrações com serviços externos.</p>
      </TabsContent>
    </Tabs>
  );
};
`,xn=`import { Button, toast, Toaster } from "@gaia-dev/ui";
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
`,Cn=`import {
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
`,Mn=`import { Checkbox } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { StoryContext, StoryFn } from "@storybook/react";
import { useState } from "react";

// Decorator to make the checkbox interactive
const CheckboxDecorator = (Story: StoryFn, context: StoryContext) => {
  const [isChecked, setIsChecked] = useState(context.args.checked || false);

  return (
    <Story
      args={{
        ...context.args,
        checked: isChecked,
        onChange: () => setIsChecked(!isChecked),
      }}
    />
  );
};

const meta: Meta<typeof Checkbox> = {
  title: "Components/inputs/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  decorators: [CheckboxDecorator],
  argTypes: {
    indeterminate: {
      control: { type: "boolean" },
      description: 'Marcado em parte, como um "selecionar todos" com só alguns',
    },
    label: {
      control: {
        type: "text",
      },
      description: "O texto a ser exibido ao lado do checkbox",
      defaultValue: "Eu concordo com os termos",
    },
    id: {
      control: {
        type: "text",
      },
      description: "ID único para o elemento input",
      defaultValue: "checkbox-example",
    },
    value: {
      control: {
        type: "text",
      },
      description: "Valor do checkbox quando selecionado",
      defaultValue: "checked",
    },
    checked: {
      control: {
        type: "boolean",
      },
      description: "Estado de marcação do checkbox",
      defaultValue: false,
    },
    onChange: {
      action: "changed",
      description: "Função chamada quando o checkbox é alterado",
    },
    disabled: {
      control: {
        type: "boolean",
      },
      description: "Desabilita o checkbox",
      defaultValue: false,
    },
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  args: {
    label: "Eu concordo com os termos",
    id: "checkbox-example",
    value: "checked",
    checked: false,
  },
};

export const Checked: Story = {
  args: {
    label: "Opção selecionada",
    id: "checkbox-checked",
    value: "checked",
    checked: true,
  },
};

export const Indeterminate: Story = {
  args: {
    label: "Selecionar todos",
    id: "checkbox-indeterminate",
    value: "all",
    checked: false,
    indeterminate: true,
  },
};
`,In=`import {
  ColorPicker,
  ColorPickerSwatch,
  PortalContainerProvider,
} from "@gaia-dev/ui";
import type { Meta, StoryFn, StoryObj } from "@storybook/react";
import { StoryContext } from "@storybook/react";
import { type ReactNode, useState } from "react";

import styles from "./styles.module.css";

const ThemePanel = ({
  theme,
  label,
  value,
  children,
}: {
  theme: "light" | "dark";
  label: string;
  value: string;
  children: ReactNode;
}) => {
  const [container, setContainer] = useState<HTMLElement | null>(null);
  return (
    <PortalContainerProvider value={container}>
      <div ref={setContainer} className={\`\${styles.panel} \${styles[theme]}\`}>
        <span className={styles.label}>{label}</span>
        {children}
        <span className={styles.preview} style={{ background: value }} />
        <code className={styles.code}>{value}</code>
      </div>
    </PortalContainerProvider>
  );
};

const ThemeDecorator = (Story: StoryFn, context: StoryContext) => {
  const [value, setValue] = useState<string>(
    (context.args.value as string) ?? "#ff7b00",
  );
  const sharedArgs = { ...context.args, value, onChange: setValue };

  return (
    <div className={styles.wrapper}>
      <ThemePanel theme="light" label="Tema Claro" value={value}>
        <Story args={sharedArgs} />
      </ThemePanel>
      <ThemePanel theme="dark" label="Tema Escuro" value={value}>
        <Story args={sharedArgs} />
      </ThemePanel>
    </div>
  );
};

const meta: Meta<typeof ColorPicker> = {
  title: "Components/inputs/ColorPicker",
  component: ColorPicker,
  tags: ["autodocs"],
  decorators: [ThemeDecorator],
  argTypes: {
    value: {
      control: false,
      description: "Valor controlado da cor como string CSS",
    },
    defaultValue: {
      control: { type: "text" },
      description: "Valor inicial não controlado",
    },
    onChange: {
      action: "changed",
      description: "Callback chamado quando a cor muda",
    },
    inline: {
      control: { type: "boolean" },
      description: "Renderiza o picker inline em vez de popover",
    },
    withoutAlpha: {
      control: { type: "boolean" },
      description: "Oculta o canal alpha e força cores opacas",
    },
    withEyeDropper: {
      control: { type: "boolean" },
      description: "Mostra o botão de conta-gotas (quando suportado)",
    },
    withFormatSelect: {
      control: { type: "boolean" },
      description: "Mostra o seletor de formato (hex, rgb, hsl)",
    },
    withInput: {
      control: { type: "boolean" },
      description: "Mostra o input de texto editável",
    },
    formats: {
      control: { type: "check" },
      options: ["hex", "rgb", "hsl"],
      description: "Formatos disponíveis no seletor",
    },
    defaultFormat: {
      control: { type: "select" },
      options: ["hex", "rgb", "hsl"],
      description: "Formato inicial",
    },
    label: {
      control: { type: "text" },
      description: "Rótulo do campo",
    },
    hint: {
      control: { type: "text" },
      description: "Texto de dica abaixo do campo",
    },
    error: {
      control: { type: "text" },
      description: "Mensagem de erro",
    },
    required: {
      control: { type: "boolean" },
      description: "Marca o campo como obrigatório",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Desabilita o picker",
    },
  },
};

export default meta;

type Story = StoryObj<typeof ColorPicker>;

export const Default: Story = {
  args: {
    value: "#ff7b00",
    label: "Cor da marca",
  },
};

export const Inline: Story = {
  args: {
    value: "#2f92d0",
    inline: true,
    label: "Selecione uma cor",
  },
};

export const WithoutAlpha: Story = {
  args: {
    value: "#47d5a6",
    withoutAlpha: true,
    label: "Cor sólida",
  },
};

export const WithoutEyeDropper: Story = {
  args: {
    value: "#d94a4a",
    withEyeDropper: false,
    label: "Sem conta-gotas",
  },
};

export const HexOnly: Story = {
  args: {
    value: "#ff7b00",
    formats: ["hex"],
    label: "Apenas HEX",
  },
};

export const StartsWithRgb: Story = {
  args: {
    value: "rgba(47, 146, 208, 0.8)",
    defaultFormat: "rgb",
    label: "RGB inicial",
  },
};

export const WithHintAndError: Story = {
  args: {
    value: "#ff7b00",
    label: "Cor primária",
    hint: "Use uma cor com bom contraste para acessibilidade",
    error: "A cor selecionada tem contraste insuficiente",
  },
};

export const Required: Story = {
  args: {
    value: "#ff7b00",
    label: "Cor obrigatória",
    required: true,
  },
};

export const Disabled: Story = {
  args: {
    value: "#ff7b00",
    label: "Cor (desabilitada)",
    disabled: true,
  },
};

export const InlineWithoutToolbar: Story = {
  args: {
    value: "#ff7b00",
    inline: true,
    withInput: false,
    withFormatSelect: false,
    withEyeDropper: false,
    label: "Apenas seleção visual",
  },
};

const SwatchShowcase = () => (
  <div className={styles.swatchRow}>
    <ColorPickerSwatch color="#ff7b00" size="sm" />
    <ColorPickerSwatch color="#2f92d0" size="md" />
    <ColorPickerSwatch color="#47d5a6" size="lg" />
    <ColorPickerSwatch color="rgba(255, 123, 0, 0.5)" size="md" />
    <ColorPickerSwatch
      color="rgba(255, 123, 0, 0.5)"
      size="md"
      withAlphaPreview={false}
    />
  </div>
);

export const SwatchSizes: Story = {
  render: () => <SwatchShowcase />,
  parameters: {
    docs: {
      description: {
        story:
          "O componente \`ColorPickerSwatch\` pode ser usado isoladamente para exibir cores em outras partes da UI.",
      },
    },
  },
};
`,Tn=`import { Combobox, ComboboxMulti } from "@gaia-dev/ui";
import type { Meta, StoryContext, StoryFn, StoryObj } from "@storybook/react";
import { useState } from "react";

const meta: Meta<typeof Combobox> = {
  title: "Components/inputs/Combobox",
  component: Combobox,
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: { type: "text" },
      description: "Rótulo exibido acima do campo",
    },
    id: {
      control: { type: "text" },
      description: "Identificador único do campo (usado para acessibilidade)",
    },
    placeholder: {
      control: { type: "text" },
      description: "Texto exibido quando nenhuma opção está selecionada",
    },
    searchPlaceholder: {
      control: { type: "text" },
      description: "Placeholder do campo de busca interno",
    },
    emptyText: {
      control: { type: "text" },
      description: "Mensagem exibida quando nenhuma opção corresponde à busca",
    },
    hint: {
      control: { type: "text" },
      description: "Texto de ajuda exibido abaixo do campo",
    },
    error: {
      control: { type: "text" },
      description: "Mensagem de erro exibida abaixo do campo",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Desabilita o campo impedindo interação",
    },
    required: {
      control: { type: "boolean" },
      description: "Marca o campo como obrigatório com asterisco no rótulo",
    },
    clearable: {
      control: { type: "boolean" },
      description: "Exibe botão para limpar a seleção atual",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Combobox>;

const ComboboxDecorator = (Story: StoryFn, context: StoryContext) => {
  const [value, setValue] = useState<string | number | undefined>(
    context.args.value as string | number | undefined,
  );
  return (
    <Story
      args={{
        ...context.args,
        value,
        onChange: (v: string | number | null) => setValue(v ?? undefined),
      }}
    />
  );
};

const mockOptions = [
  { value: "option1", label: "Primeira Opção" },
  { value: "option2", label: "Segunda Opção" },
  { value: "option3", label: "Terceira Opção" },
  { value: "option4", label: "Quarta Opção" },
  { value: "option5", label: "Quinta Opção", disabled: true },
];

const groupedOptions = [
  {
    group: "Frutas",
    options: [
      { value: "apple", label: "Maçã" },
      { value: "banana", label: "Banana" },
      { value: "cherry", label: "Cereja" },
    ],
  },
  {
    group: "Legumes",
    options: [
      { value: "carrot", label: "Cenoura" },
      { value: "broccoli", label: "Brócolis" },
      { value: "spinach", label: "Espinafre", disabled: true },
    ],
  },
];

export const Default: Story = {
  decorators: [ComboboxDecorator],
  args: {
    id: "combobox-default",
    label: "Selecione uma opção",
    options: mockOptions,
    placeholder: "Escolha uma opção...",
  },
};

export const WithGroups: Story = {
  decorators: [ComboboxDecorator],
  args: {
    id: "combobox-groups",
    label: "Selecione um alimento",
    options: groupedOptions,
    placeholder: "Escolha um alimento...",
  },
};

export const Clearable: Story = {
  decorators: [ComboboxDecorator],
  args: {
    id: "combobox-clearable",
    label: "Selecione uma opção",
    options: mockOptions,
    placeholder: "Escolha uma opção...",
    value: "option1",
    clearable: true,
    hint: "Clique no × para limpar a seleção",
  },
};

export const WithError: Story = {
  decorators: [ComboboxDecorator],
  args: {
    id: "combobox-error",
    label: "Selecione uma opção",
    options: mockOptions,
    placeholder: "Escolha uma opção...",
    error: "Este campo é obrigatório",
    required: true,
  },
};

export const WithHint: Story = {
  decorators: [ComboboxDecorator],
  args: {
    id: "combobox-hint",
    label: "Selecione uma opção",
    options: mockOptions,
    placeholder: "Escolha uma opção...",
    hint: "Você pode digitar para filtrar as opções",
  },
};

export const Disabled: Story = {
  decorators: [ComboboxDecorator],
  args: {
    id: "combobox-disabled",
    label: "Campo desabilitado",
    options: mockOptions,
    placeholder: "Não disponível",
    value: "option2",
    disabled: true,
  },
};

// Multi-select story uses ComboboxMulti directly
export const MultiSelect: Story = {
  render: () => {
    const MultiWrapper = () => {
      const [value, setValue] = useState<(string | number)[]>([]);
      return (
        <ComboboxMulti
          id="combobox-multi"
          label="Selecione múltiplas opções"
          options={mockOptions}
          placeholder="Adicionar opções..."
          value={value}
          onChange={setValue}
          hint="Pressione Backspace para remover a última opção"
        />
      );
    };
    return <MultiWrapper />;
  },
};

export const MultiSelectWithGroups: Story = {
  render: () => {
    const MultiGroupWrapper = () => {
      const [value, setValue] = useState<(string | number)[]>([]);
      return (
        <ComboboxMulti
          id="combobox-multi-groups"
          label="Selecione alimentos"
          options={groupedOptions}
          placeholder="Adicionar alimentos..."
          value={value}
          onChange={setValue}
        />
      );
    };
    return <MultiGroupWrapper />;
  },
};

export const MultiSelectDisabled: Story = {
  render: () => {
    return (
      <ComboboxMulti
        id="combobox-multi-disabled"
        label="Campo desabilitado"
        options={mockOptions}
        placeholder="Não disponível"
        value={["option1", "option3"]}
        onChange={() => {}}
        disabled
      />
    );
  },
};
`,Dn=`import { DatePicker } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { StoryContext, StoryFn } from "@storybook/react";
import { useState } from "react";
import type { DateRange } from "react-day-picker";

// Decorator for single mode
const SingleDateDecorator = (Story: StoryFn, context: StoryContext) => {
  const [date, setDate] = useState<Date | undefined>(undefined);

  return <Story args={{ ...context.args, date, setDate }} />;
};

// Decorator for range mode
const RangeDateDecorator = (Story: StoryFn, context: StoryContext) => {
  const [date, setDate] = useState<DateRange | undefined>(undefined);

  return <Story args={{ ...context.args, date, setDate }} />;
};

const meta: Meta<typeof DatePicker> = {
  title: "Components/inputs/DatePicker",
  component: DatePicker,
  tags: ["autodocs"],
  decorators: [SingleDateDecorator],
  argTypes: {
    mode: {
      control: { type: "select" },
      options: ["single", "range"],
      description: "Modo de seleção de data",
    },
    language: {
      control: { type: "select" },
      options: ["en", "pt", "es"],
      description: "Idioma do calendário",
    },
    label: {
      control: { type: "text" },
      description: "Texto do rótulo acima do campo",
    },
    hint: {
      control: { type: "text" },
      description: "Texto de dica abaixo do campo",
    },
    placeholder: {
      control: { type: "text" },
      description: "Texto exibido quando nenhuma data está selecionada",
    },
    error: {
      control: { type: "text" },
      description: "Mensagem de erro abaixo do campo",
    },
    required: {
      control: { type: "boolean" },
      description: "Exibe indicador de campo obrigatório",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Desliga o campo. Para bloquear dias, use \`disabledDates\`",
    },
    disabledDates: {
      control: { type: "object" },
      description: "Dias que não podem ser escolhidos",
    },
    clearable: {
      control: { type: "boolean" },
      description: "Mostra um X para apagar a data",
    },
    id: {
      control: { type: "text" },
      description: "ID único para o elemento",
    },
  },
};

export default meta;
type Story = StoryObj<typeof DatePicker>;

export const Default: Story = {
  args: {
    mode: "single",
    language: "en",
    label: "Date",
    id: "datepicker-default",
    placeholder: "Select date",
  },
};

export const Range: Story = {
  decorators: [RangeDateDecorator],
  args: {
    mode: "range",
    language: "en",
    label: "Date range",
    id: "datepicker-range",
    placeholder: "Select range",
  },
};

export const WithHintAndError: Story = {
  args: {
    mode: "single",
    language: "en",
    label: "Birthday",
    id: "datepicker-hint-error",
    hint: "Selecione sua data de nascimento",
    error: "Campo obrigatório",
  },
};

export const Required: Story = {
  args: {
    mode: "single",
    language: "en",
    label: "Required date",
    id: "datepicker-required",
    required: true,
  },
};

export const Disabled: Story = {
  args: {
    mode: "single",
    label: "Data",
    id: "datepicker-disabled",
    disabled: true,
  },
};

export const Clearable: Story = {
  args: {
    mode: "single",
    label: "Data",
    id: "datepicker-clearable",
    clearable: true,
    disabledDates: { dayOfWeek: [0, 6] },
  },
};

export const Portuguese: Story = {
  args: {
    mode: "single",
    language: "pt",
    label: "Data",
    id: "datepicker-pt",
    placeholder: "Selecione uma data",
  },
};

export const Spanish: Story = {
  args: {
    mode: "single",
    language: "es",
    label: "Fecha",
    id: "datepicker-es",
    placeholder: "Seleccione una fecha",
  },
};
`,wn=`import {
  Button,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
  Input,
  NativeSelect,
  NativeSelectOption,
  Switch,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Field> = {
  title: "Components/inputs/Field",
  component: Field,
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      options: ["vertical", "horizontal", "responsive"],
      control: { type: "radio" },
      description:
        "Direção do campo. \`responsive\` fica lado a lado quando o FieldGroup tem 28rem ou mais",
    },
    "data-invalid": {
      control: { type: "boolean" },
      description: "Marca o campo como inválido (rótulo em vermelho)",
    },
    "data-disabled": {
      control: { type: "boolean" },
      description: "Esmaece o rótulo quando o controle está desabilitado",
    },
  } as Meta<typeof Field>["argTypes"],
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: 420 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Field>;

export const Default: Story = {
  args: {
    orientation: "vertical",
  },
  render: (args) => (
    <Field {...args}>
      <FieldLabel htmlFor="field-nome">Nome completo</FieldLabel>
      <Input id="field-nome" placeholder="Maria Silva" />
      <FieldDescription>Como aparece no seu documento.</FieldDescription>
    </Field>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field data-invalid>
      <FieldLabel htmlFor="field-email">E-mail</FieldLabel>
      <Input id="field-email" type="email" defaultValue="maria@" aria-invalid />
      <FieldError errors={[{ message: "Informe um e-mail válido." }]} />
    </Field>
  ),
};

export const MultipleErrors: Story = {
  render: () => (
    <Field data-invalid>
      <FieldLabel htmlFor="field-senha">Senha</FieldLabel>
      <Input id="field-senha" type="password" defaultValue="123" aria-invalid />
      <FieldError
        errors={[
          { message: "Use pelo menos 8 caracteres." },
          { message: "Inclua um número e uma letra." },
          { message: "Use pelo menos 8 caracteres." },
        ]}
      />
    </Field>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <Field orientation="horizontal">
      <FieldContent>
        <FieldLabel htmlFor="field-notificacoes">Notificações</FieldLabel>
        <FieldDescription>
          Avisos por e-mail sobre seus projetos.
        </FieldDescription>
      </FieldContent>
      <Switch id="field-notificacoes" defaultChecked />
    </Field>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Field data-disabled>
      <FieldLabel htmlFor="field-empresa">Empresa</FieldLabel>
      <Input id="field-empresa" defaultValue="Acme" disabled />
      <FieldDescription>Definida pelo administrador da conta.</FieldDescription>
    </Field>
  ),
};

export const Responsive: Story = {
  render: () => (
    <FieldGroup>
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel htmlFor="field-cargo">Cargo</FieldLabel>
          <FieldDescription>Aparece no seu perfil.</FieldDescription>
        </FieldContent>
        <Input id="field-cargo" placeholder="Designer" />
      </Field>
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel htmlFor="field-idioma">Idioma</FieldLabel>
          <FieldDescription>Idioma da interface.</FieldDescription>
        </FieldContent>
        <NativeSelect id="field-idioma" defaultValue="pt">
          <NativeSelectOption value="pt">Português</NativeSelectOption>
          <NativeSelectOption value="en">Inglês</NativeSelectOption>
          <NativeSelectOption value="es">Espanhol</NativeSelectOption>
        </NativeSelect>
      </Field>
    </FieldGroup>
  ),
};

export const ChoiceCard: Story = {
  render: () => (
    <FieldGroup>
      <FieldLabel htmlFor="field-plano-pro">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Plano Pro</FieldTitle>
            <FieldDescription>Projetos ilimitados e suporte.</FieldDescription>
          </FieldContent>
          <Switch id="field-plano-pro" defaultChecked />
        </Field>
      </FieldLabel>
      <FieldLabel htmlFor="field-plano-time">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Plano Time</FieldTitle>
            <FieldDescription>Para equipes de até 20 pessoas.</FieldDescription>
          </FieldContent>
          <Switch id="field-plano-time" />
        </Field>
      </FieldLabel>
    </FieldGroup>
  ),
};

export const Form: Story = {
  render: () => (
    <form onSubmit={(event) => event.preventDefault()}>
      <FieldSet>
        <FieldLegend>Endereço de cobrança</FieldLegend>
        <FieldDescription>Usado na nota fiscal.</FieldDescription>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="field-rua">Rua</FieldLabel>
            <Input id="field-rua" placeholder="Av. Paulista, 1000" />
          </Field>
          <div style={{ display: "flex", gap: 16 }}>
            <Field>
              <FieldLabel htmlFor="field-cidade">Cidade</FieldLabel>
              <Input id="field-cidade" placeholder="São Paulo" />
            </Field>
            <Field>
              <FieldLabel htmlFor="field-uf">Estado</FieldLabel>
              <NativeSelect id="field-uf" defaultValue="SP">
                <NativeSelectOption value="SP">SP</NativeSelectOption>
                <NativeSelectOption value="RJ">RJ</NativeSelectOption>
                <NativeSelectOption value="MG">MG</NativeSelectOption>
              </NativeSelect>
            </Field>
          </div>
          <FieldSeparator>ou</FieldSeparator>
          <Field orientation="horizontal">
            <FieldLabel htmlFor="field-mesmo">
              Usar o endereço da empresa
            </FieldLabel>
            <Switch id="field-mesmo" />
          </Field>
          <Field orientation="horizontal">
            <Button type="submit">Salvar</Button>
            <Button type="button" variant="outline">
              Cancelar
            </Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  ),
};
`,kn=`import {
  FileUpload,
  FileUploadClear,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadItemProgress,
  FileUploadList,
  FileUploadTrigger,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";

const meta: Meta<typeof FileUpload> = {
  title: "Components/inputs/FileUpload",
  component: FileUpload,
  tags: ["autodocs"],
  argTypes: {
    id: {
      control: { type: "text" },
      description: "Identificador único do input de arquivo",
    },
    accept: {
      control: { type: "text" },
      description: "Tipos de arquivo aceitos (formato HTML \`accept\`)",
    },
    maxSize: {
      control: { type: "number" },
      description: "Tamanho máximo por arquivo em bytes",
    },
    maxFiles: {
      control: { type: "number" },
      description: "Número máximo de arquivos permitidos na lista",
    },
    multiple: {
      control: { type: "boolean" },
      description: "Permite seleção de múltiplos arquivos",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Desabilita a interação com o componente",
    },
  },
};

export default meta;
type Story = StoryObj<typeof FileUpload>;

export const Default: Story = {
  args: {
    multiple: true,
  },
  render: (args) => (
    <FileUpload {...args}>
      <FileUploadDropzone />
      <FileUploadTrigger />
      <FileUploadList />
      <FileUploadClear />
    </FileUpload>
  ),
};

export const Multiple: Story = {
  args: {
    multiple: true,
    maxFiles: 5,
  },
  render: (args) => (
    <FileUpload {...args}>
      <FileUploadDropzone>
        <div style={{ textAlign: "center" }}>
          <strong>Drop up to 5 files here</strong>
          <p style={{ color: "var(--muted-foreground)", marginTop: 4 }}>
            or click to browse
          </p>
        </div>
      </FileUploadDropzone>
      <FileUploadList />
      <FileUploadClear />
    </FileUpload>
  ),
};

export const WithValidation: Story = {
  render: () => {
    const ValidationDemo = () => {
      const [rejections, setRejections] = useState<string[]>([]);

      return (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <FileUpload
            multiple
            accept="image/*"
            maxSize={2 * 1024 * 1024}
            onFileValidate={(file) =>
              file.name.toLowerCase().includes("test")
                ? "Filenames containing 'test' are not allowed"
                : null
            }
            onFileReject={(file, message) =>
              setRejections((prev) => [...prev, \`\${file.name}: \${message}\`])
            }
          >
            <FileUploadDropzone>
              <div style={{ textAlign: "center" }}>
                <strong>Images only, max 2 MB each</strong>
                <p style={{ color: "var(--muted-foreground)", marginTop: 4 }}>
                  Filenames with &quot;test&quot; will be rejected
                </p>
              </div>
            </FileUploadDropzone>
            <FileUploadList />
            <FileUploadClear />
          </FileUpload>

          {rejections.length > 0 && (
            <div
              style={{
                padding: 12,
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--destructive)",
                background: "var(--destructive-soft)",
                color: "var(--destructive-soft-foreground)",
              }}
            >
              <strong style={{ color: "var(--destructive)" }}>
                Rejected files
              </strong>
              <ul style={{ margin: "8px 0 0", paddingLeft: 18 }}>
                {rejections.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      );
    };
    return <ValidationDemo />;
  },
};

export const WithDirectUpload: Story = {
  render: () => (
    <FileUpload
      multiple
      onUpload={async (files, { onProgress, onSuccess }) => {
        await Promise.all(
          files.map(
            (file) =>
              new Promise<void>((resolve) => {
                let progress = 0;
                const interval = setInterval(() => {
                  progress += 10;
                  onProgress(file, progress);
                  if (progress >= 100) {
                    clearInterval(interval);
                    onSuccess(file);
                    resolve();
                  }
                }, 200);
              }),
          ),
        );
      }}
    >
      <FileUploadDropzone>
        <div style={{ textAlign: "center" }}>
          <strong>Drop files to simulate upload</strong>
          <p style={{ color: "var(--muted-foreground)", marginTop: 4 }}>
            Each file fills 0–100% over ~2s
          </p>
        </div>
      </FileUploadDropzone>
      <FileUploadList />
      <FileUploadClear />
    </FileUpload>
  ),
};

export const Disabled: Story = {
  args: {
    disabled: true,
    multiple: true,
  },
  render: (args) => (
    <FileUpload {...args}>
      <FileUploadDropzone />
      <FileUploadTrigger />
      <FileUploadList />
    </FileUpload>
  ),
};

export const Controlled: Story = {
  render: () => {
    const ControlledDemo = () => {
      const [files, setFiles] = useState<File[]>([]);
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <FileUpload multiple value={files} onValueChange={setFiles}>
            <FileUploadDropzone />
            <FileUploadTrigger />
            <FileUploadList>
              {files.map((file) => (
                <FileUploadItem key={\`\${file.name}-\${file.size}\`} value={file}>
                  <FileUploadItemPreview />
                  <FileUploadItemMetadata />
                  <FileUploadItemProgress />
                  <FileUploadItemDelete />
                </FileUploadItem>
              ))}
            </FileUploadList>
            <FileUploadClear />
          </FileUpload>
          <p style={{ color: "var(--muted-foreground)" }}>
            Current value: {files.length} file{files.length === 1 ? "" : "s"}
          </p>
        </div>
      );
    };
    return <ControlledDemo />;
  },
};
`,An=`import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
  Kbd,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import {
  ArrowUpIcon,
  CopyIcon,
  InfoIcon,
  MailIcon,
  SearchIcon,
} from "lucide-react";

const meta: Meta<typeof InputGroupAddon> = {
  title: "Components/inputs/InputGroup",
  component: InputGroupAddon,
  tags: ["autodocs"],
  argTypes: {
    align: {
      options: ["inline-start", "inline-end", "block-start", "block-end"],
      control: { type: "radio" },
      description:
        "Posição do complemento: nas laterais (inline) ou acima/abaixo do campo (block)",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: 380 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof InputGroupAddon>;

export const Default: Story = {
  args: {
    align: "inline-start",
  },
  render: (args) => (
    <InputGroup>
      <InputGroupInput placeholder="Buscar..." aria-label="Buscar" />
      <InputGroupAddon {...args}>
        <SearchIcon />
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const WithText: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>R$</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput placeholder="0,00" aria-label="Valor" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>BRL</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput placeholder="meusite" aria-label="Site" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.com.br</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
};

export const WithButton: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <InputGroup>
        <InputGroupInput
          readOnly
          defaultValue="https://exemplo.com/convite/8f2a"
          aria-label="Link de convite"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label="Copiar link">
            <CopyIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <MailIcon />
        </InputGroupAddon>
        <InputGroupInput
          type="email"
          placeholder="voce@empresa.com"
          aria-label="E-mail"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="secondary">Assinar</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
};

export const WithKbd: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput placeholder="Buscar comandos" aria-label="Buscar" />
      <InputGroupAddon align="inline-end">
        <Kbd>⌘K</Kbd>
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const BlockStart: Story = {
  render: () => (
    <InputGroup>
      <InputGroupInput id="ig-nome" placeholder="Maria Silva" />
      <InputGroupAddon align="block-start">
        <label htmlFor="ig-nome">Nome completo</label>
        <InfoIcon style={{ marginLeft: "auto" }} />
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const Textarea: Story = {
  render: () => (
    <InputGroup>
      <InputGroupTextarea
        placeholder="Pergunte qualquer coisa..."
        aria-label="Mensagem"
      />
      <InputGroupAddon align="block-end">
        <InputGroupText>0/280</InputGroupText>
        <InputGroupButton
          variant="default"
          size="icon-xs"
          aria-label="Enviar"
          style={{ marginLeft: "auto" }}
        >
          <ArrowUpIcon />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const Invalid: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon>
        <MailIcon />
      </InputGroupAddon>
      <InputGroupInput
        type="email"
        defaultValue="maria@"
        aria-invalid
        aria-label="E-mail"
      />
    </InputGroup>
  ),
};

export const Disabled: Story = {
  render: () => (
    <InputGroup data-disabled="true">
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput placeholder="Buscar..." aria-label="Buscar" disabled />
    </InputGroup>
  ),
};
`,Bn=`import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  REGEXP_ONLY_DIGITS,
  REGEXP_ONLY_DIGITS_AND_CHARS,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { type ComponentProps, useState } from "react";

const meta: Meta<typeof InputOTP> = {
  title: "Components/inputs/InputOTP",
  component: InputOTP,
  tags: ["autodocs"],
  argTypes: {
    maxLength: {
      control: { type: "number" },
      description: "Quantidade de caracteres do código",
    },
    pattern: {
      control: { type: "text" },
      description:
        "Regex dos caracteres aceitos (ex.: \`REGEXP_ONLY_DIGITS\`, reexportado pelo DS)",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Desabilita o campo",
    },
    "aria-invalid": {
      control: { type: "boolean" },
      description: "Marca o código como inválido (bordas vermelhas)",
    },
    onComplete: {
      action: "complete",
      description: "Chamado quando todas as casas são preenchidas",
    },
  },
  args: {
    maxLength: 6,
    "aria-label": "Código de verificação",
  },
};

export default meta;
type Story = StoryObj<typeof InputOTP>;

// As props do input-otp aceitam \`render\` ou \`children\`; as histórias usam
// sempre \`children\`, então tiramos \`render\` dos args antes de espalhar.
type BaseArgs = Omit<ComponentProps<typeof InputOTP>, "render" | "children">;

const SixSlots = () => (
  <>
    <InputOTPGroup>
      <InputOTPSlot index={0} />
      <InputOTPSlot index={1} />
      <InputOTPSlot index={2} />
    </InputOTPGroup>
    <InputOTPSeparator />
    <InputOTPGroup>
      <InputOTPSlot index={3} />
      <InputOTPSlot index={4} />
      <InputOTPSlot index={5} />
    </InputOTPGroup>
  </>
);

export const Default: Story = {
  render: (args) => (
    <InputOTP {...(args as BaseArgs)} maxLength={6}>
      <SixSlots />
    </InputOTP>
  ),
};

export const OnlyDigits: Story = {
  args: {
    pattern: REGEXP_ONLY_DIGITS,
  },
  render: (args) => (
    <InputOTP {...(args as BaseArgs)} maxLength={6}>
      <InputOTPGroup>
        {Array.from({ length: 6 }, (_, index) => (
          <InputOTPSlot key={index} index={index} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  ),
};

export const Separated: Story = {
  args: {
    pattern: REGEXP_ONLY_DIGITS_AND_CHARS,
  },
  render: (args) => (
    <InputOTP {...(args as BaseArgs)} maxLength={6}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  ),
};

const ControlledExample = () => {
  const [value, setValue] = useState("");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <InputOTP
        maxLength={6}
        value={value}
        onChange={setValue}
        aria-label="Código de verificação"
      >
        <SixSlots />
      </InputOTP>
      <span style={{ color: "var(--muted-foreground)", fontSize: 14 }}>
        {value === ""
          ? "Digite o código enviado por e-mail."
          : \`Digitado: \${value}\`}
      </span>
    </div>
  );
};

export const Controlled: Story = {
  render: () => <ControlledExample />,
};

export const Invalid: Story = {
  args: {
    "aria-invalid": true,
    defaultValue: "123456",
  },
  render: (args) => (
    <InputOTP {...(args as BaseArgs)} maxLength={6}>
      <SixSlots />
    </InputOTP>
  ),
};

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: "123",
  },
  render: (args) => (
    <InputOTP {...(args as BaseArgs)} maxLength={6}>
      <SixSlots />
    </InputOTP>
  ),
};
`,Pn=`import { Input } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Input> = {
  title: "Components/inputs/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: { type: "text" },
      description: "Rótulo exibido acima do campo",
    },
    id: {
      control: { type: "text" },
      description: "ID do input (liga o rótulo, a dica e o erro)",
    },
    error: {
      control: { type: "text" },
      description: "Mensagem de erro; marca o campo com aria-invalid",
    },
    hint: {
      control: { type: "text" },
      description: "Texto de ajuda abaixo do campo",
    },
    placeholder: {
      control: { type: "text" },
      description: "Texto de exemplo dentro do campo",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Desabilita o campo",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    label: "E-mail",
    id: "input-default",
    type: "email",
    placeholder: "voce@empresa.com",
    required: true,
  },
};

export const WithHint: Story = {
  args: {
    label: "E-mail",
    id: "input-hint",
    placeholder: "voce@empresa.com",
    hint: "Nunca compartilhamos seu e-mail.",
  },
};

export const WithError: Story = {
  args: {
    label: "E-mail",
    id: "input-error",
    defaultValue: "voce@",
    error: "Digite um e-mail válido.",
  },
};

export const Disabled: Story = {
  args: {
    label: "E-mail",
    id: "input-disabled",
    placeholder: "voce@empresa.com",
    disabled: true,
  },
};
`,Fn=`import { Input, Label } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Label> = {
  title: "Components/inputs/Label",
  component: Label,
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: "text",
      description: "Texto do rótulo",
    },
    htmlFor: {
      control: "text",
      description: "Id do campo associado ao rótulo",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Label>;

/** Rótulo com um checkbox nativo dentro: clicar no texto marca o campo. */
export const Default: Story = {
  args: {
    children: (
      <>
        <input type="checkbox" id="terms" />
        Aceito os termos e condições
      </>
    ),
  },
};

/** Rótulo acima de um campo de texto, ligado por \`htmlFor\`. */
export const ComCampo: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 8, width: 280 }}>
      <Label htmlFor="email">E-mail</Label>
      <Input id="email" type="email" placeholder="voce@empresa.com" />
    </div>
  ),
};

/**
 * Desabilitado: o rótulo fica esmaecido quando o campo dentro dele, logo
 * antes ou logo depois está desabilitado, ou quando um ancestral tem
 * \`data-disabled="true"\`.
 */
export const Desabilitado: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16, width: 280 }}>
      <Label>
        <input type="checkbox" disabled />
        Campo dentro do rótulo
      </Label>

      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <input type="checkbox" id="after" disabled />
        <Label htmlFor="after">Rótulo depois do campo</Label>
      </div>

      <div style={{ display: "grid", gap: 8 }}>
        <Label htmlFor="name">Rótulo antes do campo</Label>
        <Input id="name" placeholder="Nome" disabled />
      </div>

      <div data-disabled="true" style={{ display: "grid", gap: 8 }}>
        <Label htmlFor="group">Grupo com data-disabled</Label>
        <Input id="group" placeholder="Grupo" disabled />
      </div>
    </div>
  ),
};
`,Ln=`import { Body, Multicheck, Switch } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { StoryContext, StoryFn } from "@storybook/react";
import { useState } from "react";

const frameworkOptions = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "angular", label: "Angular" },
  { value: "svelte", label: "Svelte" },
  { value: "nextjs", label: "Next.js" },
  { value: "nuxt", label: "Nuxt" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
];

const MulticheckDecorator = (Story: StoryFn, context: StoryContext) => {
  const [selectedValues, setSelectedValues] = useState<string[]>(
    (context.args.selectedValues as string[]) || [],
  );
  const [show, setShow] = useState(false);

  return (
    <div
      style={{
        backgroundColor: "var(--muted)",
        padding: "1rem",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        alignItems: "flex-end",
      }}
    >
      <Story
        args={{
          ...context.args,
          selectedValues,
          setSelectedValues,
          show,
          setShow,
        }}
      />

      <div
        style={{
          width: "100%",
        }}
      >
        <Body
          variant="label"
          as="label"
          htmlFor="selected-values"
          onClick={() => setShow((prev) => !prev)}
          style={{
            cursor: "pointer",

            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <Switch
            id="selected-values"
            checked={show}
            onCheckedChange={() => setShow(!show)}
          />
          Show selected values
        </Body>
      </div>

      {show && (
        <div
          style={{
            backgroundColor: "var(--card)",
            borderRadius: "var(--radius-md)",
            padding: "1rem",
            width: "100%",
          }}
        >
          <pre>{JSON.stringify(selectedValues, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

const meta: Meta<typeof Multicheck> = {
  title: "Components/inputs/Multicheck",
  component: Multicheck,
  tags: ["autodocs"],
  decorators: [MulticheckDecorator],
  argTypes: {
    id: {
      control: { type: "text" },
      description: "ID base usado para gerar o id do elemento trigger",
    },
    label: {
      control: { type: "text" },
      description: "Texto do label exibido acima do combobox",
    },
    options: {
      control: { type: "object" },
      description: "Lista de opções disponíveis para seleção",
    },
    selectedValues: {
      control: { type: "object" },
      description: "Valores atualmente selecionados (controlado)",
    },
    setSelectedValues: {
      description: "Função para atualizar os valores selecionados",
    },
    maxShownItems: {
      control: { type: "number" },
      description:
        "Número máximo de badges exibidos antes de mostrar o botão '+N mais'",
    },
    maxSelectedItems: {
      control: { type: "number" },
      description:
        "Número máximo de itens. Ao chegar nele, as outras opções ficam desabilitadas",
    },
    value: {
      control: { type: "object" },
      description: "Valores selecionados (nome novo de \`selectedValues\`)",
    },
    onValueChange: {
      description:
        "Chamado com a lista nova (nome novo de \`setSelectedValues\`)",
    },
    hint: {
      control: { type: "text" },
      description: "Texto de ajuda abaixo do campo",
    },
    error: {
      control: { type: "text" },
      description: "Mensagem de erro abaixo do campo",
    },
    required: {
      control: { type: "boolean" },
      description: "Marca o campo como obrigatório",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Desliga o campo",
    },
    searchPlaceholder: {
      control: { type: "text" },
      description: "Placeholder do campo de busca dentro do dropdown",
    },
    selectPlaceholder: {
      control: { type: "text" },
      description: "Placeholder exibido no trigger quando não há seleções",
    },
    showLessText: {
      control: { type: "text" },
      description: "Texto do badge para colapsar a lista expandida",
    },
    moreText: {
      control: { type: "text" },
      description: 'Sufixo do badge colapsado (ex: "+3 mais")',
    },
    noOptionFoundText: {
      control: { type: "text" },
      description: "Texto exibido quando a busca não retorna resultados",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Multicheck>;

export const Default: Story = {
  args: {
    id: "multicheck-default",
    options: frameworkOptions,
    selectedValues: [],
  },
};

export const WithLabel: Story = {
  args: {
    id: "multicheck-label",
    label: "Frameworks",
    options: frameworkOptions,
    selectedValues: [],
  },
};

export const WithPreselectedValues: Story = {
  args: {
    id: "multicheck-preselected",
    label: "Frameworks",
    options: frameworkOptions,
    selectedValues: ["react", "vue", "svelte"],
  },
};

export const WithMaxSelectedItems: Story = {
  args: {
    id: "multicheck-max-selected",
    label: "Selecione até 3 frameworks",
    options: frameworkOptions,
    selectedValues: [],
    maxSelectedItems: 3,
  },
};

export const WithError: Story = {
  args: {
    id: "multicheck-error",
    label: "Frameworks",
    options: frameworkOptions,
    selectedValues: [],
    required: true,
    error: "Escolha pelo menos um",
  },
};

export const WithMaxShownItems: Story = {
  args: {
    id: "multicheck-max-shown",
    label: "Frameworks",
    options: frameworkOptions,
    selectedValues: ["react", "vue", "angular", "svelte", "nextjs"],
    maxShownItems: 2,
  },
};

export const CustomPlaceholders: Story = {
  args: {
    id: "multicheck-custom",
    label: "Tags",
    options: frameworkOptions,
    selectedValues: [],
    selectPlaceholder: "Selecione as tags",
    searchPlaceholder: "Digite para buscar...",
    moreText: "selecionados",
    showLessText: "Mostrar menos",
    noOptionFoundText: "Nenhuma opção encontrada",
  },
};
`,On=`import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof NativeSelect> = {
  title: "Components/inputs/NativeSelect",
  component: NativeSelect,
  tags: ["autodocs"],
  argTypes: {
    size: {
      options: ["default", "sm"],
      control: { type: "radio" },
      description: "Altura do campo: \`default\` (36px) ou \`sm\` (32px)",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Desabilita o select",
    },
    "aria-invalid": {
      control: { type: "boolean" },
      description: "Marca o campo como inválido (borda vermelha)",
    },
    onChange: {
      action: "change",
      description: "Chamado quando a opção muda",
    },
  },
  args: {
    "aria-label": "Status",
    defaultValue: "",
  },
  render: (args) => (
    <NativeSelect {...args}>
      <NativeSelectOption value="" disabled>
        Selecione o status
      </NativeSelectOption>
      <NativeSelectOption value="rascunho">Rascunho</NativeSelectOption>
      <NativeSelectOption value="revisao">Em revisão</NativeSelectOption>
      <NativeSelectOption value="publicado">Publicado</NativeSelectOption>
    </NativeSelect>
  ),
};

export default meta;
type Story = StoryObj<typeof NativeSelect>;

export const Default: Story = {};

export const Small: Story = {
  args: {
    size: "sm",
  },
};

export const WithGroups: Story = {
  args: {
    "aria-label": "Estado",
    defaultValue: "SP",
  },
  render: (args) => (
    <NativeSelect {...args}>
      <NativeSelectOptGroup label="Sudeste">
        <NativeSelectOption value="SP">São Paulo</NativeSelectOption>
        <NativeSelectOption value="RJ">Rio de Janeiro</NativeSelectOption>
        <NativeSelectOption value="MG">Minas Gerais</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Sul">
        <NativeSelectOption value="PR">Paraná</NativeSelectOption>
        <NativeSelectOption value="SC">Santa Catarina</NativeSelectOption>
        <NativeSelectOption value="RS">Rio Grande do Sul</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  ),
};

export const Invalid: Story = {
  args: {
    "aria-invalid": true,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};
`,_n=`import { RadioInput } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { StoryContext, StoryFn } from "@storybook/react";
import { useState } from "react";

// Definição da interface Option para uso interno

// Decorator para tornar o RadioInput interativo
const RadioInputDecorator = (Story: StoryFn, context: StoryContext) => {
  const [selectedValue, setSelectedValue] = useState("");

  // Garantir que options é um array antes de mapear
  const options = Array.isArray(context.args.options)
    ? context.args.options
    : [];

  // Mapear as opções com tipagem mais segura
  const optionsWithHandler = options.map((option: { value: string }) => ({
    ...option,
    checked: option.value === selectedValue,
    onChange: () => setSelectedValue(option.value),
  }));

  return (
    <Story
      args={{
        ...context.args,
        options: optionsWithHandler,
      }}
    />
  );
};

const meta: Meta<typeof RadioInput> = {
  title: "Components/inputs/RadioInput",
  component: RadioInput,
  tags: ["autodocs"],
  decorators: [RadioInputDecorator],
  argTypes: {
    label: {
      control: { type: "text" },
      description: "Rótulo principal do grupo de opções",
      defaultValue: "Selecione uma opção",
    },
    name: {
      control: { type: "text" },
      description:
        "Nome do grupo de botões radio (importante para agrupamento)",
      defaultValue: "radio-group",
    },
    required: {
      control: { type: "boolean" },
      description: "Indica se o campo é obrigatório",
      defaultValue: false,
    },
    error: {
      control: { type: "text" },
      description: "Mensagem de erro a ser exibida abaixo do label",
    },
    hint: {
      control: { type: "text" },
      description: "Texto de dica/ajuda exibido abaixo das opções",
    },
    options: {
      control: "object",
      description: "Array de opções com propriedades label e value",
    },
  },
};

export default meta;
type Story = StoryObj<typeof RadioInput>;

export const Default: Story = {
  args: {
    label: "Selecione uma opção",
    name: "radio-group",
    required: true,
    options: [
      { label: "Opção 1", value: "option1" },
      { label: "Opção 2", value: "option2" },
      { label: "Opção 3", value: "option3" },
    ],
  },
};

export const WithHint: Story = {
  args: {
    label: "Método de pagamento",
    name: "payment-method",
    hint: "Você poderá alterar essa opção mais tarde",
    options: [
      { label: "Cartão de crédito", value: "credit-card" },
      { label: "Boleto bancário", value: "bank-slip" },
      { label: "Pix", value: "pix" },
    ],
  },
};

export const WithError: Story = {
  args: {
    label: "Período de entrega",
    name: "delivery-time",
    error: "Selecione pelo menos uma opção",
    required: true,
    options: [
      { label: "Manhã", value: "morning" },
      { label: "Tarde", value: "afternoon" },
      { label: "Noite", value: "night" },
    ],
  },
};
`,Gn=`import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Select> = {
  title: "Components/inputs/Select",
  component: Select,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Duas APIs: a composta do shadcn (\`Select\` + \`SelectTrigger\`, \`SelectValue\`, \`SelectContent\`, \`SelectItem\`…) e a de campo (legado), com \`options\`, \`label\`, \`hint\` e \`error\`.",
      },
    },
  },
  argTypes: {
    label: {
      control: { type: "text" },
      description: "Rótulo do campo (API de campo)",
    },
    id: {
      control: { type: "text" },
      description: "ID do gatilho (API de campo)",
    },
    error: {
      control: { type: "text" },
      description: "Mensagem de erro (API de campo)",
    },
    hint: {
      control: { type: "text" },
      description: "Texto de ajuda (API de campo)",
    },
    placeholder: {
      control: { type: "text" },
      description: "Texto quando nada está escolhido",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Desabilita o select",
    },
    required: {
      control: { type: "boolean" },
      description: "Marca o campo como obrigatório",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Select>;

const mockOptions = [
  { value: "option1", label: "Primeira opção" },
  { value: "option2", label: "Segunda opção" },
  { value: "option3", label: "Terceira opção" },
  { value: "option4", label: "Quarta opção", disabled: true },
];

export const Composed: Story = {
  name: "Composto (shadcn)",
  render: () => (
    <Select defaultValue="banana">
      <SelectTrigger aria-label="Fruta" style={{ width: 200 }}>
        <SelectValue placeholder="Escolha uma fruta" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Frutas</SelectLabel>
          <SelectItem value="maca">Maçã</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="uva">Uva</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Legumes</SelectLabel>
          <SelectItem value="cenoura">Cenoura</SelectItem>
          <SelectItem value="abobora" disabled>
            Abóbora
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
};

export const ComposedSmallInvalid: Story = {
  name: "Composto: pequeno e inválido",
  render: () => (
    <Select>
      <SelectTrigger size="sm" aria-label="Ordenar" aria-invalid="true">
        <SelectValue placeholder="Ordenar por" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="recentes">Mais recentes</SelectItem>
        <SelectItem value="antigos">Mais antigos</SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const Default: Story = {
  name: "Campo (legado)",
  args: {
    label: "Selecione uma opção",
    id: "select-default",
    options: mockOptions,
    placeholder: "Escolha uma opção...",
  },
};

export const WithError: Story = {
  name: "Campo com erro",
  args: {
    label: "Status",
    id: "select-error",
    options: mockOptions,
    required: true,
    error: "Escolha um status.",
  },
};
`,En=`import { Slider } from "@gaia-dev/ui";
import type { Meta, StoryFn, StoryObj } from "@storybook/react";
import { StoryContext } from "@storybook/react";
import { useState } from "react";

import styles from "./styles.module.css";

const ThemeDecorator = (Story: StoryFn, context: StoryContext) => {
  const [value, setValue] = useState<number[]>(
    (context.args.value as number[]) ?? [50],
  );
  const sharedArgs = { ...context.args, value, onValueChange: setValue };

  return (
    <div className={styles.panel}>
      <Story args={sharedArgs} />
    </div>
  );
};

const meta: Meta<typeof Slider> = {
  title: "Components/inputs/Slider",
  component: Slider,
  tags: ["autodocs"],
  decorators: [ThemeDecorator],
  argTypes: {
    value: {
      control: false,
      description: "Valor(es) controlado(s) do slider",
    },
    defaultValue: {
      control: false,
      description: "Valor(es) inicial(is) não controlado(s)",
    },
    min: {
      control: { type: "number" },
      description: "Valor mínimo do slider",
    },
    max: {
      control: { type: "number" },
      description: "Valor máximo do slider",
    },
    step: {
      control: { type: "number" },
      description: "Incremento entre valores",
    },
    orientation: {
      options: ["horizontal", "vertical"],
      control: { type: "select" },
      description: "Orientação do slider",
    },
    disabled: {
      control: "boolean",
      description: "Se o slider está desabilitado",
    },
    "aria-label": {
      control: "text",
      description:
        "Nome acessível. Um thumb: vai no thumb. Range: nomeia o grupo; cada thumb usa thumbLabels ou o padrão do Radix.",
    },
    thumbLabels: {
      control: "object",
      description: "Nome acessível de cada thumb, por índice",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Slider>;

export const Default: Story = {
  args: {
    "aria-label": "Volume",
    value: [50],
    min: 0,
    max: 100,
  },
};

export const Range: Story = {
  decorators: [
    (Story: StoryFn, context: StoryContext) => {
      const [value, setValue] = useState<number[]>([25, 75]);
      const sharedArgs = { ...context.args, value, onValueChange: setValue };
      return <Story args={sharedArgs} />;
    },
  ],
  args: {
    "aria-label": "Faixa de preço",
    thumbLabels: ["Preço mínimo", "Preço máximo"],
    value: [25, 75],
    min: 0,
    max: 100,
  },
};

export const Vertical: Story = {
  decorators: [
    (Story: StoryFn, context: StoryContext) => {
      const [value, setValue] = useState<number[]>([40]);
      const sharedArgs = {
        ...context.args,
        value,
        onValueChange: setValue,
        orientation: "vertical" as const,
      };
      return <Story args={sharedArgs} />;
    },
  ],
  args: {
    "aria-label": "Volume",
    value: [40],
    orientation: "vertical",
    min: 0,
    max: 100,
  },
};

export const WithStep: Story = {
  args: {
    "aria-label": "Volume",
    value: [50],
    min: 0,
    max: 100,
    step: 10,
  },
};

export const Disabled: Story = {
  args: {
    "aria-label": "Volume",
    value: [60],
    disabled: true,
  },
};
`,Rn=`import { Switch } from "@gaia-dev/ui";
import type { Meta, StoryFn, StoryObj } from "@storybook/react";
import { StoryContext } from "@storybook/react";
import { useState } from "react";

const SwitchDecorator = (Story: StoryFn, context: StoryContext) => {
  const [checked, setChecked] = useState(context.args.checked ?? false);
  return (
    <Story args={{ ...context.args, checked, onCheckedChange: setChecked }} />
  );
};

const meta: Meta<typeof Switch> = {
  title: "Components/inputs/Switch",
  component: Switch,
  tags: ["autodocs"],
  decorators: [SwitchDecorator],
  argTypes: {
    size: {
      options: ["default", "sm"],
      control: { type: "select" },
      description: "Tamanho visual do switch",
    },
    checked: {
      control: "boolean",
      description: "Estado controlado do switch",
    },
    disabled: {
      control: "boolean",
      description: "Se o switch está desabilitado",
    },
    label: {
      control: "text",
      description:
        "Texto visível associado ao switch via <label> (nome acessível). Sem ele, use aria-label ou aria-labelledby.",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Switch>;

export const Default: Story = {
  args: {
    label: "Ativar notificações",
    size: "default",
    checked: false,
    disabled: false,
  },
};

export const Checked: Story = {
  args: {
    label: "Ativar notificações",
    size: "default",
    checked: true,
  },
};

export const Small: Story = {
  args: {
    label: "Ativar notificações",
    size: "sm",
    checked: false,
  },
};

export const SmallChecked: Story = {
  args: {
    label: "Ativar notificações",
    size: "sm",
    checked: true,
  },
};

export const Disabled: Story = {
  args: {
    label: "Ativar notificações",
    size: "default",
    checked: false,
    disabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    label: "Ativar notificações",
    size: "default",
    checked: true,
    disabled: true,
  },
};

export const WithLabel: Story = {
  args: {
    size: "default",
    label: "Ativar notificações",
  },
};

export const WithAriaLabel: Story = {
  args: {
    size: "default",
    "aria-label": "Ativar notificações",
  },
};
`,zn=`import { Textarea } from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Textarea> = {
  title: "Components/inputs/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: { type: "text" },
    },
    id: {
      control: { type: "text" },
    },
    error: {
      control: { type: "text" },
    },
    hint: {
      control: { type: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  args: {
    label: "Label",
    id: "input-id",
    required: true,
  },
};

export const WithHint: Story = {
  args: {
    label: "Label",
    id: "input-id",
    required: true,
    hint: "Hint message",
  },
};

export const WithError: Story = {
  args: {
    label: "Label",
    id: "input-id",
    required: true,
    error: "Error message",
  },
};
`,Nn=`import { Meta } from "@storybook/react";
import React from "react";

type SemanticToken = { name: string; use: string };
type SemanticGroup = {
  title: string;
  description: string;
  tokens: SemanticToken[];
};

// Tokens por papel, no padrão do shadcn/ui. Todo fundo tem um \`-foreground\`.
const semanticGroups: SemanticGroup[] = [
  {
    title: "Base",
    description: "Fundo da página e superfícies.",
    tokens: [
      { name: "--background", use: "Fundo da página" },
      { name: "--card", use: "Cards e painéis" },
      { name: "--popover", use: "Menus, popovers, selects e diálogos" },
      { name: "--muted", use: "Fundos discretos" },
    ],
  },
  {
    title: "Primária",
    description: "Ação principal (bronze): botão, item ativo, marcado.",
    tokens: [
      { name: "--primary", use: "Botão principal, marcado, ligado" },
      { name: "--primary-hover", use: "Hover do botão principal" },
      { name: "--primary-foreground", use: "Texto sobre a primária" },
      { name: "--primary-soft", use: "Seleção e destaque leve" },
      { name: "--primary-soft-foreground", use: "Texto sobre o suave" },
    ],
  },
  {
    title: "Neutros de ação",
    description: "Botão secundário, controles e hover de listas.",
    tokens: [
      { name: "--secondary", use: "Botão secundário, trilhos, chips" },
      { name: "--secondary-hover", use: "Hover do secundário" },
      { name: "--secondary-foreground", use: "Texto sobre o secundário" },
      { name: "--accent", use: "Hover de item de menu e de linha" },
      { name: "--accent-foreground", use: "Texto sobre o accent" },
    ],
  },
  {
    title: "Bordas e foco",
    description: "Divisórias, contorno dos campos (3:1) e anel de foco.",
    tokens: [
      { name: "--border", use: "Divisórias, cards, tabelas" },
      { name: "--input", use: "Borda dos campos" },
      { name: "--input-hover", use: "Borda dos campos no hover" },
      { name: "--ring", use: "Anel de foco" },
    ],
  },
  {
    title: "Destrutivo",
    description: "Ações que apagam ou desfazem, e erros.",
    tokens: [
      { name: "--destructive", use: "Botão destrutivo, erro em campo" },
      { name: "--destructive-foreground", use: "Texto sobre o destrutivo" },
      { name: "--destructive-soft", use: "Fundo de alerta de erro" },
      { name: "--destructive-soft-foreground", use: "Texto do alerta" },
    ],
  },
  {
    title: "Sidebar",
    description: "A navegação lateral tem tokens próprios.",
    tokens: [
      { name: "--sidebar", use: "Fundo" },
      { name: "--sidebar-foreground", use: "Texto" },
      { name: "--sidebar-primary", use: "Item ativo" },
      { name: "--sidebar-accent", use: "Hover de item" },
      { name: "--sidebar-border", use: "Borda" },
    ],
  },
];

// Hierarquia de texto, do mais forte ao mais fraco.
const textScale: (SemanticToken & { style: React.CSSProperties })[] = [
  {
    name: "--foreground-strong",
    use: "Títulos, item ativo, número em destaque",
    style: { fontSize: "var(--text-xl)", fontWeight: 600 },
  },
  {
    name: "--foreground",
    use: "Texto corrido, valor de campo, botão",
    style: { fontSize: "var(--text-base)" },
  },
  {
    name: "--foreground-soft",
    use: "Descrição e subtítulo, abaixo de um título",
    style: { fontSize: "var(--text-sm)" },
  },
  {
    name: "--muted-foreground",
    use: "Legenda, dica, placeholder, cabeçalho de tabela",
    style: { fontSize: "var(--text-xs)" },
  },
  {
    name: "--foreground-subtle",
    use: "Só ícone decorativo e separador, não texto",
    style: { fontSize: "var(--text-xs)" },
  },
];

const statuses = ["success", "warning", "info", "destructive"];
const charts = [1, 2, 3, 4, 5];
const radii = ["xs", "sm", "md", "lg", "xl", "2xl", "full"];
const shadows = ["xs", "sm", "md", "lg", "xl"];
const sizes = ["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl"];

// ---------- utilidades ----------

const toHex = (rgb: string) => {
  const parts = rgb.match(/\\d+(\\.\\d+)?/g)?.map(Number) ?? [];
  if (parts.length < 3) return "";
  return \`#\${parts
    .slice(0, 3)
    .map((v) => Math.round(v).toString(16).padStart(2, "0"))
    .join("")}\`;
};

/** Contraste WCAG entre duas cores \`rgb()\`. */
const contrast = (a: string, b: string) => {
  const luminance = (rgb: string) => {
    const [r, g, b] = (rgb.match(/\\d+(\\.\\d+)?/g) ?? []).map((part) => {
      const v = Number(part) / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
};

/**
 * Hex da cor como ela aparece agora: segue o tema da barra (ou o painel, no
 * "Lado a lado"). Relê a cada render, depois que o tema novo foi aplicado.
 */
const useResolvedHex = () => {
  const ref = React.useRef<HTMLDivElement>(null);
  const [hex, setHex] = React.useState("");

  React.useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (ref.current) {
        setHex(toHex(getComputedStyle(ref.current).backgroundColor));
      }
    });
    return () => cancelAnimationFrame(id);
  });

  return { ref, hex };
};

const copy = (text: string) => {
  navigator.clipboard?.writeText(text).catch(() => {});
};

// ---------- estilos ----------

const s = {
  page: {
    // \`width: 100%\` porque, no "Lado a lado", a página fica numa coluna flex:
    // só com \`margin: auto\` ela tomaria a largura do conteúdo e vazaria.
    width: "100%",
    maxWidth: 1080,
    margin: "0 auto",
    padding: "40px 32px 64px",
    color: "var(--foreground)",
    fontFamily: "var(--font-sans)",
  } as React.CSSProperties,
  h1: {
    color: "var(--foreground-strong)",
    fontFamily: "var(--font-heading)",
    fontSize: 32,
    fontWeight: 600,
    letterSpacing: -0.6,
    margin: 0,
  } as React.CSSProperties,
  lead: {
    margin: "8px 0 0",
    fontSize: 15,
    lineHeight: 1.6,
    color: "var(--foreground-soft)",
    maxWidth: 680,
  },
  h2: {
    color: "var(--foreground-strong)",
    fontFamily: "var(--font-heading)",
    fontSize: 20,
    fontWeight: 600,
    letterSpacing: -0.3,
    margin: "48px 0 4px",
  } as React.CSSProperties,
  h3: {
    color: "var(--foreground-strong)",
    fontFamily: "var(--font-heading)",
    fontSize: 15,
    fontWeight: 600,
    margin: 0,
  } as React.CSSProperties,
  muted: {
    fontSize: 13,
    lineHeight: 1.5,
    color: "var(--muted-foreground)",
    margin: "2px 0 0",
  },
  card: {
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-xl)",
    background: "var(--card)",
    overflow: "hidden",
  } as React.CSSProperties,
  mono: { fontFamily: "var(--font-mono)", fontSize: 12 },
  label: {
    fontFamily: "var(--font-mono)",
    fontSize: 11,
    color: "var(--muted-foreground)",
  },
};

const grid = (min: number): React.CSSProperties => ({
  display: "grid",
  gridTemplateColumns: \`repeat(auto-fill, minmax(min(100%, \${min}px), 1fr))\`,
  gap: 16,
  marginTop: 16,
});

// ---------- peças ----------

const Swatch = ({ cssVar, size = 40 }: { cssVar: string; size?: number }) => {
  const { ref, hex } = useResolvedHex();
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
      }}
    >
      <div
        ref={ref}
        title={hex}
        style={{
          width: size,
          height: size,
          borderRadius: "var(--radius-lg)",
          background: \`var(\${cssVar})\`,
          boxShadow: "inset 0 0 0 1px var(--border)",
        }}
      />
      <span style={s.label}>{hex}</span>
    </div>
  );
};

const SemanticRow = ({
  token,
  last,
}: {
  token: SemanticToken;
  last: boolean;
}) => {
  const [copied, setCopied] = React.useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "64px minmax(0, 1fr)",
        alignItems: "center",
        gap: 16,
        padding: "12px 20px",
        borderBottom: last ? "none" : "1px solid var(--border)",
      }}
    >
      <Swatch cssVar={token.name} />
      <div style={{ minWidth: 0 }}>
        <button
          type="button"
          onClick={() => {
            copy(\`var(\${token.name})\`);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1200);
          }}
          title="Copiar var()"
          style={{
            ...s.mono,
            padding: "2px 6px",
            margin: "0 0 4px -6px",
            border: "none",
            borderRadius: "var(--radius-sm)",
            background: "transparent",
            color: "var(--foreground)",
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          {copied ? "copiado ✓" : token.name}
        </button>
        <div style={{ fontSize: 13, color: "var(--muted-foreground)" }}>
          {token.use}
        </div>
      </div>
    </div>
  );
};

const SemanticCard = ({ group }: { group: SemanticGroup }) => (
  <section style={s.card}>
    <header
      style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}
    >
      <h3 style={s.h3}>{group.title}</h3>
      <p style={s.muted}>{group.description}</p>
    </header>
    {group.tokens.map((token, i) => (
      <SemanticRow
        key={token.name}
        token={token}
        last={i === group.tokens.length - 1}
      />
    ))}
  </section>
);

/** Um degrau da hierarquia de texto, com o contraste medido sobre o card. */
const TextRow = ({
  token,
  last,
}: {
  token: (typeof textScale)[number];
  last: boolean;
}) => {
  const ref = React.useRef<HTMLParagraphElement>(null);
  const [ratio, setRatio] = React.useState("");

  // Relê a cada render, depois que o tema novo foi aplicado.
  React.useEffect(() => {
    const id = requestAnimationFrame(() => {
      const card = ref.current?.closest("section");
      if (ref.current && card) {
        const value = contrast(
          getComputedStyle(ref.current).color,
          getComputedStyle(card).backgroundColor,
        );
        setRatio(\`\${value.toFixed(1).replace(".", ",")}:1\`);
      }
    });
    return () => cancelAnimationFrame(id);
  });

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "4px 24px",
        padding: "14px 20px",
        borderBottom: last ? "none" : "1px solid var(--border)",
      }}
    >
      <p ref={ref} style={{ ...token.style, color: \`var(\${token.name})\` }}>
        {token.use}
      </p>
      <span style={s.label}>
        {token.name} · {ratio}
      </span>
    </div>
  );
};

/** Par fundo + texto: mostra como o texto fica sobre a cor. */
const Pair = ({ bg, fg, label }: { bg: string; fg: string; label: string }) => (
  <div
    style={{
      padding: "14px 16px",
      borderRadius: "var(--radius-lg)",
      background: \`var(\${bg})\`,
      color: \`var(\${fg})\`,
      boxShadow: "inset 0 0 0 1px var(--border)",
    }}
  >
    <div style={{ fontSize: 14, fontWeight: 600 }}>{label}</div>
    <div style={{ ...s.mono, fontSize: 11, marginTop: 4 }}>
      {bg}
      <br />
      {fg}
    </div>
  </div>
);

// ---------- páginas ----------

const meta: Meta = {
  title: "Tokens",
  parameters: {
    layout: "fullscreen",
    // Página de referência: sem painel de Controls/Actions.
    options: { showPanel: false },
    controls: { disable: true },
    actions: { disable: true },
  },
};

export default meta;

export const Cores = () => (
  <div style={s.page}>
    <h1 style={s.h1}>Cores</h1>
    <p style={s.lead}>
      Tokens no padrão do <strong>shadcn/ui</strong>: cada cor tem um papel e
      todo fundo tem um <code style={s.mono}>-foreground</code> para o texto. Os
      valores ficam em <code style={s.mono}>@gaia-dev/theme/index.css</code>; os
      componentes só leem os tokens, então mudar o visual é mudar esse arquivo.
      As cores seguem o tema da barra (use <strong>Lado a lado</strong> para
      comparar). Clique num nome para copiar o <code style={s.mono}>var()</code>
      .
    </p>

    <h2 style={s.h2}>Texto</h2>
    <p style={s.muted}>
      Do mais forte ao mais fraco. O número é o contraste sobre o card: texto
      para ler precisa de 4,5:1.
    </p>
    <section style={{ ...s.card, marginTop: 16 }}>
      {textScale.map((token, i) => (
        <TextRow
          key={token.name}
          token={token}
          last={i === textScale.length - 1}
        />
      ))}
    </section>

    <h2 style={s.h2}>Tokens por papel</h2>
    <div style={grid(320)}>
      {semanticGroups.map((group) => (
        <SemanticCard key={group.title} group={group} />
      ))}
    </div>

    <h2 style={s.h2}>Status</h2>
    <p style={s.muted}>
      Forte (texto, ícone, preenchimento) e suave (fundo de alerta e badge).
    </p>
    <div style={grid(220)}>
      {statuses.map((name) => (
        <div
          key={name}
          style={{ display: "flex", flexDirection: "column", gap: 8 }}
        >
          <Pair bg={\`--\${name}\`} fg={\`--\${name}-foreground\`} label={name} />
          <Pair
            bg={\`--\${name}-soft\`}
            fg={\`--\${name}-soft-foreground\`}
            label={\`\${name} soft\`}
          />
        </div>
      ))}
    </div>

    <h2 style={s.h2}>Gráficos</h2>
    <p style={s.muted}>Ordem padrão das séries nos gráficos.</p>
    <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
      {charts.map((n) => (
        <div key={n} style={{ textAlign: "center" }}>
          <Swatch cssVar={\`--chart-\${n}\`} size={48} />
          <span style={s.label}>--chart-{n}</span>
        </div>
      ))}
    </div>
  </div>
);

export const Fundamentos = () => (
  <div style={s.page}>
    <h1 style={s.h1}>Fundamentos</h1>
    <p style={s.lead}>
      Raio, sombra e tipografia. Os raios derivam de{" "}
      <code style={s.mono}>--radius</code>: mude só ele para deixar tudo mais
      reto ou mais arredondado.
    </p>

    <h2 style={s.h2}>Raio</h2>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 20, marginTop: 16 }}>
      {radii.map((r) => (
        <div key={r} style={{ textAlign: "center" }}>
          <div
            style={{
              width: 72,
              height: 72,
              background: "var(--primary-soft)",
              border: "1px solid var(--primary)",
              borderRadius: \`var(--radius-\${r})\`,
            }}
          />
          <span style={s.label}>--radius-{r}</span>
        </div>
      ))}
    </div>

    <h2 style={s.h2}>Sombra</h2>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 16 }}>
      {shadows.map((sh) => (
        <div key={sh} style={{ textAlign: "center" }}>
          <div
            style={{
              width: 120,
              height: 72,
              background: "var(--card)",
              borderRadius: "var(--radius-lg)",
              boxShadow: \`var(--shadow-\${sh})\`,
            }}
          />
          <span style={s.label}>--shadow-{sh}</span>
        </div>
      ))}
    </div>

    <h2 style={s.h2}>Tipografia</h2>
    <p style={s.muted}>
      <code style={s.mono}>--font-sans</code> no corpo,{" "}
      <code style={s.mono}>--font-heading</code> nos títulos e{" "}
      <code style={s.mono}>--font-mono</code> em código.
    </p>
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 8,
        marginTop: 16,
      }}
    >
      {sizes.map((size) => (
        <div
          key={size}
          style={{ display: "flex", alignItems: "baseline", gap: 16 }}
        >
          <span style={{ ...s.label, width: 96, flexShrink: 0 }}>
            --text-{size}
          </span>
          <span
            style={{
              fontSize: \`var(--text-\${size})\`,
              fontFamily: "var(--font-heading)",
              lineHeight: "var(--leading-tight)",
            }}
          >
            Exemplo de título
          </span>
        </div>
      ))}
    </div>
  </div>
);
`,jn=`import { Body } from "@gaia-dev/ui";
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
        "Tom do texto, do mais forte ao mais fraco. Sem ele, vale a cor da variante. \`subtle\` é só para detalhe decorativo.",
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
`,Vn=`import { Body, Title } from "@gaia-dev/ui";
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
        "Tom do texto, do mais forte ao mais fraco. O padrão é \`strong\`. \`subtle\` é só para detalhe decorativo.",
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
`,qn=Object.assign({"../stories/buttons/button/button.stories.tsx":_,"../stories/buttons/buttonGroup/buttonGroup.stories.tsx":G,"../stories/buttons/buttonLink/buttonLink.stories.tsx":E,"../stories/buttons/toggle-group/toggle-group.stories.tsx":R,"../stories/buttons/toggle/toggle.stories.tsx":z,"../stories/general/accordion/accordion.stories.tsx":N,"../stories/general/alert-dialog/alert-dialog.stories.tsx":j,"../stories/general/alert/alert.stories.tsx":V,"../stories/general/aspect-ratio/aspect-ratio.stories.tsx":q,"../stories/general/avatar/avatar.stories.tsx":H,"../stories/general/badge/badge.stories.tsx":U,"../stories/general/breadcrumb/breadcrumb.stories.tsx":W,"../stories/general/card/card.stories.tsx":K,"../stories/general/carousel/carousel.stories.tsx":$,"../stories/general/charts/charts.stories.tsx":J,"../stories/general/collapsible/collapsible.stories.tsx":Y,"../stories/general/command/command.stories.tsx":X,"../stories/general/context-menu/context-menu.stories.tsx":Q,"../stories/general/dialog/dialog.stories.tsx":Z,"../stories/general/drawer/drawer.stories.tsx":nn,"../stories/general/dropdown-menu/dropdown-menu.stories.tsx":en,"../stories/general/empty/empty.stories.tsx":tn,"../stories/general/hover-card/hover-card.stories.tsx":on,"../stories/general/kbd/kbd.stories.tsx":an,"../stories/general/menubar/menubar.stories.tsx":rn,"../stories/general/modal/modal.stories.tsx":sn,"../stories/general/navigation-menu/navigation-menu.stories.tsx":ln,"../stories/general/pagination/pagination.stories.tsx":dn,"../stories/general/popover/popover.stories.tsx":pn,"../stories/general/progressBar/progressBar.stories.tsx":cn,"../stories/general/resizable/resizable.stories.tsx":un,"../stories/general/scroll-area/scroll-area.stories.tsx":mn,"../stories/general/separator/separator.stories.tsx":gn,"../stories/general/sheet/sheet.stories.tsx":bn,"../stories/general/sidebar/sidebar.stories.tsx":yn,"../stories/general/skeleton/skeleton.stories.tsx":hn,"../stories/general/spinner/spinner.stories.tsx":vn,"../stories/general/table/table.stories.tsx":Sn,"../stories/general/tabs/tabs.stories.tsx":fn,"../stories/general/toaster/toaster.stories.tsx":xn,"../stories/general/tooltip/tooltip.stories.tsx":Cn,"../stories/inputs/checkbox/checkbox.stories.tsx":Mn,"../stories/inputs/colorPicker/colorPicker.stories.tsx":In,"../stories/inputs/combobox/combobox.stories.tsx":Tn,"../stories/inputs/datePicker/datePicker.stories.tsx":Dn,"../stories/inputs/field/field.stories.tsx":wn,"../stories/inputs/fileUpload/fileUpload.stories.tsx":kn,"../stories/inputs/input-group/input-group.stories.tsx":An,"../stories/inputs/input-otp/input-otp.stories.tsx":Bn,"../stories/inputs/input/input.stories.tsx":Pn,"../stories/inputs/label/label.stories.tsx":Fn,"../stories/inputs/multicheck/multicheck.stories.tsx":Ln,"../stories/inputs/native-select/native-select.stories.tsx":On,"../stories/inputs/radioInput/radioInput.stories.tsx":_n,"../stories/inputs/select/select.stories.tsx":Gn,"../stories/inputs/slider/slider.stories.tsx":En,"../stories/inputs/switch/switch.stories.tsx":Rn,"../stories/inputs/textarea/textarea.stories.tsx":zn,"../stories/tokens/colors/colors.stories.tsx":Nn,"../stories/typography/body/body.stories.tsx":jn,"../stories/typography/title/title.stories.tsx":Vn}),Hn=/^(?=(?:import|export|const|let|function|type|interface)\b|\/[*/])/m,Un=/^(?:const|let|function|type|interface) (\w+)/,k=/^import (type )?([\s\S]+?) from ("[^"]+");/,Wn=/^\{[\s\S]*?^\s*render: \(\) => (<[A-Z]\w* \/>),?$/m,Kn=["meta","Story"],v=l((n,e)=>new RegExp(`(?<![\\w$.])${e}(?![\\w$])`).test(n),"uses"),$n=l((n,e)=>{var b;const[,i="",o,r]=n.match(k)??[];if(!o)return"";const a=l(u=>v(e,u.split(" ").at(-1)),"isUsed"),s=(((b=o.match(/\{([\s\S]*)\}/))==null?void 0:b[1])??"").split(",").map(u=>u.trim()).filter(u=>u&&a(u)),d=o.replace(/,?\s*\{[\s\S]*\}/,"").trim(),m=d&&a(d)?[d]:[];if(!m.length&&!s.length)return"";const g=l(u=>`import ${i}${[...m,...u].join(", ")} from ${r};`,"build"),p=g(s.length?[`{ ${s.join(", ")} }`]:[]);return p.length<=80?p:g([`{
  ${s.join(`,
  `)},
}`])},"trimImport"),Jn=l((n,e)=>n.replace(/<([A-Z]\w*)(?=[\s/>])/g,(i,o)=>!v(e,o)&&v(e,`${o}Icon`)?`${i}Icon`:i),"fixIconNames"),Yn=l((n,{args:e,parameters:i})=>{var f,x;const o=qn[(f=i.fileName)==null?void 0:f.replace(/^\.\//,"../")];if(!o)return n;const r=i.showCode??(t=>t),a=r(n,e),d=r(o,e).split(Hn).map(t=>t.trim()),m=d.map(t=>{var y;return{chunk:t,name:(y=t.match(Un))==null?void 0:y[1]}}).filter(({name:t})=>t&&!Kn.includes(t)),g=Jn(((x=a.match(Wn))==null?void 0:x[1])??a,d.filter(t=>k.test(t)).join(`
`));let p=m.filter(({name:t})=>new RegExp(`<${t}\\b`).test(g));if(!p.length)return a;for(let t=0;t!==p.length;){t=p.length;const y=p.map(({chunk:h})=>h).join(`
`);p=m.filter(h=>p.includes(h)||v(y,h.name))}const b=[...p.map(({chunk:t})=>t),g].join(`

`);return`${d.map(t=>$n(t,b)).filter(Boolean).join(`
`)}

${b}`},"showCode"),{addons:Xn}=__STORYBOOK_MODULE_PREVIEW_API__,{GLOBALS_UPDATED:C,SET_GLOBALS:M}=__STORYBOOK_MODULE_CORE_EVENTS__,I={flex:1,minWidth:0,display:"flex",flexDirection:"column",gap:12,padding:24,borderRadius:8,border:"1px solid var(--border)",background:"var(--background)",color:"var(--foreground)"},T={fontSize:12,color:"var(--muted-foreground)"},Qn=l(({mode:n,children:e})=>(S.useEffect(()=>{const i=document.documentElement;i.style.colorScheme=n==="side"?"light":n,document.body.style.background="var(--background)",document.body.style.color="var(--foreground)"},[n]),n!=="side"?e:c.jsxs("div",{style:{display:"flex",gap:16,width:"100%"},children:[c.jsxs("div",{className:"light",style:I,children:[c.jsx("span",{style:T,children:"Claro"}),e]}),c.jsxs("div",{className:"dark",style:I,children:[c.jsx("span",{style:T,children:"Escuro"}),e]})]})),"ThemeFrame"),Zn=l(({children:n,context:e})=>{const[i,o]=S.useState(()=>{var r,a,s,d;return((d=(s=(a=(r=e==null?void 0:e.store)==null?void 0:r.userGlobals)==null?void 0:a.get)==null?void 0:s.call(a))==null?void 0:d.theme)??"light"});return S.useEffect(()=>{const r=Xn.getChannel(),a=l(({globals:s})=>o((s==null?void 0:s.theme)??"light"),"apply");return r.on(M,a),r.on(C,a),()=>{r.off(M,a),r.off(C,a)}},[]),c.jsx(B,{context:e,theme:O(i),children:n})},"ThemedDocsContainer"),ne=l(n=>{var e;return(((e=n==null?void 0:n.__docgenInfo)==null?void 0:e.description)??"").split(/^\s*@\w/m)[0].replace(/\{@link (\S+?)(?:\s*\|\s*([^}]+?))?\s*\}/g,(i,o,r)=>o.startsWith("http")?`[${r??o}](${o})`:`\`${r??o}\``).trim()},"describeComponent"),ce={globalTypes:{theme:{description:"Tema das histórias",toolbar:{title:"Tema",icon:"mirror",items:[{value:"light",title:"Claro",icon:"sun"},{value:"dark",title:"Escuro",icon:"moon"},{value:"side",title:"Lado a lado",icon:"sidebyside"}],dynamicTitle:!0}}},initialGlobals:{theme:"light"},parameters:{controls:{matchers:{color:/(background|color)$/i,date:/Date$/i}},backgrounds:{disable:!0},options:{storySort:{order:["Introdução","Components","Tokens"]}},actions:{argTypesRegex:"^on[A-Z].*"},docs:{container:Zn,extractComponentDescription:ne,source:{language:"tsx",transform:Yn}}},decorators:[(n,e)=>c.jsx(Qn,{mode:e.globals.theme??"light",children:c.jsx(n,{})}),n=>c.jsx(P,{children:c.jsx(n,{})})]};export{ce as default};
