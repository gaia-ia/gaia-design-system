import { Progress as ProgressPrimitive } from "radix-ui";
import * as React from "react";

import clsx from "../../utils/clsx";
import styles from "./styles.module.css";
import type { ProgressBarProps, ProgressProps } from "./types";

/**
 * Barra de progresso no padrão shadcn (Radix Progress).
 *
 * @component
 * @param {ProgressProps} props - Props do Radix `Progress.Root`.
 * @param {number | null} [props.value] - Valor atual, de 0 a `max`.
 * @param {number} [props.max=100] - Valor máximo.
 * @param {string} [props.aria-label] - Nome da barra para leitores de tela. Obrigatório, salvo com `aria-labelledby`.
 * @param {string} [props.className] - Classes extras do trilho.
 * @returns {React.ReactElement} O trilho com o indicador.
 *
 * @example
 * <Progress aria-label="Envio do arquivo" value={60} />
 */
function Progress({ className, value, max = 100, ...props }: ProgressProps) {
  // Sem valor, o Radix marca `data-state="indeterminate"` e o CSS anima.
  const isIndeterminate = value === undefined || value === null;
  const percentage = max > 0 && !isIndeterminate ? (value / max) * 100 : 0;

  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={clsx(styles.progress, className)}
      value={value}
      max={max}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={styles.indicator}
        style={
          isIndeterminate
            ? undefined
            : { transform: `translateX(-${100 - percentage}%)` }
        }
      />
    </ProgressPrimitive.Root>
  );
}

/**
 * Barra de progresso por etapas (ex.: onboarding, fluxo em passos).
 * Usa o `Progress` com `value={currentStep}` e `max={size}`.
 *
 * @component
 * @param {ProgressBarProps} props - Props do `ProgressBar`.
 * @param {number} props.size - Total de etapas.
 * @param {number} [props.currentStep=1] - Etapa atual.
 * @param {string} [props.color] - Cor do preenchimento. Padrão: `var(--primary)`; uma cor própria precisa de 3:1 sobre o trilho (WCAG 1.4.11).
 * @param {string} [props.aria-label] - Nome da barra para leitores de tela. Obrigatório, salvo com `aria-labelledby`.
 * @param {string} [props.className] - Classes extras do trilho.
 * @returns {React.ReactElement} A barra de progresso.
 *
 * @example
 * <ProgressBar aria-label="Etapas do cadastro" size={5} currentStep={3} />
 */
function ProgressBar({
  size,
  currentStep = 1,
  color,
  style,
  ...props
}: ProgressBarProps) {
  return (
    <Progress
      value={
        currentStep === null ? null : Math.min(Math.max(currentStep, 0), size)
      }
      max={size}
      style={
        color
          ? ({ ...style, "--progress-color": color } as React.CSSProperties)
          : style
      }
      {...props}
    />
  );
}

ProgressBar.displayName = "ProgressBar";

export { Progress, ProgressBar };
