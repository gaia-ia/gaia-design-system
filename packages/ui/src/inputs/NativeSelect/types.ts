import type * as React from "react";

export type NativeSelectSize = "default" | "sm";

export type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
  /** Altura do campo: `default` (36px) ou `sm` (32px). */
  size?: NativeSelectSize;
};

export type NativeSelectOptionProps = React.ComponentProps<"option">;

export type NativeSelectOptGroupProps = React.ComponentProps<"optgroup">;
