import { ChevronsUpDown, LogOut, PanelLeft, SunMoon } from "lucide-react";
import { Slot } from "radix-ui";
import * as React from "react";

import { Button } from "../../buttons/Button";
import clsx from "../../utils/clsx";
import { useMediaQuery } from "../../utils/useMediaQuery";
import { Avatar, AvatarFallback, AvatarImage } from "../Avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../DropdownMenu";
import { Separator } from "../Separator";
import { Sheet, SheetContent, SheetTitle } from "../Sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../Tooltip";
import styles from "./styles.module.css";
import type {
  SidebarContextValue,
  SidebarGroupLabelProps,
  SidebarMenuButtonProps,
  SidebarMenuSubButtonProps,
  SidebarProps,
  SidebarProviderProps,
  SidebarUserMenuProps,
} from "./types";

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

/** Lado e modo da `Sidebar`, para as partes abrirem dicas e menus certo. */
const SidebarLayoutContext = React.createContext<
  Required<Pick<SidebarProps, "side" | "collapsible">>
>({ side: "left", collapsible: "icon" });

/**
 * Quem abriu o painel do celular, para o foco voltar a ele ao fechar. Interno:
 * o painel é controlado e não tem um `Trigger` do Radix para cuidar disso.
 */
const SidebarOpenerContext =
  React.createContext<React.MutableRefObject<HTMLElement | null> | null>(null);

/**
 * Estado da sidebar (aberta, recolhida, celular) e a função de alternar.
 * Só funciona dentro de um `SidebarProvider`.
 *
 * @returns {SidebarContextValue} O estado e as ações da sidebar.
 *
 * @example
 * const { toggleSidebar, isMobile } = useSidebar();
 */
function useSidebar(): SidebarContextValue {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar precisa estar dentro de um SidebarProvider.");
  }
  return context;
}

const readStored = (key?: string) => {
  if (!key) return undefined;
  try {
    const value = localStorage.getItem(key);
    return value === null ? undefined : value === "1";
  } catch {
    return undefined;
  }
};

/**
 * Guarda o estado da sidebar e envolve o layout (sidebar + conteúdo). Segue
 * o `SidebarProvider` do shadcn/ui; as larguras vêm das variáveis
 * `--sidebar-width` e `--sidebar-width-icon`, que dá para trocar pelo `style`.
 *
 * @component
 * @param {SidebarProviderProps} props - Ver `SidebarProviderProps`.
 * @returns {React.ReactElement} O layout com o contexto da sidebar.
 *
 * @example
 * <SidebarProvider storageKey="app:sidebar">
 *   <Sidebar>...</Sidebar>
 *   <SidebarInset>...</SidebarInset>
 * </SidebarProvider>
 */
function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange,
  storageKey,
  mobileBreakpoint = 768,
  keyboardShortcut = "b",
  className,
  children,
  ...props
}: SidebarProviderProps) {
  const isMobile = useMediaQuery(`(max-width: ${mobileBreakpoint - 0.02}px)`);
  const [openMobile, setOpenMobile] = React.useState(false);
  const openerRef = React.useRef<HTMLElement | null>(null);
  const [openState, setOpenState] = React.useState(
    () => readStored(storageKey) ?? defaultOpen,
  );
  const open = openProp ?? openState;

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setOpenState(next);
      onOpenChange?.(next);
      if (storageKey) {
        try {
          localStorage.setItem(storageKey, next ? "1" : "0");
        } catch {
          // Sem storage: vale só nesta visita.
        }
      }
    },
    [openProp, onOpenChange, storageKey],
  );

  const toggleSidebar = React.useCallback(() => {
    if (isMobile) setOpenMobile((value) => !value);
    else setOpen(!open);
  }, [isMobile, open, setOpen]);

  React.useEffect(() => {
    if (!isMobile) setOpenMobile(false);
  }, [isMobile]);

  React.useEffect(() => {
    if (!keyboardShortcut) return;
    const onKeyDown = (event: KeyboardEvent) => {
      // Dentro de um campo o atalho é do texto (ex.: Ctrl+B no editor).
      if (
        event.defaultPrevented ||
        (event.target instanceof HTMLElement &&
          (event.target.isContentEditable ||
            event.target.matches("input, textarea, select")))
      ) {
        return;
      }
      if (
        event.key.toLowerCase() === keyboardShortcut.toLowerCase() &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [keyboardShortcut, toggleSidebar]);

  const value = React.useMemo<SidebarContextValue>(
    () => ({
      state: open ? "expanded" : "collapsed",
      open,
      setOpen,
      openMobile,
      setOpenMobile,
      isMobile,
      toggleSidebar,
    }),
    [open, setOpen, openMobile, isMobile, toggleSidebar],
  );

  return (
    <SidebarContext.Provider value={value}>
      <SidebarOpenerContext.Provider value={openerRef}>
        <TooltipProvider delayDuration={0}>
          <div
            data-slot="sidebar-wrapper"
            className={clsx(styles.wrapper, className)}
            {...props}
          >
            {children}
          </div>
        </TooltipProvider>
      </SidebarOpenerContext.Provider>
    </SidebarContext.Provider>
  );
}

/**
 * A barra lateral. No desktop ocupa a altura da tela e recolhe conforme
 * `collapsible`; abaixo do `mobileBreakpoint` vira um painel (Sheet) que abre
 * pelo `SidebarTrigger`, em parte da tela ou, com `mobileSize="full"`, na tela
 * inteira. O conteúdo é livre: monte com `SidebarHeader`,
 * `SidebarContent`, `SidebarFooter` e as partes de menu.
 *
 * @component
 * @param {SidebarProps} props - Ver `SidebarProps`.
 * @returns {React.ReactElement} A sidebar.
 *
 * @example
 * <Sidebar collapsible="icon">
 *   <SidebarHeader>Logo</SidebarHeader>
 *   <SidebarContent>...</SidebarContent>
 *   <SidebarFooter>...</SidebarFooter>
 * </Sidebar>
 */
function Sidebar({
  side = "left",
  collapsible = "icon",
  mobileTitle = "Menu",
  mobileSize = "panel",
  mobileCloseLabel = "Fechar menu",
  className,
  children,
  ...props
}: SidebarProps) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar();
  const openerRef = React.useContext(SidebarOpenerContext);
  const layout = React.useMemo(
    () => ({ side, collapsible }),
    [side, collapsible],
  );
  const content = (
    <SidebarLayoutContext.Provider value={layout}>
      <div data-slot="sidebar-inner" className={styles.inner}>
        {children}
      </div>
    </SidebarLayoutContext.Provider>
  );

  if (isMobile && collapsible !== "none") {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile}>
        <SheetContent
          side={side}
          // Em tela inteira não sobra fundo para tocar e fechar.
          showCloseButton={mobileSize === "full"}
          closeLabel={mobileCloseLabel}
          aria-describedby={undefined}
          data-slot="sidebar"
          data-mobile="true"
          data-mobile-size={mobileSize}
          className={clsx(styles.mobile, className)}
          onOpenAutoFocus={() => {
            // Aberto sem o SidebarTrigger (atalho, setOpenMobile): volta para
            // onde o foco estava.
            if (openerRef && !openerRef.current) {
              openerRef.current = document.activeElement as HTMLElement | null;
            }
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            // Se a página já levou o foco para outro lugar (ex.: um diálogo
            // aberto por um item do menu), não o toma de volta.
            const active = document.activeElement;
            if (!openerRef || (active && active !== document.body)) return;
            openerRef.current?.focus();
            openerRef.current = null;
          }}
          {...props}
        >
          <SheetTitle className={styles.srOnly}>{mobileTitle}</SheetTitle>
          {content}
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <div
      data-slot="sidebar"
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-side={side}
      className={clsx(styles.sidebar, className)}
      {...props}
    >
      {content}
    </div>
  );
}

/**
 * Botão que expande/recolhe a sidebar (ou abre o painel no celular).
 *
 * @component
 * @param {React.ComponentProps<typeof Button>} props - Props do `Button`.
 * @returns {React.ReactElement} O botão.
 *
 * @example
 * <SidebarTrigger />
 */
function SidebarTrigger({
  className,
  onClick,
  children,
  "aria-label": ariaLabel = "Alternar menu lateral",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { isMobile, open, openMobile, toggleSidebar } = useSidebar();
  const openerRef = React.useContext(SidebarOpenerContext);

  return (
    <Button
      type="button"
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon-sm"
      className={className}
      aria-label={ariaLabel}
      aria-expanded={isMobile ? openMobile : open}
      onClick={(event) => {
        onClick?.(event);
        // Pelo evento, e não por document.activeElement: o Safari não foca
        // botões ao clicar.
        if (openerRef && isMobile && !openMobile) {
          openerRef.current = event.currentTarget;
        }
        toggleSidebar();
      }}
      {...props}
    >
      {children ?? <PanelLeft aria-hidden />}
    </Button>
  );
}

/**
 * Área principal ao lado da sidebar.
 *
 * @component
 * @param {React.ComponentProps<"main">} props - Props de `<main>`.
 * @returns {React.ReactElement} O conteúdo da página.
 *
 * @example
 * <SidebarInset>
 *   <header><SidebarTrigger /></header>
 * </SidebarInset>
 */
function SidebarInset({ className, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      data-slot="sidebar-inset"
      className={clsx(styles.inset, className)}
      {...props}
    />
  );
}

/**
 * Topo fixo da sidebar (ex.: logo, nome do lugar, botão de recolher).
 *
 * @component
 * @param {React.ComponentProps<"div">} props - Props de `<div>`.
 * @returns {React.ReactElement} O topo.
 *
 * @example
 * <SidebarHeader>Logo</SidebarHeader>
 */
function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      className={clsx(styles.header, className)}
      {...props}
    />
  );
}

/**
 * Rodapé fixo da sidebar (ex.: links fixos e o `SidebarUserMenu`).
 *
 * @component
 * @param {React.ComponentProps<"div">} props - Props de `<div>`.
 * @returns {React.ReactElement} O rodapé.
 *
 * @example
 * <SidebarFooter><SidebarUserMenu name="Nome" /></SidebarFooter>
 */
function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      className={clsx(styles.footer, className)}
      {...props}
    />
  );
}

/**
 * Linha divisória entre partes da sidebar.
 *
 * @component
 * @param {React.ComponentProps<typeof Separator>} props - Props do `Separator`.
 * @returns {React.ReactElement} A linha.
 *
 * @example
 * <SidebarSeparator />
 */
function SidebarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="sidebar-separator"
      className={clsx(styles.separator, className)}
      {...props}
    />
  );
}

/**
 * Meio da sidebar, com rolagem própria. Recebe os `SidebarGroup`.
 *
 * @component
 * @param {React.ComponentProps<"div">} props - Props de `<div>`.
 * @returns {React.ReactElement} A área rolável.
 *
 * @example
 * <SidebarContent><SidebarGroup>...</SidebarGroup></SidebarContent>
 */
function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-content"
      className={clsx(styles.content, className)}
      {...props}
    />
  );
}

/**
 * Um grupo de itens, com título opcional (`SidebarGroupLabel`).
 *
 * @component
 * @param {React.ComponentProps<"div">} props - Props de `<div>`.
 * @returns {React.ReactElement} O grupo.
 *
 * @example
 * <SidebarGroup>
 *   <SidebarGroupLabel>Geral</SidebarGroupLabel>
 *   <SidebarGroupContent><SidebarMenu>...</SidebarMenu></SidebarGroupContent>
 * </SidebarGroup>
 */
function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group"
      className={clsx(styles.group, className)}
      {...props}
    />
  );
}

/**
 * Título de um grupo. Some quando a sidebar recolhe em ícones.
 *
 * @component
 * @param {SidebarGroupLabelProps} props - Props de `<div>` e `asChild`.
 * @returns {React.ReactElement} O título.
 *
 * @example
 * <SidebarGroupLabel>Geral</SidebarGroupLabel>
 */
function SidebarGroupLabel({
  className,
  asChild = false,
  ...props
}: SidebarGroupLabelProps) {
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp
      data-slot="sidebar-group-label"
      className={clsx(styles.groupLabel, className)}
      {...props}
    />
  );
}

/**
 * Conteúdo de um grupo.
 *
 * @component
 * @param {React.ComponentProps<"div">} props - Props de `<div>`.
 * @returns {React.ReactElement} O conteúdo.
 *
 * @example
 * <SidebarGroupContent><SidebarMenu>...</SidebarMenu></SidebarGroupContent>
 */
function SidebarGroupContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-content"
      className={clsx(styles.groupContent, className)}
      {...props}
    />
  );
}

/**
 * Lista de itens de menu.
 *
 * @component
 * @param {React.ComponentProps<"ul">} props - Props de `<ul>`.
 * @returns {React.ReactElement} A lista.
 *
 * @example
 * <SidebarMenu><SidebarMenuItem>...</SidebarMenuItem></SidebarMenu>
 */
function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu"
      className={clsx(styles.menu, className)}
      {...props}
    />
  );
}

/**
 * Um item da lista. Recebe um `SidebarMenuButton` e, se quiser, um
 * `SidebarMenuBadge` ou um `SidebarMenuSub`.
 *
 * @component
 * @param {React.ComponentProps<"li">} props - Props de `<li>`.
 * @returns {React.ReactElement} O item.
 *
 * @example
 * <SidebarMenuItem><SidebarMenuButton>Início</SidebarMenuButton></SidebarMenuItem>
 */
function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-item"
      className={clsx(styles.menuItem, className)}
      {...props}
    />
  );
}

// Clicar num item fecha o painel no celular, exceto quando o item abre algo
// (menu, submenu): esses têm aria-haspopup ou aria-expanded.
const closesMobilePanel = (element: HTMLElement) =>
  !element.hasAttribute("aria-haspopup") &&
  !element.hasAttribute("aria-expanded");

/**
 * O botão (ou link, com `asChild`) de um item. Ícone à esquerda e texto;
 * recolhida em ícones, mostra `tooltip` ao passar o mouse.
 *
 * @component
 * @param {SidebarMenuButtonProps} props - Ver `SidebarMenuButtonProps`.
 * @returns {React.ReactElement} O botão.
 *
 * @example
 * <SidebarMenuButton asChild isActive tooltip="Início">
 *   <a href="/"><Home /><span>Início</span></a>
 * </SidebarMenuButton>
 */
// forwardRef: o ref precisa chegar ao botão quando ele é gatilho de um menu
// (DropdownMenuTrigger asChild) também no React 18.
const SidebarMenuButton = React.forwardRef<
  HTMLButtonElement,
  SidebarMenuButtonProps
>(function SidebarMenuButton(
  {
    asChild = false,
    isActive = false,
    size = "default",
    tooltip,
    className,
    onClick,
    ...props
  },
  ref,
) {
  const Comp = asChild ? Slot.Root : "button";
  const { isMobile, state, setOpenMobile } = useSidebar();
  const { side, collapsible } = React.useContext(SidebarLayoutContext);

  const button = (
    <Comp
      ref={ref}
      data-slot="sidebar-menu-button"
      data-size={size}
      data-active={isActive}
      type={asChild ? undefined : "button"}
      className={clsx(styles.menuButton, className)}
      onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        if (isMobile && closesMobilePanel(event.currentTarget)) {
          setOpenMobile(false);
        }
      }}
      {...props}
    />
  );

  if (!tooltip) return button;

  const tooltipProps =
    typeof tooltip === "string" ? { children: tooltip } : tooltip;
  // Fora disso o conteúdo nem é montado: só escondido, ele ainda ficaria com o
  // Esc que deveria fechar o painel do celular. O Tooltip continua em volta
  // para o botão não ser remontado (e perder o foco) ao recolher ou expandir.
  const showTooltip =
    state === "collapsed" && collapsible === "icon" && !isMobile;

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      {showTooltip && (
        <TooltipContent
          side={side === "right" ? "left" : "right"}
          align="center"
          {...tooltipProps}
        />
      )}
    </Tooltip>
  );
});

/**
 * Etiqueta à direita de um item (ex.: contador). Some recolhida em ícones.
 *
 * @component
 * @param {React.ComponentProps<"div">} props - Props de `<div>`.
 * @returns {React.ReactElement} A etiqueta.
 *
 * @example
 * <SidebarMenuBadge>3</SidebarMenuBadge>
 */
function SidebarMenuBadge({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-menu-badge"
      className={clsx(styles.menuBadge, className)}
      {...props}
    />
  );
}

/**
 * Lista de subitens, recuada embaixo de um item. Some recolhida em ícones.
 *
 * @component
 * @param {React.ComponentProps<"ul">} props - Props de `<ul>`.
 * @returns {React.ReactElement} A sublista.
 *
 * @example
 * <SidebarMenuSub>
 *   <SidebarMenuSubItem>
 *     <SidebarMenuSubButton href="#">Subitem</SidebarMenuSubButton>
 *   </SidebarMenuSubItem>
 * </SidebarMenuSub>
 */
function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      className={clsx(styles.menuSub, className)}
      {...props}
    />
  );
}

/**
 * Um subitem.
 *
 * @component
 * @param {React.ComponentProps<"li">} props - Props de `<li>`.
 * @returns {React.ReactElement} O subitem.
 *
 * @example
 * <SidebarMenuSubItem>...</SidebarMenuSubItem>
 */
function SidebarMenuSubItem({
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-sub-item"
      className={clsx(styles.menuSubItem, className)}
      {...props}
    />
  );
}

/**
 * O link (ou outro elemento, com `asChild`) de um subitem.
 *
 * @component
 * @param {SidebarMenuSubButtonProps} props - Ver `SidebarMenuSubButtonProps`.
 * @returns {React.ReactElement} O link.
 *
 * @example
 * <SidebarMenuSubButton href="/relatorios" isActive>Relatórios</SidebarMenuSubButton>
 */
const SidebarMenuSubButton = React.forwardRef<
  HTMLAnchorElement,
  SidebarMenuSubButtonProps
>(function SidebarMenuSubButton(
  {
    asChild = false,
    isActive = false,
    size = "md",
    className,
    onClick,
    ...props
  },
  ref,
) {
  const Comp = asChild ? Slot.Root : "a";
  const { isMobile, setOpenMobile } = useSidebar();

  return (
    <Comp
      ref={ref}
      data-slot="sidebar-menu-sub-button"
      data-size={size}
      data-active={isActive}
      className={clsx(styles.menuSubButton, className)}
      onClick={(event: React.MouseEvent<HTMLAnchorElement>) => {
        onClick?.(event);
        if (isMobile) setOpenMobile(false);
      }}
      {...props}
    />
  );
});

const initialsOf = (name: string) =>
  name
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

/**
 * A pessoa logada no rodapé: avatar, nome e uma segunda linha. Clicar abre um
 * menu com os itens que você passar como `children` (configurações, idioma…),
 * mais "Tema" e "Sair" quando `onToggleTheme`/`onLogout` existem.
 *
 * @component
 * @param {SidebarUserMenuProps} props - Ver `SidebarUserMenuProps`.
 * @returns {React.ReactElement} O item com o menu da conta.
 *
 * @example
 * <SidebarUserMenu
 *   name="Nome Sobrenome"
 *   description="nome@exemplo.com"
 *   onToggleTheme={toggleTheme}
 *   onLogout={logout}
 * >
 *   <DropdownMenuItem><Settings /> Configurações</DropdownMenuItem>
 * </SidebarUserMenu>
 */
function SidebarUserMenu({
  name,
  description,
  avatarUrl,
  onToggleTheme,
  onLogout,
  children,
  labels: labelsProp,
  className,
}: SidebarUserMenuProps) {
  const labels = {
    theme: "Tema",
    logout: "Sair",
    menu: "Menu da conta",
    ...labelsProp,
  };
  const { isMobile } = useSidebar();
  const { side } = React.useContext(SidebarLayoutContext);
  const menuSide = side === "right" ? "left" : "right";
  // Aberto pelo mouse: ao fechar, o foco não volta ao botão (senão aparece o
  // anel de foco). Pelo teclado, volta normalmente.
  const openedWithPointer = React.useRef(false);
  const hasExtras = React.Children.toArray(children).length > 0;

  return (
    <SidebarMenu className={className}>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              tooltip={name}
              aria-label={`${name} · ${labels.menu}`}
              onPointerDown={() => {
                openedWithPointer.current = true;
              }}
              onKeyDown={() => {
                openedWithPointer.current = false;
              }}
            >
              <Avatar className={styles.avatar} aria-hidden>
                {avatarUrl && <AvatarImage src={avatarUrl} />}
                <AvatarFallback className={styles.avatarFallback}>
                  {initialsOf(name)}
                </AvatarFallback>
              </Avatar>
              <span className={styles.userText}>
                <span className={styles.userName}>{name}</span>
                {description && (
                  <span className={styles.userDescription}>{description}</span>
                )}
              </span>
              <ChevronsUpDown aria-hidden className={styles.userChevron} />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side={isMobile ? "top" : menuSide}
            align="end"
            sideOffset={8}
            className={styles.userMenu}
            onCloseAutoFocus={(event) => {
              if (openedWithPointer.current) event.preventDefault();
            }}
          >
            <DropdownMenuLabel className={styles.userMenuLabel}>
              <span className={styles.userName}>{name}</span>
              {description && (
                <span className={styles.userDescription}>{description}</span>
              )}
            </DropdownMenuLabel>
            {(hasExtras || onToggleTheme || onLogout) && (
              <DropdownMenuSeparator />
            )}
            {children}
            {onToggleTheme && (
              <DropdownMenuItem onSelect={onToggleTheme}>
                <SunMoon aria-hidden />
                {labels.theme}
              </DropdownMenuItem>
            )}
            {onLogout && (
              <>
                {(hasExtras || onToggleTheme) && <DropdownMenuSeparator />}
                <DropdownMenuItem variant="destructive" onSelect={onLogout}>
                  <LogOut aria-hidden />
                  {labels.logout}
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

export {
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
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
  SidebarUserMenu,
  useSidebar,
};

export type {
  SidebarContextValue,
  SidebarGroupLabelProps,
  SidebarMenuButtonProps,
  SidebarMenuSubButtonProps,
  SidebarProps,
  SidebarProviderProps,
  SidebarState,
  SidebarUserMenuProps,
} from "./types";
