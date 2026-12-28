import { Progress as ProgressPrimitive } from "radix-ui";

/** Props do `Progress` (API do shadcn): `value` de 0 a `max` (padrão 100). */
export type ProgressProps = React.ComponentProps<typeof ProgressPrimitive.Root>;

/** Props do `ProgressBar`: progresso por etapas (`currentStep` de `size`). */
export type ProgressBarProps = {
  size: number;
  currentStep?: number;
  /** Cor do preenchimento. Padrão: `var(--primary)`. */
  color?: string;
  className?: string;
} & Omit<ProgressProps, "color" | "children" | "value" | "max">;
