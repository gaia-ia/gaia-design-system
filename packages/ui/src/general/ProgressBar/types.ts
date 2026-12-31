import { Progress as ProgressPrimitive } from "radix-ui";

/**
 * Props do `Progress` (API do shadcn): `value` de 0 a `max` (padrão 100).
 * Passe `aria-label` ou `aria-labelledby`: sem nome, o leitor de tela só diz o número.
 */
export type ProgressProps = React.ComponentProps<typeof ProgressPrimitive.Root>;

/**
 * Props do `ProgressBar`: progresso por etapas (`currentStep` de `size`).
 * Passe `aria-label` ou `aria-labelledby`.
 */
export type ProgressBarProps = {
  size: number;
  /** Passo atual. `null` mostra uma espera sem previsão. */
  currentStep?: number | null;
  /** Cor do preenchimento. Padrão: `var(--primary)`. */
  color?: string;
  className?: string;
} & Omit<ProgressProps, "color" | "children" | "value" | "max">;
