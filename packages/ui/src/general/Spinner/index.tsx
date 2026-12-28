import { Loader2Icon } from "lucide-react";

import clsx from "../../utils/clsx";
import styles from "./styles.module.css";
import type { SpinnerProps } from "./types";

/**
 * Loading indicator: a spinning `Loader2` icon with `role="status"`.
 * Takes the current text color; default 16px; resize with `style` or `className` (the `size` prop is overridden by CSS).
 *
 * @component
 * @param {SpinnerProps} props - Lucide icon props (SVG attributes, `strokeWidth`).
 * @param {string} [props["aria-label"]="Carregando"] - Accessible name announced by screen readers.
 * @param {string} [props.className] - Additional CSS class names.
 * @returns {JSX.Element} The spinner icon.
 *
 * @example
 * <Spinner />
 *
 * @example
 * <Button disabled>
 *   <Spinner data-icon="inline-start" />
 *   Salvando
 * </Button>
 */
function Spinner({ className, ...props }: SpinnerProps) {
  return (
    <Loader2Icon
      data-slot="spinner"
      role="status"
      aria-label="Carregando"
      className={clsx(styles.spinner, className)}
      {...props}
    />
  );
}

export { Spinner };
