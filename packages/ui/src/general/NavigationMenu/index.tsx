import { ChevronDownIcon } from "lucide-react";
import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui";
import * as React from "react";

import clsx from "../../utils/clsx";
import { navigationMenuTriggerStyle } from "./constants";
import styles from "./styles.module.css";
import {
  NavigationMenuContentProps,
  NavigationMenuIndicatorProps,
  NavigationMenuItemProps,
  NavigationMenuLinkProps,
  NavigationMenuListProps,
  NavigationMenuProps,
  NavigationMenuTriggerProps,
  NavigationMenuViewportProps,
} from "./types";

/**
 * Menu de navegação de site (links e painéis com submenus), baseado no
 * Radix NavigationMenu. Segue a API do shadcn/ui.
 *
 * @component
 * @param {NavigationMenuProps} props - Props do Radix `NavigationMenu.Root`.
 * @param {boolean} [props.viewport=true] - Usa o viewport compartilhado para os conteúdos.
 * @returns {React.ReactElement} O menu de navegação.
 *
 * @example
 * <NavigationMenu>
 *   <NavigationMenuList>
 *     <NavigationMenuItem>
 *       <NavigationMenuTrigger>Produtos</NavigationMenuTrigger>
 *       <NavigationMenuContent>
 *         <NavigationMenuLink href="/analises">Análises</NavigationMenuLink>
 *       </NavigationMenuContent>
 *     </NavigationMenuItem>
 *   </NavigationMenuList>
 * </NavigationMenu>
 */
function NavigationMenu({
  className,
  children,
  viewport = true,
  ...props
}: NavigationMenuProps) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      data-viewport={viewport}
      className={clsx(styles.root, className)}
      {...props}
    >
      {children}
      {viewport && <NavigationMenuViewport />}
    </NavigationMenuPrimitive.Root>
  );
}

/**
 * Lista dos itens de primeiro nível.
 *
 * @component
 * @param {NavigationMenuListProps} props - Props do Radix `NavigationMenu.List`.
 * @returns {React.ReactElement} A lista.
 *
 * @example
 * <NavigationMenuList>
 *   <NavigationMenuItem>...</NavigationMenuItem>
 * </NavigationMenuList>
 */
function NavigationMenuList({ className, ...props }: NavigationMenuListProps) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={clsx(styles.list, className)}
      {...props}
    />
  );
}

/**
 * Item de primeiro nível: um link ou um gatilho com conteúdo.
 *
 * @component
 * @param {NavigationMenuItemProps} props - Props do Radix `NavigationMenu.Item`.
 * @returns {React.ReactElement} O item.
 *
 * @example
 * <NavigationMenuItem>
 *   <NavigationMenuTrigger>Recursos</NavigationMenuTrigger>
 *   <NavigationMenuContent>...</NavigationMenuContent>
 * </NavigationMenuItem>
 */
function NavigationMenuItem({ className, ...props }: NavigationMenuItemProps) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={clsx(styles.item, className)}
      {...props}
    />
  );
}

/**
 * Botão que abre o conteúdo do item, com seta que gira quando aberto.
 *
 * @component
 * @param {NavigationMenuTriggerProps} props - Props do Radix `NavigationMenu.Trigger`.
 * @returns {React.ReactElement} O gatilho.
 *
 * @example
 * <NavigationMenuTrigger>Produtos</NavigationMenuTrigger>
 */
function NavigationMenuTrigger({
  className,
  children,
  ...props
}: NavigationMenuTriggerProps) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={clsx(navigationMenuTriggerStyle, className)}
      {...props}
    >
      {children}{" "}
      <ChevronDownIcon className={styles.chevron} aria-hidden="true" />
    </NavigationMenuPrimitive.Trigger>
  );
}

/**
 * Painel aberto pelo gatilho. Com `viewport`, é exibido dentro do viewport
 * compartilhado; sem ele, como um popover embaixo do item.
 *
 * @component
 * @param {NavigationMenuContentProps} props - Props do Radix `NavigationMenu.Content`.
 * @returns {React.ReactElement} O conteúdo.
 *
 * @example
 * <NavigationMenuContent>
 *   <ul>...</ul>
 * </NavigationMenuContent>
 */
function NavigationMenuContent({
  className,
  ...props
}: NavigationMenuContentProps) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={clsx(styles.content, className)}
      {...props}
    />
  );
}

/**
 * Viewport compartilhado onde os conteúdos aparecem. O `NavigationMenu` já
 * renderiza um quando `viewport` é `true`. Abre alinhado ao item ativo.
 *
 * @component
 * @param {NavigationMenuViewportProps} props - Props do Radix `NavigationMenu.Viewport`.
 * @returns {React.ReactElement} O viewport.
 *
 * @example
 * <NavigationMenuViewport />
 */
function NavigationMenuViewport({
  className,
  ...props
}: NavigationMenuViewportProps) {
  const positionRef = React.useRef<HTMLDivElement>(null);

  // Alinha o viewport ao gatilho aberto. O Radix só expõe o item ativo como
  // data-state="open" no gatilho, então observamos esse atributo na raiz.
  // Ao fechar, mantém a última posição para a animação de saída.
  React.useLayoutEffect(() => {
    const position = positionRef.current;
    const root = position?.parentElement;
    if (!position || !root) return;

    const align = () => {
      const trigger = root.querySelector<HTMLElement>(
        '[data-slot="navigation-menu-trigger"][data-state="open"]',
      );
      if (!trigger) return;
      const left =
        trigger.getBoundingClientRect().left -
        root.getBoundingClientRect().left;
      position.style.setProperty(
        "--navigation-menu-viewport-left",
        `${left}px`,
      );
    };

    align();
    const observer = new MutationObserver(align);
    observer.observe(root, {
      subtree: true,
      attributes: true,
      attributeFilter: ["data-state"],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={positionRef} className={styles.viewportPosition}>
      <NavigationMenuPrimitive.Viewport
        data-slot="navigation-menu-viewport"
        className={clsx(styles.viewport, className)}
        {...props}
      />
    </div>
  );
}

/**
 * Link do menu. Use `asChild` para o link do roteador e `active` para a
 * página atual.
 *
 * @component
 * @param {NavigationMenuLinkProps} props - Props do Radix `NavigationMenu.Link`.
 * @param {boolean} [props.active] - Marca o link da página atual.
 * @param {boolean} [props.asChild] - Usa o filho como elemento (ex.: `<Link>`).
 * @returns {React.ReactElement} O link.
 *
 * @example
 * <NavigationMenuLink asChild active>
 *   <Link to="/inicio">Início</Link>
 * </NavigationMenuLink>
 */
function NavigationMenuLink({ className, ...props }: NavigationMenuLinkProps) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={clsx(styles.link, className)}
      {...props}
    />
  );
}

/**
 * Setinha que aponta para o item ativo, embaixo da lista.
 *
 * @component
 * @param {NavigationMenuIndicatorProps} props - Props do Radix `NavigationMenu.Indicator`.
 * @returns {React.ReactElement} O indicador.
 *
 * @example
 * <NavigationMenuList>
 *   ...
 *   <NavigationMenuIndicator />
 * </NavigationMenuList>
 */
function NavigationMenuIndicator({
  className,
  ...props
}: NavigationMenuIndicatorProps) {
  return (
    <NavigationMenuPrimitive.Indicator
      data-slot="navigation-menu-indicator"
      className={clsx(styles.indicator, className)}
      {...props}
    >
      <div className={styles.indicatorArrow} />
    </NavigationMenuPrimitive.Indicator>
  );
}

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
  NavigationMenuViewport,
};
