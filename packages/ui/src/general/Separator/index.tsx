import { Separator as SeparatorPrimitive } from "radix-ui";

import clsx from "../../utils/clsx";
import styles from "./styles.module.css";
import type { SeparatorProps } from "./types";

/**
 * Visually or semantically separates content (Radix `Separator`).
 *
 * @component
 * @param {SeparatorProps} props - Props of Radix `Separator.Root`.
 * @param {"horizontal" | "vertical"} [props.orientation="horizontal"] - Axis of the line. A vertical separator takes the parent's height.
 * @param {boolean} [props.decorative=true] - When true it is purely visual (`role="none"`); set false to expose `role="separator"` to assistive technologies.
 * @param {string} [props.className] - Additional CSS class names.
 * @returns {JSX.Element} The separator line.
 *
 * @example
 * <Separator />
 *
 * @example
 * <div style={{ display: "flex", height: 20 }}>
 *   Blog <Separator orientation="vertical" /> Docs
 * </div>
 */
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: SeparatorProps) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={clsx(styles.separator, className)}
      {...props}
    />
  );
}

export { Separator };
