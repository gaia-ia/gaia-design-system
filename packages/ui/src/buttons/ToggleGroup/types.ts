import type { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import type * as React from "react";

import type { ToggleSize, ToggleVariant } from "../Toggle/types";

export type ToggleGroupProps = React.ComponentProps<
  typeof ToggleGroupPrimitive.Root
> & {
  /** Variante aplicada a todos os itens. */
  variant?: ToggleVariant;
  /** Tamanho aplicado a todos os itens. */
  size?: ToggleSize;
  /** Espaço entre os itens, em passos de 0,25rem. `0` cola os itens. */
  spacing?: number;
};

export type ToggleGroupItemProps = React.ComponentProps<
  typeof ToggleGroupPrimitive.Item
> & {
  variant?: ToggleVariant;
  size?: ToggleSize;
};
