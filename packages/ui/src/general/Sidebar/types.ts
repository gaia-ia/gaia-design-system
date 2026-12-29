import type * as React from "react";

import type { TooltipContent } from "../Tooltip";

export type SidebarState = "expanded" | "collapsed";

export type SidebarContextValue = {
  /** "expanded" ou "collapsed" (no desktop). */
  state: SidebarState;
  /** Aberta no desktop. */
  open: boolean;
  setOpen: (open: boolean) => void;
  /** Aberta no celular (painel por cima da página). */
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  /** Largura abaixo de `mobileBreakpoint`. */
  isMobile: boolean;
  /** Alterna: no celular abre/fecha o painel; no desktop expande/recolhe. */
  toggleSidebar: () => void;
};

export type SidebarProviderProps = React.ComponentProps<"div"> & {
  /** Estado inicial quando não controlado. Padrão: aberta. */
  defaultOpen?: boolean;
  /** Estado controlado (desktop). */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Guarda o estado aberto/recolhido no `localStorage` com esta chave. */
  storageKey?: string;
  /** Largura (px) abaixo da qual vira painel por cima da página. Padrão: 768. */
  mobileBreakpoint?: number;
  /** Tecla que, com Ctrl/⌘, alterna a sidebar. `false` desliga. Padrão: "b". */
  keyboardShortcut?: string | false;
};

export type SidebarProps = React.ComponentProps<"div"> & {
  /** Lado da tela. Padrão: "left". */
  side?: "left" | "right";
  /**
   * Como recolhe no desktop: "icon" fica só com os ícones, "offcanvas" some,
   * "none" não recolhe. Padrão: "icon".
   */
  collapsible?: "icon" | "offcanvas" | "none";
  /** Nome acessível do painel no celular. Padrão: "Menu". */
  mobileTitle?: string;
  /**
   * Tamanho no celular: "panel" cobre parte da tela, "full" cobre a tela
   * inteira e mostra um botão de fechar. Padrão: "panel".
   */
  mobileSize?: "panel" | "full";
  /** Nome acessível do botão de fechar do "full". Padrão: "Fechar menu". */
  mobileCloseLabel?: string;
};

export type SidebarGroupLabelProps = React.ComponentProps<"div"> & {
  asChild?: boolean;
};

export type SidebarMenuButtonProps =
  React.ComponentPropsWithoutRef<"button"> & {
    /** Renderiza o filho (ex.: um link do router) com o estilo do botão. */
    asChild?: boolean;
    /** Marca como página atual. Com `aria-current="page"` (NavLink) não precisa. */
    isActive?: boolean;
    /** Padrão: "default" (36px). "lg" (48px) cabe avatar e duas linhas. */
    size?: "default" | "sm" | "lg";
    /** Dica mostrada só quando a sidebar está recolhida em ícones. */
    tooltip?: string | React.ComponentProps<typeof TooltipContent>;
  };

export type SidebarMenuSubButtonProps = React.ComponentPropsWithoutRef<"a"> & {
  asChild?: boolean;
  isActive?: boolean;
  size?: "sm" | "md";
};

export type SidebarUserMenuProps = {
  name: string;
  /** Segunda linha (ex.: e-mail). */
  description?: string;
  avatarUrl?: string;
  /** Adiciona "Tema" no menu. */
  onToggleTheme?: () => void;
  /** Adiciona "Sair" no fim do menu. */
  onLogout?: () => void;
  /**
   * Itens livres do menu (`DropdownMenuItem`, `DropdownMenuSub`…), entre o
   * nome e "Tema"/"Sair". Ex.: configurações, idioma.
   */
  children?: React.ReactNode;
  labels?: Partial<{ theme: string; logout: string; menu: string }>;
  className?: string;
};
