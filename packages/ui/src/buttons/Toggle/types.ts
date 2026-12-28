import type { Toggle as TogglePrimitive } from "radix-ui";
import type * as React from "react";

import { toggleSizeClasses, toggleVariantClasses } from "./constants";

export type ToggleVariant = keyof typeof toggleVariantClasses;
export type ToggleSize = keyof typeof toggleSizeClasses;

export type ToggleProps = React.ComponentProps<typeof TogglePrimitive.Root> & {
  variant?: ToggleVariant;
  size?: ToggleSize;
};
