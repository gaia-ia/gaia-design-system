export interface CheckboxProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  value: string;
  /** Marcado em parte (ex.: "selecionar todos" com só alguns). */
  indeterminate?: boolean;
}
