import clsx from "../../utils/clsx";
import styles from "./styles.module.css";

export const toggleVariantClasses = {
  default: styles.variantDefault,
  outline: styles.variantOutline,
} as const;

export const toggleSizeClasses = {
  default: styles.sizeDefault,
  sm: styles.sizeSm,
  lg: styles.sizeLg,
} as const;

/**
 * Monta as classes do Toggle (equivalente ao `toggleVariants` do shadcn).
 * Útil para dar o visual do Toggle a outro elemento, como faz o ToggleGroup.
 *
 * @param {object} [options] - Variante, tamanho e classes extras.
 * @param {"default" | "outline"} [options.variant="default"] - Estilo visual.
 * @param {"default" | "sm" | "lg"} [options.size="default"] - Tamanho.
 * @param {string} [options.className] - Classes adicionais.
 * @returns {string} A lista de classes.
 *
 * @example
 * <button className={toggleVariants({ variant: "outline", size: "sm" })} />
 */
export function toggleVariants({
  variant = "default",
  size = "default",
  className,
}: {
  variant?: keyof typeof toggleVariantClasses | null;
  size?: keyof typeof toggleSizeClasses | null;
  className?: string;
} = {}): string {
  return clsx(
    styles.toggle,
    toggleVariantClasses[variant ?? "default"],
    toggleSizeClasses[size ?? "default"],
    className,
  );
}
