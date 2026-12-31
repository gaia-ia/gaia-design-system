export type MulticheckProps = {
  /** Id do campo; o `label` aponta para ele. */
  id: string;
  /** Valores escolhidos. */
  value?: string[];
  /** Chamado com a lista nova a cada mudança. */
  onValueChange?: (value: string[]) => void;
  /** Nome antigo de `value`; continua funcionando. */
  selectedValues?: string[];
  /** Nome antigo de `onValueChange`; continua funcionando. */
  setSelectedValues?: React.Dispatch<React.SetStateAction<string[]>>;
  /** Quantas etiquetas aparecem antes do "+N mais". Padrão: 8. */
  maxShownItems?: number;
  label?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  disabled?: boolean;
  options: {
    value: string;
    label: string;
  }[];
  searchPlaceholder?: string;
  selectPlaceholder?: string;
  showLessText?: string;
  moreText?: string;
  noOptionFoundText?: string;
  /** Limite de escolhas. Ao chegar nele, as outras opções ficam desabilitadas. */
  maxSelectedItems?: number;
  /** Aviso na lista ao chegar no limite. Padrão: "Máximo de N". */
  maxReachedText?: string;
  /** Início do nome acessível do X de cada etiqueta. Padrão: "Remover". */
  removeLabel?: string;
  className?: string;
};
