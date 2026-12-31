import type { Switch as SwitchPrimitive } from "radix-ui";

export type SwitchProps = React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default";
  /**
   * Visible text rendered as a `<label>` associated with the switch (accessible name).
   * When omitted, provide `aria-label` or `aria-labelledby` instead.
   */
  label?: React.ReactNode;
};
