import clsx from "../../utils/clsx";
import styles from "./styles.module.css";
import type { KbdGroupProps, KbdProps } from "./types";

/**
 * Displays a keyboard key or shortcut. Accepts text or a small icon.
 * Inside a tooltip it switches to the inverted surface colors.
 *
 * @component
 * @param {KbdProps} props - Standard kbd props.
 * @param {string} [props.className] - Additional CSS class names.
 * @returns {JSX.Element} The key.
 *
 * @example
 * <Kbd>Esc</Kbd>
 */
function Kbd({ className, ...props }: KbdProps) {
  return (
    <kbd data-slot="kbd" className={clsx(styles.kbd, className)} {...props} />
  );
}

/**
 * Groups several `Kbd` into one shortcut.
 *
 * @component
 * @param {KbdGroupProps} props - Standard kbd props.
 * @param {string} [props.className] - Additional CSS class names.
 * @returns {JSX.Element} The key group.
 *
 * @example
 * <KbdGroup>
 *   <Kbd>Ctrl</Kbd>
 *   <span>+</span>
 *   <Kbd>K</Kbd>
 * </KbdGroup>
 */
function KbdGroup({ className, ...props }: KbdGroupProps) {
  return (
    <kbd
      data-slot="kbd-group"
      className={clsx(styles.kbdGroup, className)}
      {...props}
    />
  );
}

export { Kbd, KbdGroup };
