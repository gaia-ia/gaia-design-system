import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { Select as SelectPrimitive } from "radix-ui";
import { useState } from "react";

import { Body } from "../../typography/Body";
import clsx from "../../utils/clsx";
import { usePortalContainer } from "../../utils/portalContainer";
import styles from "./styles.module.css";
import type {
  SelectContentProps,
  SelectFieldProps,
  SelectGroupProps,
  SelectItemProps,
  SelectLabelProps,
  SelectProps,
  SelectRootProps,
  SelectScrollDownButtonProps,
  SelectScrollUpButtonProps,
  SelectSeparatorProps,
  SelectTriggerProps,
  SelectValueProps,
} from "./types";

/**
 * Select com duas APIs:
 *
 * - **Composta (shadcn):** sem `options`, `Select` é o `Root` do Radix e recebe
 *   `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`… como filhos.
 * - **Campo (legado):** com `options`, renderiza rótulo, dica, erro e a lista.
 *
 * @component
 * @param {SelectProps} props - Props do `Root` do Radix ou, com `options`, do campo.
 * @returns {JSX.Element} O select.
 *
 * @example
 * // Composta
 * <Select value={fruta} onValueChange={setFruta}>
 *   <SelectTrigger aria-label="Fruta">
 *     <SelectValue placeholder="Escolha uma fruta" />
 *   </SelectTrigger>
 *   <SelectContent>
 *     <SelectItem value="maca">Maçã</SelectItem>
 *     <SelectItem value="banana">Banana</SelectItem>
 *   </SelectContent>
 * </Select>
 *
 * @example
 * // Campo (legado)
 * <Select
 *   id="status"
 *   label="Status"
 *   value={status}
 *   onChange={setStatus}
 *   options={[
 *     { value: "active", label: "Ativo" },
 *     { value: "inactive", label: "Inativo" },
 *   ]}
 *   required
 * />
 */
export const Select: React.FC<SelectProps> = (props) => {
  if (props.options) return <SelectField {...props} />;

  return (
    <SelectPrimitive.Root data-slot="select" {...(props as SelectRootProps)} />
  );
};

Select.displayName = "Select";

/**
 * Agrupa itens do `SelectContent`, normalmente com um `SelectLabel`.
 *
 * @component
 * @param {SelectGroupProps} props - Props do `Group` do Radix.
 * @returns {JSX.Element} O grupo.
 *
 * @example
 * <SelectGroup>
 *   <SelectLabel>Frutas</SelectLabel>
 *   <SelectItem value="maca">Maçã</SelectItem>
 * </SelectGroup>
 */
export const SelectGroup: React.FC<SelectGroupProps> = (props) => {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />;
};

SelectGroup.displayName = "SelectGroup";

/**
 * Mostra o valor escolhido dentro do `SelectTrigger` (ou o `placeholder`).
 *
 * @component
 * @param {SelectValueProps} props - Props do `Value` do Radix.
 * @returns {JSX.Element} O valor.
 *
 * @example
 * <SelectValue placeholder="Escolha" />
 */
export const SelectValue: React.FC<SelectValueProps> = (props) => {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />;
};

SelectValue.displayName = "SelectValue";

/**
 * Botão que abre o select, com a aparência de campo do shadcn.
 *
 * @component
 * @param {SelectTriggerProps} props - Props do `Trigger` do Radix.
 * @param {"sm" | "default"} [props.size="default"] - Altura do campo.
 * @returns {JSX.Element} O gatilho.
 *
 * @example
 * <SelectTrigger size="sm" aria-label="Ordenar">
 *   <SelectValue placeholder="Ordenar por" />
 * </SelectTrigger>
 */
export const SelectTrigger: React.FC<SelectTriggerProps> = ({
  className,
  size = "default",
  children,
  ...props
}) => {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={clsx(styles.trigger, className)}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDownIcon className={styles.triggerIcon} />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
};

SelectTrigger.displayName = "SelectTrigger";

/**
 * Lista flutuante de opções. Renderiza num portal (respeita o
 * `PortalContainerProvider`).
 *
 * @component
 * @param {SelectContentProps} props - Props do `Content` do Radix.
 * @param {"popper" | "item-aligned"} [props.position="popper"] - Posicionamento da lista.
 * @returns {JSX.Element} O conteúdo.
 *
 * @example
 * <SelectContent>
 *   <SelectItem value="a">A</SelectItem>
 * </SelectContent>
 */
export const SelectContent: React.FC<SelectContentProps> = ({
  className,
  children,
  position = "popper",
  ...props
}) => {
  const container = usePortalContainer();

  return (
    <SelectPrimitive.Portal container={container ?? undefined}>
      <SelectPrimitive.Content
        data-slot="select-content"
        className={clsx(styles.content, className)}
        position={position}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport className={styles.viewport}>
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
};

SelectContent.displayName = "SelectContent";

/**
 * Título de um `SelectGroup`.
 *
 * @component
 * @param {SelectLabelProps} props - Props do `Label` do Radix.
 * @returns {JSX.Element} O rótulo.
 *
 * @example
 * <SelectLabel>Frutas</SelectLabel>
 */
export const SelectLabel: React.FC<SelectLabelProps> = ({
  className,
  ...props
}) => {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={clsx(styles.label, className)}
      {...props}
    />
  );
};

SelectLabel.displayName = "SelectLabel";

/**
 * Opção do select, com marca de seleção à direita.
 *
 * @component
 * @param {SelectItemProps} props - Props do `Item` do Radix (`value` obrigatório).
 * @returns {JSX.Element} O item.
 *
 * @example
 * <SelectItem value="maca">Maçã</SelectItem>
 */
export const SelectItem: React.FC<SelectItemProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={clsx(styles.item, className)}
      {...props}
    >
      <span className={styles.itemIndicator}>
        <SelectPrimitive.ItemIndicator>
          <CheckIcon />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
};

SelectItem.displayName = "SelectItem";

/**
 * Linha divisória entre grupos de opções.
 *
 * @component
 * @param {SelectSeparatorProps} props - Props do `Separator` do Radix.
 * @returns {JSX.Element} O separador.
 *
 * @example
 * <SelectSeparator />
 */
export const SelectSeparator: React.FC<SelectSeparatorProps> = ({
  className,
  ...props
}) => {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={clsx(styles.separator, className)}
      {...props}
    />
  );
};

SelectSeparator.displayName = "SelectSeparator";

/**
 * Seta de rolagem para cima, quando a lista não cabe.
 *
 * @component
 * @param {SelectScrollUpButtonProps} props - Props do `ScrollUpButton` do Radix.
 * @returns {JSX.Element} O botão de rolagem.
 *
 * @example
 * <SelectScrollUpButton />
 */
export const SelectScrollUpButton: React.FC<SelectScrollUpButtonProps> = ({
  className,
  ...props
}) => {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={clsx(styles.scrollButton, className)}
      {...props}
    >
      <ChevronUpIcon />
    </SelectPrimitive.ScrollUpButton>
  );
};

SelectScrollUpButton.displayName = "SelectScrollUpButton";

/**
 * Seta de rolagem para baixo, quando a lista não cabe.
 *
 * @component
 * @param {SelectScrollDownButtonProps} props - Props do `ScrollDownButton` do Radix.
 * @returns {JSX.Element} O botão de rolagem.
 *
 * @example
 * <SelectScrollDownButton />
 */
export const SelectScrollDownButton: React.FC<SelectScrollDownButtonProps> = ({
  className,
  ...props
}) => {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={clsx(styles.scrollButton, className)}
      {...props}
    >
      <ChevronDownIcon />
    </SelectPrimitive.ScrollDownButton>
  );
};

SelectScrollDownButton.displayName = "SelectScrollDownButton";

/**
 * API de campo (legado) do `Select`: rótulo, dica, erro e `options`.
 * Mantém a estrutura `[data-input-container] > button` das versões anteriores.
 */
const SelectField: React.FC<SelectFieldProps> = ({
  label,
  id,
  error,
  hint,
  placeholder,
  options,
  value,
  onChange,
  disabled = false,
  required = false,
  className,
}) => {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  // O Radix só conhece strings. `value === undefined` faria o Radix voltar ao
  // próprio estado e manter a última escolha depois de um reset do pai; por
  // isso o valor não controlado fica aqui e volta a "" (placeholder) quando
  // `value` volta a undefined.
  const [uncontrolledValue, setUncontrolledValue] = useState("");
  const [prevValue, setPrevValue] = useState(value);
  if (value !== prevValue) {
    setPrevValue(value);
    if (value === undefined) setUncontrolledValue("");
  }
  const selectValue = value === undefined ? uncontrolledValue : String(value);

  const handleValueChange = (selectedValue: string) => {
    setUncontrolledValue(selectedValue);
    if (onChange) {
      // Devolve o valor original da opção (número continua número).
      const option = options.find(
        (item) => String(item.value) === selectedValue,
      );
      onChange(option ? option.value : selectedValue);
    }
  };

  return (
    <div className={clsx(styles.container, className)}>
      {label && (
        <Body
          as="label"
          htmlFor={id}
          className={styles.fieldLabel}
          variant="label"
        >
          {label}
          {required && (
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          )}
        </Body>
      )}
      <div className={styles.input_container_wrapper}>
        <div className={styles.input_container} data-input-container>
          <SelectPrimitive.Root
            value={selectValue}
            onValueChange={handleValueChange}
            disabled={disabled}
            required={required}
          >
            <SelectPrimitive.Trigger
              id={id}
              data-slot="select-trigger"
              className={styles.select_trigger}
              aria-invalid={!!error || undefined}
              aria-describedby={describedBy}
            >
              <SelectValue placeholder={placeholder || "Selecione uma opção"} />
              <SelectPrimitive.Icon className={styles.arrow}>
                <ChevronDownIcon size={16} />
              </SelectPrimitive.Icon>
            </SelectPrimitive.Trigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem
                  key={option.value}
                  value={String(option.value)}
                  disabled={option.disabled}
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </SelectPrimitive.Root>
        </div>
        {hint && (
          <Body variant="caption" className={styles.hint} id={hintId}>
            {hint}
          </Body>
        )}
        {error && (
          <Body
            variant="caption"
            className={styles.error}
            id={errorId}
            role="alert"
          >
            {error}
          </Body>
        )}
      </div>
    </div>
  );
};

SelectField.displayName = "SelectField";
