import {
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
 * Ajusta o código do "Show code" (ver `.storybook/showCode.js`) aos controles:
 * troca os `args` pelos valores e deixa só as partes que aparecem (`show`).
 */
const resolveControls = (source: string, args: StoryArgs) => {
  const show = partsOf(args);
  const isShown = (name: string) => show[name as keyof Parts];
  const dedent = (text: string) => text.replace(/^ {2}/gm, "");

  let code = source
    .replace(/^<App\s[\s\S]*\/>$/, "<App />")
    .replace(/const App = [\s\S]*?partsOf\(args\);/, "const App = () => {")
    .replace(
      " {...provider}>",
      args.open === false ? " defaultOpen={false}>" : ">",
    )
    .replace(/\s+\w+=\{args\.(\w+)\}/g, (match, name) => {
      const value = args[name as keyof StoryArgs];
      return value === undefined
        ? ""
        : match.replace(/=.*/, `=${JSON.stringify(value)}`);
    })
    // Sem os args, a tag cabe em uma linha.
    .replace(/<Sidebar\n[^>]*>/, (tag) =>
      tag.replace(/\s+>/, ">").replace(/\s+/g, " "),
    )
    .replace(/^ +show(?:,|: Parts;|=\{show\})\n/gm, "")
    // {show.x && <Parte />}
    .replace(/^( *)\{show\.(\w+) && (<.*>)\}\n/gm, (_, pad, name, part) =>
      isShown(name) ? `${pad}${part}\n` : "",
    )
    // {show.x && outraCondicao && (…)}
    .replace(
      /^( *)\{show\.(\w+) && (?!\()([\s\S]*?\n\1\)\}\n)/gm,
      (_, pad, name, rest) => (isShown(name) ? `${pad}{${rest}` : ""),
    );

  // {show.x && (…)}, de fora para dentro.
  const block = /^( *)\{show\.(\w+) && \(\n([\s\S]*?\n)\1\)\}\n/m;
  while (block.test(code)) {
    code = code.replace(block, (_, _pad, name, content) =>
      isShown(name) ? dedent(content) : "",
    );
  }

  // Linhas em branco que sobraram no começo ou no fim de uma tag.
  return code
    .replace(/(<Sidebar [^>]*>\n)\n/, "$1")
    .replace(/\n\n(?= *<\/Sidebar>)/, "\n");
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
        "Como recolhe: `icon` fica só com os ícones, `offcanvas` some, `none` não recolhe (dispense o `SidebarTrigger`)",
      table: { category: "Sidebar" },
    },
    open: {
      control: { type: "boolean" },
      description:
        "Aberta ou recolhida (prop do `SidebarProvider`); acompanha o botão do topo. Sem efeito com `collapsible` `none`",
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
        "Tamanho no celular: `panel` cobre parte da tela, `full` cobre a tela inteira e mostra um botão de fechar",
      table: { category: "Sidebar" },
      if: { arg: "mobile" },
    },
    mobileCloseLabel: {
      control: { type: "text" },
      description:
        "Nome do botão de fechar do `full`, lido pelo leitor de tela",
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
      description: "Mostra o `SidebarHeader`",
      table: { category: "Exemplo" },
    },
    showGroupLabels: {
      control: { type: "boolean" },
      description: "Mostra os títulos dos grupos (`SidebarGroupLabel`)",
      table: { category: "Exemplo" },
    },
    showSubItems: {
      control: { type: "boolean" },
      description: "Mostra os subitens (`SidebarMenuSub`)",
      table: { category: "Exemplo" },
    },
    showFooterItems: {
      control: { type: "boolean" },
      description: "Mostra os itens fixos embaixo (`SidebarFooter`)",
      table: { category: "Exemplo" },
    },
    showUserMenu: {
      control: { type: "boolean" },
      description: "Mostra o menu da conta (`SidebarUserMenu`)",
      table: { category: "Exemplo" },
    },
  },
  // O botão do topo também muda o controle `open`.
  render: function Render(args) {
    const [, updateArgs] = useArgs<StoryArgs>();
    return (
      <App
        args={args}
        open={args.open}
        onOpenChange={(open) => updateArgs({ open })}
        // O controle `mobile` decide, não a largura do painel do Storybook.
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
          "Sidebar montada por partes, no modelo do shadcn/ui: `SidebarProvider` envolve o layout; dentro da `Sidebar` vão `SidebarHeader`, `SidebarContent` (com `SidebarGroup` e `SidebarMenu`) e `SidebarFooter`. Os itens são livres: em cima e embaixo, coloque o que o app precisar. `SidebarUserMenu` mostra a pessoa logada e abre um menu com os itens que você passar, mais Tema e Sair. Para usar com o router, passe o link em `SidebarMenuButton asChild` (o `NavLink` já marca o ativo com `aria-current`).",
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

/** Abaixo de `mobileBreakpoint`, abre como painel pelo `SidebarTrigger`. */
export const Celular: Story = {
  args: { mobile: true },
};

/** Com `mobileSize="full"`, o menu do celular cobre a tela inteira. */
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
