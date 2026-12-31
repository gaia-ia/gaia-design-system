import { DateRange, Matcher } from "react-day-picker";

type PropsBase = {
  /** Idioma do calendário e formato da data. Padrão: "pt". */
  language?: "en" | "es" | "pt" | string;
  /**
   * `true` desliga o campo. Também aceita dias bloqueados, por
   * compatibilidade; prefira `disabledDates` para isso.
   */
  disabled?: Matcher | boolean | Matcher[];
  /** Dias que não podem ser escolhidos. */
  disabledDates?: Matcher | Matcher[];
  label?: string;
  hint?: string;
  placeholder?: string;
  error?: string;
  required?: boolean;
  /** Mostra um X para apagar a data. */
  clearable?: boolean;
  /** Nome acessível do X. Padrão: "Limpar data", no idioma do campo. */
  clearLabel?: string;
  id: string;
  className?: string;
};

type PropsValue<Value> = {
  value?: Value;
  onValueChange?: (value: Value | undefined) => void;
  /** Nome antigo de `value`; continua funcionando. */
  date?: Value;
  /** Nome antigo de `onValueChange`; continua funcionando. */
  setDate?: React.Dispatch<React.SetStateAction<Value | undefined>>;
};

interface PropsModeSingle extends PropsBase, PropsValue<Date> {
  mode: "single";
}

interface PropsModeRange extends PropsBase, PropsValue<DateRange> {
  mode: "range";
}

export type DatePickerProps = PropsModeSingle | PropsModeRange;
