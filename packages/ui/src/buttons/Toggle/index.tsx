import { Toggle as TogglePrimitive } from "radix-ui";
import * as React from "react";

import { toggleVariants } from "./constants";
import { ToggleProps } from "./types";

/**
 * Botão de dois estados (ligado/desligado), baseado no Radix Toggle.
 * Segue a API do `Toggle` do shadcn/ui.
 *
 * @component
 * @param {ToggleProps} props - Props do Radix `Toggle.Root` e as variantes.
 * @param {"default" | "outline"} [props.variant="default"] - Estilo visual.
 * @param {"default" | "sm" | "lg"} [props.size="default"] - Tamanho.
 * @param {boolean} [props.pressed] - Estado controlado.
 * @param {boolean} [props.defaultPressed] - Estado inicial (não controlado).
 * @param {(pressed: boolean) => void} [props.onPressedChange] - Chamado ao alternar.
 * @param {string} [props.className] - Classes adicionais.
 * @returns {React.ReactElement} O botão de alternância.
 *
 * @example
 * <Toggle aria-label="Negrito" variant="outline">
 *   <BoldIcon />
 * </Toggle>
 */
function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: ToggleProps) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      data-variant={variant}
      data-size={size}
      className={toggleVariants({ variant, size, className })}
      {...props}
    />
  );
}

export { Toggle, toggleVariants };
