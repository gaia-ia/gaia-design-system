import { Label as LabelPrimitive } from "radix-ui";

import clsx from "../../utils/clsx";
import styles from "./styles.module.css";
import type { LabelProps } from "./types";

/**
 * Accessible label for a form control (Radix `Label`).
 *
 * Dims itself when the associated control is disabled: a control inside the
 * label, right before or right after it, or an ancestor with
 * `data-disabled="true"`.
 *
 * @component
 * @param {LabelProps} props - Props of Radix `Label.Root` (a `label` element).
 * @param {string} [props.htmlFor] - Id of the labelled control.
 * @param {string} [props.className] - Additional CSS class names.
 * @returns {JSX.Element} The label.
 *
 * @example
 * <Label htmlFor="email">E-mail</Label>
 * <Input id="email" type="email" />
 */
function Label({ className, ...props }: LabelProps) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={clsx(styles.label, className)}
      {...props}
    />
  );
}

export { Label };
