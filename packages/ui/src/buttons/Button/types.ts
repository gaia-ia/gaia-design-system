import { buttonSizeClasses, buttonVariantClasses } from "./constants";

export type ButtonVariant = keyof typeof buttonVariantClasses;
export type ButtonSize = keyof typeof buttonSizeClasses;

export type ButtonProps = React.ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
  /** Mostra um Spinner no lugar do texto, mantém a largura e ignora cliques. */
  loading?: boolean;
  className?: string;
};
