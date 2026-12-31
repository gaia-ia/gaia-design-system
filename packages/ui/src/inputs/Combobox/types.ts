export interface ComboboxOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

export interface ComboboxOptionGroup {
  group: string;
  options: ComboboxOption[];
}

export interface ComboboxProps {
  label?: string;
  id: string;
  error?: string;
  hint?: string;
  placeholder?: string;
  /** Texto do campo com a lista aberta. Sem ele, vale o `placeholder`. */
  searchPlaceholder?: string;
  emptyText?: string;
  options: ComboboxOption[] | ComboboxOptionGroup[];
  value?: string | number | null;
  onChange?: (value: string | number | null) => void;
  /** Igual ao `onChange`, com o nome usado no resto da biblioteca. */
  onValueChange?: (value: string | number | null) => void;
  disabled?: boolean;
  required?: boolean;
  clearable?: boolean;
  /** Nome acessível do botão de limpar. Padrão: "Limpar seleção". */
  clearLabel?: string;
  className?: string;
  /** Accessible name for the input when there is no visible `label`. */
  "aria-label"?: string;
}

export interface ComboboxMultiProps
  extends Omit<
    ComboboxProps,
    "value" | "onChange" | "onValueChange" | "clearable" | "clearLabel"
  > {
  value?: (string | number)[];
  onChange?: (value: (string | number)[]) => void;
  /** Igual ao `onChange`, com o nome usado no resto da biblioteca. */
  onValueChange?: (value: (string | number)[]) => void;
  /** Início do nome acessível do X de cada item. Padrão: "Remover". */
  removeLabel?: string;
}
