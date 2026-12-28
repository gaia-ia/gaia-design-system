import type * as React from "react";

import type { ButtonProps } from "../../buttons/Button/types";

export type InputGroupProps = React.ComponentProps<"div">;

export type InputGroupAddonAlign =
  | "inline-start"
  | "inline-end"
  | "block-start"
  | "block-end";

export type InputGroupAddonProps = React.ComponentProps<"div"> & {
  /** Posição do complemento: nas laterais (inline) ou acima/abaixo (block). */
  align?: InputGroupAddonAlign;
};

export type InputGroupButtonSize = "xs" | "sm" | "icon-xs" | "icon-sm";

export type InputGroupButtonProps = Omit<ButtonProps, "size"> & {
  size?: InputGroupButtonSize;
};

export type InputGroupTextProps = React.ComponentProps<"span">;

export type InputGroupInputProps = React.ComponentProps<"input">;

export type InputGroupTextareaProps = React.ComponentProps<"textarea">;
