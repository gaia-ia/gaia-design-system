import { CheckIcon, ChevronsUpDownIcon, XIcon } from "lucide-react";
import { useId, useState } from "react";

import { Badge } from "../../general/Badge";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../../general/Command";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverTrigger,
} from "../../general/Popover";
import { Body } from "../../typography/Body";
import clsx from "../../utils/clsx";
import styles from "./styles.module.css";
import { MulticheckProps } from "./types";

/**
 * Campo de seleção múltipla com busca. O que foi escolhido aparece como
 * etiquetas removíveis dentro do campo.
 *
 * O campo é um botão que abre a lista; os X das etiquetas ficam ao lado dele, e
 * não dentro, para cada um ser um controle próprio no teclado e no leitor de
 * tela.
 *
 * @component
 * @param {MulticheckProps} props - Ver `MulticheckProps`.
 * @returns {React.ReactElement} O campo com a lista.
 *
 * @example
 * const [times, setTimes] = useState<string[]>([]);
 *
 * <Multicheck
 *   id="times"
 *   label="Times"
 *   options={[
 *     { value: "design", label: "Design" },
 *     { value: "suporte", label: "Suporte" },
 *   ]}
 *   value={times}
 *   onValueChange={setTimes}
 *   maxSelectedItems={3}
 * />
 */
const Multicheck: React.FC<MulticheckProps> = ({
  id,
  value,
  onValueChange,
  selectedValues: selectedValuesProp,
  setSelectedValues,
  maxShownItems = 8,
  maxSelectedItems,
  label,
  error,
  hint,
  required = false,
  disabled = false,
  options,
  searchPlaceholder = "Buscar…",
  selectPlaceholder = "Selecione opções",
  showLessText = "Mostrar menos",
  moreText = "mais",
  noOptionFoundText = "Nenhuma opção encontrada",
  maxReachedText = `Máximo de ${maxSelectedItems}`,
  removeLabel = "Remover",
  className,
}) => {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const baseId = useId();
  const labelId = `${baseId}-label`;
  const summaryId = `${baseId}-summary`;
  const contentId = `${baseId}-content`;
  const hintId = hint ? `${baseId}-hint` : undefined;
  const errorId = error ? `${baseId}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  const selectedValues = value ?? selectedValuesProp ?? [];
  const isFull =
    maxSelectedItems !== undefined && selectedValues.length >= maxSelectedItems;

  const commit = (next: string[]) => {
    setSelectedValues?.(next);
    onValueChange?.(next);
  };

  const removeSelection = (item: string) =>
    commit(selectedValues.filter((v) => v !== item));

  const toggleSelection = (item: string) => {
    if (selectedValues.includes(item)) removeSelection(item);
    else if (!isFull) commit([...selectedValues, item]);
  };

  const visibleItems = expanded
    ? selectedValues
    : selectedValues.slice(0, maxShownItems);
  const hiddenCount = selectedValues.length - visibleItems.length;

  const selectedLabels = selectedValues
    .map((val) => options.find((o) => o.value === val)?.label)
    .filter(Boolean)
    .join(", ");

  return (
    <div className={clsx(styles.wrapper, className)}>
      {label && (
        <Body
          id={labelId}
          htmlFor={id}
          as="label"
          variant="label"
          className={styles.label}
        >
          {label}
          {required && (
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          )}
        </Body>
      )}

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverAnchor asChild>
          <div className={styles.field} data-slot="multicheck">
            {/* Cobre o campo inteiro; as etiquetas são desenhadas por cima. */}
            <PopoverTrigger
              id={id}
              role="combobox"
              disabled={disabled}
              aria-haspopup="listbox"
              aria-controls={contentId}
              aria-labelledby={label ? `${labelId} ${summaryId}` : summaryId}
              aria-describedby={describedBy}
              aria-required={required || undefined}
              aria-invalid={!!error || undefined}
              onKeyDown={(event) => {
                if (event.key !== "ArrowDown") return;
                event.preventDefault();
                setOpen(true);
              }}
              data-slot="multicheck-trigger"
              className={styles.trigger}
            >
              <span id={summaryId} className={styles.srOnly}>
                {selectedLabels || selectPlaceholder}
              </span>
            </PopoverTrigger>
            <div className={styles.values}>
              {selectedValues.length === 0 && (
                <span className={styles.placeholder} aria-hidden="true">
                  {selectPlaceholder}
                </span>
              )}
              {visibleItems.map((val) => {
                const option = options.find((o) => o.value === val);
                if (!option) return null;

                return (
                  <Badge key={val} className={styles.badge}>
                    <span className={styles.badgeLabel} aria-hidden="true">
                      {option.label}
                    </span>
                    {!disabled && (
                      <button
                        type="button"
                        className={styles.badgeRemoveBtn}
                        aria-label={`${removeLabel} ${option.label}`}
                        onClick={() => removeSelection(val)}
                      >
                        <XIcon
                          className={styles.badgeRemoveIcon}
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </Badge>
                );
              })}
              {(hiddenCount > 0 || expanded) && (
                <Badge variant="outline" className={styles.badge} asChild>
                  <button
                    type="button"
                    className={styles.badgeToggle}
                    aria-expanded={expanded}
                    onClick={() => setExpanded((prev) => !prev)}
                  >
                    {expanded ? showLessText : `+${hiddenCount} ${moreText}`}
                  </button>
                </Badge>
              )}
            </div>
            <ChevronsUpDownIcon
              className={styles.chevron}
              size={16}
              aria-hidden="true"
            />
          </div>
        </PopoverAnchor>

        <PopoverContent
          id={contentId}
          className={styles.popoverContent}
          data-combobox-popper
          onWheelCapture={(e) => e.stopPropagation()}
          onTouchMoveCapture={(e) => e.stopPropagation()}
        >
          <Command>
            <CommandInput placeholder={searchPlaceholder} />
            <CommandList>
              <CommandEmpty>{noOptionFoundText}</CommandEmpty>
              <CommandGroup>
                {options.map((option) => {
                  const isSelected = selectedValues.includes(option.value);
                  return (
                    <CommandItem
                      key={option.value}
                      value={option.value}
                      // A busca do cmdk usa `value` + `keywords`: inclui o rótulo
                      // visível para que digitar o texto exibido encontre a opção.
                      keywords={[option.label]}
                      disabled={isFull && !isSelected}
                      // `aria-selected` do cmdk indica o destaque; a seleção real
                      // fica em `aria-checked` (suportado em role="option").
                      aria-checked={isSelected}
                      onSelect={() => toggleSelection(option.value)}
                    >
                      <span className={styles.itemLabel}>{option.label}</span>
                      {isSelected && (
                        <CheckIcon
                          size={16}
                          className={styles.itemCheck}
                          aria-hidden="true"
                        />
                      )}
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </CommandList>
            {/* Sempre no DOM, para o leitor de tela anunciar quando encher. */}
            <div role="status" className={styles.limit}>
              {isFull && maxReachedText}
            </div>
          </Command>
        </PopoverContent>
      </Popover>
      {hint && (
        <Body id={hintId} variant="caption" className={styles.hint}>
          {hint}
        </Body>
      )}
      {error && (
        <Body
          id={errorId}
          variant="caption"
          className={styles.error}
          role="alert"
        >
          {error}
        </Body>
      )}
    </div>
  );
};

export { Multicheck };
