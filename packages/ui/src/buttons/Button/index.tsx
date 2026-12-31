import { Slot } from "radix-ui";
import * as React from "react";

import { Spinner } from "../../general/Spinner";
import clsx from "../../utils/clsx";
import { buttonSizeClasses, buttonVariantClasses } from "./constants";
import styles from "./styles.module.css";
import { ButtonProps } from "./types";

/**
 * A versatile button component with multiple visual variants and sizes.
 * Supports render delegation via the `asChild` prop using Radix UI's `Slot`.
 *
 * @component
 * @param {ButtonProps} props - The button props.
 * @param {"default" | "outline" | "secondary" | "ghost" | "destructive" | "link"} [props.variant="default"] - The visual style variant of the button.
 * @param {"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"} [props.size="default"] - The size of the button.
 * @param {boolean} [props.asChild=false] - When true, delegates rendering to the child element via Radix `Slot`.
 * @param {boolean} [props.loading=false] - Shows a centered spinner, keeps the width and blocks clicks. With `asChild` only `aria-busy` is applied.
 * @param {string} [props.className] - Additional CSS class names to apply.
 * @returns {React.ReactElement} The rendered button element.
 *
 * @remarks
 * As in native HTML, a button inside a `<form>` submits it. Pass
 * `type="button"` for any other action.
 *
 * @example
 * <Button variant="default" size="sm">
 *   Click me
 * </Button>
 *
 * @example
 * <Button type="submit" loading={isSaving}>
 *   Salvar
 * </Button>
 *
 * @example
 * <Button variant="outline" asChild>
 *   <a href="/link">Navigate</a>
 * </Button>
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "default",
      size = "default",
      asChild = false,
      loading = false,
      onClick,
      children,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot.Root : "button";
    const showSpinner = loading && !asChild;

    return (
      <Comp
        ref={ref}
        data-slot="button"
        data-variant={variant}
        data-size={size}
        className={clsx(
          styles.button,
          buttonVariantClasses[variant],
          buttonSizeClasses[size],
          className,
        )}
        data-loading={showSpinner ? "" : undefined}
        aria-busy={loading || undefined}
        // `aria-disabled`, e não `disabled`: o foco continua no botão.
        aria-disabled={showSpinner || undefined}
        {...props}
        onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
          if (showSpinner) event.preventDefault();
          else onClick?.(event);
        }}
      >
        {showSpinner ? (
          <>
            {children}
            <Spinner className={styles.spinner} aria-hidden />
          </>
        ) : (
          children
        )}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button };
