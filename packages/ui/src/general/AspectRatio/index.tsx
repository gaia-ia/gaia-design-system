import { AspectRatio as AspectRatioPrimitive } from "radix-ui";

import clsx from "../../utils/clsx";
import styles from "./styles.module.css";
import type { AspectRatioProps } from "./types";

/**
 * Keeps its content at a fixed width/height ratio. An `img` or `video`
 * child fills the box with `object-fit: cover` by default.
 *
 * @component
 * @param {AspectRatioProps} props - Props of Radix `AspectRatio.Root`.
 * @param {number} [props.ratio=1] - Width divided by height (e.g. `16 / 9`).
 * @param {string} [props.className] - Additional CSS class names.
 * @returns {JSX.Element} The ratio box.
 *
 * @example
 * <AspectRatio ratio={16 / 9}>
 *   <img src="/capa.jpg" alt="Capa" />
 * </AspectRatio>
 */
function AspectRatio({ className, ...props }: AspectRatioProps) {
  return (
    <AspectRatioPrimitive.Root
      data-slot="aspect-ratio"
      className={clsx(styles.aspectRatio, className)}
      {...props}
    />
  );
}

export { AspectRatio };
