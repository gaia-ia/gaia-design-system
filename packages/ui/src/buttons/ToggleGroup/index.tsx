import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import * as React from "react";

import clsx from "../../utils/clsx";
import { toggleVariants } from "../Toggle/constants";
import type { ToggleSize, ToggleVariant } from "../Toggle/types";
import styles from "./styles.module.css";
import { ToggleGroupItemProps, ToggleGroupProps } from "./types";

const ToggleGroupContext = React.createContext<{
  variant?: ToggleVariant;
  size?: ToggleSize;
  spacing?: number;
}>({
  size: "default",
  variant: "default",
  spacing: 0,
});

/**
 * Conjunto de botões de alternância, baseado no Radix ToggleGroup.
 * Os itens herdam `variant` e `size` do grupo. Segue a API do shadcn/ui.
 *
 * @component
 * @param {ToggleGroupProps} props - Props do Radix `ToggleGroup.Root` e as variantes.
 * @param {"single" | "multiple"} props.type - Seleção única ou múltipla.
 * @param {"default" | "outline"} [props.variant="default"] - Estilo dos itens.
 * @param {"default" | "sm" | "lg"} [props.size="default"] - Tamanho dos itens.
 * @param {number} [props.spacing=0] - Espaço entre itens (passos de 0,25rem); `0` cola os itens.
 * @param {string} [props.className] - Classes adicionais.
 * @returns {React.ReactElement} O grupo de alternância.
 *
 * @example
 * <ToggleGroup type="single" variant="outline" defaultValue="left">
 *   <ToggleGroupItem value="left" aria-label="Esquerda"><AlignLeftIcon /></ToggleGroupItem>
 *   <ToggleGroupItem value="center" aria-label="Centro"><AlignCenterIcon /></ToggleGroupItem>
 * </ToggleGroup>
 */
function ToggleGroup({
  className,
  variant = "default",
  size = "default",
  spacing = 0,
  style,
  children,
  ...props
}: ToggleGroupProps) {
  return (
    <ToggleGroupPrimitive.Root
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      style={{ "--toggle-group-gap": spacing, ...style } as React.CSSProperties}
      className={clsx(styles.toggleGroup, className)}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ variant, size, spacing }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  );
}

/**
 * Item de um `ToggleGroup`. Usa o visual do `Toggle`; quando o grupo tem
 * `spacing={0}`, os itens ficam colados e só as pontas são arredondadas.
 *
 * @component
 * @param {ToggleGroupItemProps} props - Props do Radix `ToggleGroup.Item`.
 * @param {string} props.value - Valor do item.
 * @param {"default" | "outline"} [props.variant] - Sobrescreve a variante do grupo.
 * @param {"default" | "sm" | "lg"} [props.size] - Sobrescreve o tamanho do grupo.
 * @param {string} [props.className] - Classes adicionais.
 * @returns {React.ReactElement} O item do grupo.
 *
 * @example
 * <ToggleGroupItem value="bold" aria-label="Negrito">
 *   <BoldIcon />
 * </ToggleGroupItem>
 */
function ToggleGroupItem({
  className,
  children,
  variant,
  size,
  ...props
}: ToggleGroupItemProps) {
  const context = React.useContext(ToggleGroupContext);
  const itemVariant = variant || context.variant;
  const itemSize = size || context.size;

  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      data-variant={itemVariant}
      data-size={itemSize}
      data-spacing={context.spacing}
      className={toggleVariants({
        variant: itemVariant,
        size: itemSize,
        className: clsx(styles.item, className),
      })}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  );
}

export { ToggleGroup, ToggleGroupItem };
