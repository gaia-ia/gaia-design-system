import { RadioGroup as RadioGroupPrimitive, Separator, Slot } from "radix-ui";

import clsx from "../../utils/clsx";
import styles from "./styles.module.css";
import type {
  ButtonGroupItemProps,
  ButtonGroupProps,
  ButtonGroupRootProps,
  ButtonGroupSeparatorProps,
  ButtonGroupTextProps,
} from "./types";

/**
 * Agrupa botões, campos e selects lado a lado, juntando as bordas, como o
 * `ButtonGroup` do shadcn/ui.
 *
 * @component
 * @param {ButtonGroupProps} props - Props de uma `div`.
 * @param {"horizontal" | "vertical"} [props.orientation="horizontal"] - Direção do grupo.
 * @returns {JSX.Element} Um `div` com `role="group"`.
 *
 * @example
 * <ButtonGroup aria-label="Formatação">
 *   <Button variant="outline">Negrito</Button>
 *   <Button variant="outline">Itálico</Button>
 * </ButtonGroup>
 */
export const ButtonGroup: React.FC<ButtonGroupProps> = ({
  className,
  orientation = "horizontal",
  ...props
}) => {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={clsx(styles.group, className)}
      {...props}
    />
  );
};

ButtonGroup.displayName = "ButtonGroup";

/**
 * Texto ou rótulo dentro de um `ButtonGroup` (ex.: prefixo de um campo).
 *
 * @component
 * @param {ButtonGroupTextProps} props - Props de uma `div`.
 * @param {boolean} [props.asChild=false] - Renderiza o filho como raiz via Radix `Slot`.
 * @returns {JSX.Element} O bloco de texto.
 *
 * @example
 * <ButtonGroup>
 *   <ButtonGroupText>https://</ButtonGroupText>
 *   <Input placeholder="site.com" />
 * </ButtonGroup>
 */
export const ButtonGroupText: React.FC<ButtonGroupTextProps> = ({
  className,
  asChild = false,
  ...props
}) => {
  const Comp = asChild ? Slot.Root : "div";

  return (
    <Comp
      data-slot="button-group-text"
      className={clsx(styles.text, className)}
      {...props}
    />
  );
};

ButtonGroupText.displayName = "ButtonGroupText";

/**
 * Linha divisória entre itens de um `ButtonGroup`.
 *
 * @component
 * @param {ButtonGroupSeparatorProps} props - Props do `Separator` do Radix.
 * @param {"horizontal" | "vertical"} [props.orientation="vertical"] - Direção da linha.
 * @returns {JSX.Element} O separador.
 *
 * @example
 * <ButtonGroup>
 *   <Button variant="secondary">Copiar</Button>
 *   <ButtonGroupSeparator />
 *   <Button variant="secondary">Colar</Button>
 * </ButtonGroup>
 */
export const ButtonGroupSeparator: React.FC<ButtonGroupSeparatorProps> = ({
  className,
  orientation = "vertical",
  ...props
}) => {
  return (
    <Separator.Root
      data-slot="button-group-separator"
      orientation={orientation}
      className={clsx(styles.separator, className)}
      {...props}
    />
  );
};

ButtonGroupSeparator.displayName = "ButtonGroupSeparator";

/**
 * Grupo de opções exclusivas com cara de botão (radio group do Radix).
 *
 * @deprecated Use `ButtonGroup` com `Button`, ou um `ToggleGroup`.
 *
 * @component
 * @param {ButtonGroupRootProps} props - Props do `RadioGroup.Root` do Radix (`value`, `onValueChange`…).
 * @returns {JSX.Element} O radio group.
 *
 * @example
 * <ButtonGroupRoot value={selected} onValueChange={setSelected}>
 *   <ButtonGroupItem value="1">Um</ButtonGroupItem>
 *   <ButtonGroupItem value="2">Dois</ButtonGroupItem>
 * </ButtonGroupRoot>
 */
export const ButtonGroupRoot: React.FC<ButtonGroupRootProps> = ({
  className,
  ...props
}) => {
  return (
    <RadioGroupPrimitive.Root
      data-slot="button-group-root"
      className={clsx(styles.root, className)}
      {...props}
    />
  );
};

ButtonGroupRoot.displayName = "ButtonGroupRoot";

/**
 * Opção de um `ButtonGroupRoot`.
 *
 * @deprecated Use `ButtonGroup` com `Button`, ou um `ToggleGroup`.
 *
 * @component
 * @param {ButtonGroupItemProps} props - Props do `RadioGroup.Item` do Radix (`value`, `disabled`…).
 * @returns {JSX.Element} A opção.
 *
 * @example
 * <ButtonGroupItem value="maca">Maçã</ButtonGroupItem>
 */
export const ButtonGroupItem: React.FC<ButtonGroupItemProps> = ({
  className,
  ...props
}) => {
  return (
    <RadioGroupPrimitive.Item
      data-slot="button-group-item"
      className={clsx(styles.item, className)}
      {...props}
    />
  );
};

ButtonGroupItem.displayName = "ButtonGroupItem";
