import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react";
import { Menubar as MenubarPrimitive } from "radix-ui";
import * as React from "react";

import clsx from "../../utils/clsx";
import menuStyles from "../../utils/menu.module.css";
import { usePortalContainer } from "../../utils/portalContainer";
import styles from "./styles.module.css";
import {
  MenubarCheckboxItemProps,
  MenubarContentProps,
  MenubarGroupProps,
  MenubarItemProps,
  MenubarLabelProps,
  MenubarMenuProps,
  MenubarPortalProps,
  MenubarProps,
  MenubarRadioGroupProps,
  MenubarRadioItemProps,
  MenubarSeparatorProps,
  MenubarShortcutProps,
  MenubarSubContentProps,
  MenubarSubProps,
  MenubarSubTriggerProps,
  MenubarTriggerProps,
} from "./types";

/**
 * Barra de menus horizontal, como a de aplicativos desktop (Arquivo,
 * Editar, Exibir…). Baseada no Radix Menubar; segue a API do shadcn/ui.
 *
 * @component
 * @param {MenubarProps} props - Props do Radix `Menubar.Root`.
 * @returns {React.ReactElement} A barra de menus.
 *
 * @example
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>Arquivo</MenubarTrigger>
 *     <MenubarContent>
 *       <MenubarItem>Novo <MenubarShortcut>⌘N</MenubarShortcut></MenubarItem>
 *     </MenubarContent>
 *   </MenubarMenu>
 * </Menubar>
 */
function Menubar({ className, ...props }: MenubarProps) {
  return (
    <MenubarPrimitive.Root
      data-slot="menubar"
      className={clsx(styles.menubar, className)}
      {...props}
    />
  );
}

/**
 * Um menu da barra: junta um `MenubarTrigger` e um `MenubarContent`.
 *
 * @component
 * @param {MenubarMenuProps} props - Props do Radix `Menubar.Menu`.
 * @returns {React.ReactElement} O menu.
 *
 * @example
 * <MenubarMenu>
 *   <MenubarTrigger>Editar</MenubarTrigger>
 *   <MenubarContent>...</MenubarContent>
 * </MenubarMenu>
 */
function MenubarMenu(props: MenubarMenuProps) {
  return <MenubarPrimitive.Menu data-slot="menubar-menu" {...props} />;
}

/**
 * Agrupa itens relacionados dentro de um menu.
 *
 * @component
 * @param {MenubarGroupProps} props - Props do Radix `Menubar.Group`.
 * @returns {React.ReactElement} O grupo.
 *
 * @example
 * <MenubarGroup>
 *   <MenubarItem>Copiar</MenubarItem>
 *   <MenubarItem>Colar</MenubarItem>
 * </MenubarGroup>
 */
function MenubarGroup(props: MenubarGroupProps) {
  return <MenubarPrimitive.Group data-slot="menubar-group" {...props} />;
}

/**
 * Renderiza o conteúdo fora da hierarquia do DOM. Usa o contêiner do
 * `PortalContainerProvider`, quando houver.
 *
 * @component
 * @param {MenubarPortalProps} props - Props do Radix `Menubar.Portal`.
 * @returns {React.ReactElement} O portal.
 *
 * @example
 * <MenubarPortal>...</MenubarPortal>
 */
function MenubarPortal({ container, ...props }: MenubarPortalProps) {
  const contextContainer = usePortalContainer();
  return (
    <MenubarPrimitive.Portal
      data-slot="menubar-portal"
      container={container ?? contextContainer ?? undefined}
      {...props}
    />
  );
}

/**
 * Grupo de itens de escolha única (`MenubarRadioItem`).
 *
 * @component
 * @param {MenubarRadioGroupProps} props - Props do Radix `Menubar.RadioGroup`.
 * @returns {React.ReactElement} O grupo de rádio.
 *
 * @example
 * <MenubarRadioGroup value={perfil} onValueChange={setPerfil}>
 *   <MenubarRadioItem value="ana">Ana</MenubarRadioItem>
 * </MenubarRadioGroup>
 */
function MenubarRadioGroup(props: MenubarRadioGroupProps) {
  return (
    <MenubarPrimitive.RadioGroup data-slot="menubar-radio-group" {...props} />
  );
}

/**
 * Botão da barra que abre o menu.
 *
 * @component
 * @param {MenubarTriggerProps} props - Props do Radix `Menubar.Trigger`.
 * @returns {React.ReactElement} O gatilho.
 *
 * @example
 * <MenubarTrigger>Arquivo</MenubarTrigger>
 */
function MenubarTrigger({ className, ...props }: MenubarTriggerProps) {
  return (
    <MenubarPrimitive.Trigger
      data-slot="menubar-trigger"
      className={clsx(styles.trigger, className)}
      {...props}
    />
  );
}

/**
 * Painel flutuante com os itens do menu, renderizado num portal.
 *
 * @component
 * @param {MenubarContentProps} props - Props do Radix `Menubar.Content`.
 * @param {"start" | "center" | "end"} [props.align="start"] - Alinhamento com o gatilho.
 * @param {number} [props.alignOffset=-4] - Deslocamento no eixo do alinhamento.
 * @param {number} [props.sideOffset=8] - Distância do gatilho, em px.
 * @returns {React.ReactElement} O conteúdo do menu.
 *
 * @example
 * <MenubarContent>
 *   <MenubarItem>Abrir</MenubarItem>
 * </MenubarContent>
 */
function MenubarContent({
  className,
  align = "start",
  alignOffset = -4,
  sideOffset = 8,
  ...props
}: MenubarContentProps) {
  return (
    <MenubarPortal>
      <MenubarPrimitive.Content
        data-slot="menubar-content"
        align={align}
        alignOffset={alignOffset}
        sideOffset={sideOffset}
        className={clsx(menuStyles.content, styles.content, className)}
        {...props}
      />
    </MenubarPortal>
  );
}

/**
 * Item clicável do menu.
 *
 * @component
 * @param {MenubarItemProps} props - Props do Radix `Menubar.Item`.
 * @param {boolean} [props.inset] - Recuo para alinhar com itens que têm indicador.
 * @param {"default" | "destructive"} [props.variant="default"] - Estilo do item.
 * @returns {React.ReactElement} O item.
 *
 * @example
 * <MenubarItem variant="destructive">Excluir</MenubarItem>
 */
function MenubarItem({
  className,
  inset,
  variant = "default",
  ...props
}: MenubarItemProps) {
  return (
    <MenubarPrimitive.Item
      data-slot="menubar-item"
      data-inset={inset}
      data-variant={variant}
      className={clsx(menuStyles.item, className)}
      {...props}
    />
  );
}

/**
 * Item com caixa de seleção.
 *
 * @component
 * @param {MenubarCheckboxItemProps} props - Props do Radix `Menubar.CheckboxItem`.
 * @param {boolean | "indeterminate"} [props.checked] - Estado marcado.
 * @returns {React.ReactElement} O item de seleção.
 *
 * @example
 * <MenubarCheckboxItem checked={grade} onCheckedChange={setGrade}>
 *   Mostrar grade
 * </MenubarCheckboxItem>
 */
function MenubarCheckboxItem({
  className,
  children,
  checked,
  ...props
}: MenubarCheckboxItemProps) {
  return (
    <MenubarPrimitive.CheckboxItem
      data-slot="menubar-checkbox-item"
      className={clsx(menuStyles.item, menuStyles.indicatorItem, className)}
      checked={checked}
      {...props}
    >
      <span className={menuStyles.indicator}>
        <MenubarPrimitive.ItemIndicator>
          <CheckIcon />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.CheckboxItem>
  );
}

/**
 * Item de escolha única, dentro de um `MenubarRadioGroup`.
 *
 * @component
 * @param {MenubarRadioItemProps} props - Props do Radix `Menubar.RadioItem`.
 * @param {string} props.value - Valor do item.
 * @returns {React.ReactElement} O item de rádio.
 *
 * @example
 * <MenubarRadioItem value="ana">Ana</MenubarRadioItem>
 */
function MenubarRadioItem({
  className,
  children,
  ...props
}: MenubarRadioItemProps) {
  return (
    <MenubarPrimitive.RadioItem
      data-slot="menubar-radio-item"
      className={clsx(menuStyles.item, menuStyles.indicatorItem, className)}
      {...props}
    >
      <span className={menuStyles.indicator}>
        <MenubarPrimitive.ItemIndicator>
          <CircleIcon className={menuStyles.radioDot} />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.RadioItem>
  );
}

/**
 * Rótulo não interativo para um grupo de itens.
 *
 * @component
 * @param {MenubarLabelProps} props - Props do Radix `Menubar.Label`.
 * @param {boolean} [props.inset] - Recuo para alinhar com itens que têm indicador.
 * @returns {React.ReactElement} O rótulo.
 *
 * @example
 * <MenubarLabel>Perfis</MenubarLabel>
 */
function MenubarLabel({ className, inset, ...props }: MenubarLabelProps) {
  return (
    <MenubarPrimitive.Label
      data-slot="menubar-label"
      data-inset={inset}
      className={clsx(menuStyles.label, className)}
      {...props}
    />
  );
}

/**
 * Linha divisória entre grupos de itens.
 *
 * @component
 * @param {MenubarSeparatorProps} props - Props do Radix `Menubar.Separator`.
 * @returns {React.ReactElement} O separador.
 *
 * @example
 * <MenubarSeparator />
 */
function MenubarSeparator({ className, ...props }: MenubarSeparatorProps) {
  return (
    <MenubarPrimitive.Separator
      data-slot="menubar-separator"
      className={clsx(menuStyles.separator, className)}
      {...props}
    />
  );
}

/**
 * Atalho de teclado exibido à direita de um item.
 *
 * @component
 * @param {MenubarShortcutProps} props - Props nativas de `<span>`.
 * @returns {React.ReactElement} O atalho.
 *
 * @example
 * <MenubarShortcut>⌘S</MenubarShortcut>
 */
function MenubarShortcut({ className, ...props }: MenubarShortcutProps) {
  return (
    <span
      data-slot="menubar-shortcut"
      className={clsx(menuStyles.shortcut, className)}
      {...props}
    />
  );
}

/**
 * Submenu: junta um `MenubarSubTrigger` e um `MenubarSubContent`.
 *
 * @component
 * @param {MenubarSubProps} props - Props do Radix `Menubar.Sub`.
 * @returns {React.ReactElement} O submenu.
 *
 * @example
 * <MenubarSub>
 *   <MenubarSubTrigger>Compartilhar</MenubarSubTrigger>
 *   <MenubarSubContent>...</MenubarSubContent>
 * </MenubarSub>
 */
function MenubarSub(props: MenubarSubProps) {
  return <MenubarPrimitive.Sub data-slot="menubar-sub" {...props} />;
}

/**
 * Item que abre um submenu (com seta à direita).
 *
 * @component
 * @param {MenubarSubTriggerProps} props - Props do Radix `Menubar.SubTrigger`.
 * @param {boolean} [props.inset] - Recuo para alinhar com itens que têm indicador.
 * @returns {React.ReactElement} O gatilho do submenu.
 *
 * @example
 * <MenubarSubTrigger>Compartilhar</MenubarSubTrigger>
 */
function MenubarSubTrigger({
  className,
  inset,
  children,
  ...props
}: MenubarSubTriggerProps) {
  return (
    <MenubarPrimitive.SubTrigger
      data-slot="menubar-sub-trigger"
      data-inset={inset}
      className={clsx(menuStyles.item, menuStyles.subTrigger, className)}
      {...props}
    >
      {children}
      <ChevronRightIcon className={menuStyles.chevron} />
    </MenubarPrimitive.SubTrigger>
  );
}

/**
 * Painel do submenu.
 *
 * @component
 * @param {MenubarSubContentProps} props - Props do Radix `Menubar.SubContent`.
 * @returns {React.ReactElement} O conteúdo do submenu.
 *
 * @example
 * <MenubarSubContent>
 *   <MenubarItem>E-mail</MenubarItem>
 * </MenubarSubContent>
 */
function MenubarSubContent({ className, ...props }: MenubarSubContentProps) {
  return (
    <MenubarPortal>
      <MenubarPrimitive.SubContent
        data-slot="menubar-sub-content"
        className={clsx(menuStyles.content, menuStyles.subContent, className)}
        {...props}
      />
    </MenubarPortal>
  );
}

export {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarPortal,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
};
