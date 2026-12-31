import { format } from "date-fns";
import { CalendarDays, X } from "lucide-react";
import * as React from "react";
import { enUS, es, ptBR } from "react-day-picker/locale";

import { Button } from "../../buttons/Button";
import { Calendar } from "../../general/Calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../../general/Popover";
import { Body } from "../../typography/Body";
import clsx from "../../utils/clsx";
import styles from "./styles.module.css";
import { DatePickerProps } from "./types";

const LANGUAGES = {
  pt: {
    locale: ptBR,
    format: "dd/MM/yyyy",
    single: "Selecione uma data",
    range: "Selecione um período",
    clear: "Limpar data",
  },
  es: {
    locale: es,
    format: "dd/MM/yyyy",
    single: "Selecciona una fecha",
    range: "Selecciona un período",
    clear: "Borrar fecha",
  },
  en: {
    locale: enUS,
    format: "MM/dd/yyyy",
    single: "Select date",
    range: "Select range",
    clear: "Clear date",
  },
};

/**
 * Campo de data, para **um dia** (`mode="single"`) ou **um período**
 * (`mode="range"`). O calendário fecha ao escolher um dia; no período, fica
 * aberto para a segunda data.
 *
 * @component
 * @param {DatePickerProps} props - Ver `DatePickerProps`.
 * @returns {React.ReactElement} O campo com o calendário.
 *
 * @example
 * const [entrega, setEntrega] = useState<Date | undefined>();
 *
 * <DatePicker
 *   id="entrega"
 *   mode="single"
 *   label="Data de entrega"
 *   value={entrega}
 *   onValueChange={setEntrega}
 *   clearable
 * />
 *
 * @example
 * // Período, sem fins de semana
 * <DatePicker
 *   id="ferias"
 *   mode="range"
 *   label="Férias"
 *   value={periodo}
 *   onValueChange={setPeriodo}
 *   disabledDates={{ dayOfWeek: [0, 6] }}
 * />
 */
export const DatePicker: React.FC<DatePickerProps> = (props) => {
  const {
    language = "pt",
    disabled = false,
    disabledDates,
    mode,
    label,
    hint,
    error,
    className,
    required,
    clearable = false,
    id,
  } = props;
  const [open, setOpen] = React.useState(false);

  const texts = LANGUAGES[language as keyof typeof LANGUAGES] ?? LANGUAGES.en;
  const placeholder = props.placeholder ?? texts[mode];
  const clearLabel = props.clearLabel ?? texts.clear;
  const formatDate = (day: Date) => format(day, texts.format);

  const day = props.mode === "single" ? (props.value ?? props.date) : undefined;
  const range =
    props.mode === "range" ? (props.value ?? props.date) : undefined;

  const selectedText = day
    ? formatDate(day)
    : range?.from
      ? `${formatDate(range.from)} – ${range.to ? formatDate(range.to) : "…"}`
      : undefined;
  const showClear = clearable && !!selectedText && disabled !== true;

  // `true` desliga o campo; qualquer outro valor antigo de `disabled` são dias
  // bloqueados no calendário.
  const isDisabled = disabled === true;
  const blockedDays =
    disabledDates ?? (typeof disabled === "boolean" ? undefined : disabled);

  const clear = () => {
    props.setDate?.(undefined);
    props.onValueChange?.(undefined);
    // O botão de limpar some: o foco volta para o campo.
    document.getElementById(id)?.focus();
  };

  const labelId = `${id}-label`;
  const valueId = `${id}-value`;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={clsx(styles.container, className)}>
      {label && (
        <Body
          variant="label"
          className={styles.label}
          htmlFor={id}
          id={labelId}
          as="label"
        >
          {label}
          {required && (
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          )}
        </Body>
      )}
      <div className={styles.wrapper}>
        <Popover open={open} onOpenChange={setOpen}>
          <div
            className={styles.field}
            data-clearable={showClear ? "" : undefined}
          >
            <PopoverTrigger asChild>
              <Button
                id={id}
                type="button"
                variant="outline"
                className={styles.trigger}
                disabled={isDisabled}
                data-empty={!selectedText}
                // O <label for> substituiria o conteúdo do botão no nome
                // acessível; aria-labelledby inclui a data selecionada.
                aria-labelledby={label ? `${labelId} ${valueId}` : undefined}
                aria-describedby={describedBy}
                aria-invalid={!!error || undefined}
              >
                <Body
                  id={valueId}
                  className={clsx(
                    !selectedText && styles.placeholder,
                    styles.text,
                  )}
                >
                  {selectedText ?? placeholder}
                </Body>
                {!showClear && (
                  <CalendarDays className={styles.chevron} aria-hidden="true" />
                )}
              </Button>
            </PopoverTrigger>
            {showClear && (
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                className={styles.clear}
                aria-label={clearLabel}
                onClick={clear}
              >
                <X aria-hidden />
              </Button>
            )}
          </div>

          <PopoverContent className={styles.popoverContent} align="start">
            {props.mode === "single" ? (
              <Calendar
                mode="single"
                selected={day}
                onSelect={(next) => {
                  setOpen(false);
                  // Clicar de novo no dia escolhido o desmarcaria.
                  if (!next && required) return;
                  props.setDate?.(next);
                  props.onValueChange?.(next);
                }}
                defaultMonth={day}
                locale={texts.locale}
                disabled={blockedDays}
              />
            ) : (
              <Calendar
                mode="range"
                selected={range}
                onSelect={(next) => {
                  props.setDate?.(next);
                  props.onValueChange?.(next);
                }}
                defaultMonth={range?.from}
                locale={texts.locale}
                disabled={blockedDays}
              />
            )}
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
    </div>
  );
};
