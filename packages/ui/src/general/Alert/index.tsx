import clsx from "../../utils/clsx";
import styles from "./styles.module.css";
import type {
  AlertDescriptionProps,
  AlertProps,
  AlertTitleProps,
  AlertVariant,
} from "./types";

const alertVariantClasses: Record<AlertVariant, string> = {
  default: styles.variantDefault,
  destructive: styles.variantDestructive,
  success: styles.variantSuccess,
  warning: styles.variantWarning,
  info: styles.variantInfo,
};

/**
 * Displays a callout for user attention (`role="alert"`).
 *
 * An optional icon can be passed as the first child; title and description
 * align to the column next to it.
 *
 * @component
 * @param {AlertProps} props - Standard div props plus `variant`.
 * @param {"default" | "destructive" | "success" | "warning" | "info"} [props.variant="default"] - Visual style of the alert.
 * @param {string} [props.className] - Additional CSS class names.
 * @returns {JSX.Element} The alert container.
 *
 * @example
 * <Alert variant="destructive">
 *   <CircleAlertIcon />
 *   <AlertTitle>Erro</AlertTitle>
 *   <AlertDescription>Sua sessão expirou.</AlertDescription>
 * </Alert>
 */
function Alert({ className, variant = "default", ...props }: AlertProps) {
  return (
    <div
      data-slot="alert"
      data-variant={variant}
      role="alert"
      className={clsx(styles.alert, alertVariantClasses[variant], className)}
      {...props}
    />
  );
}

/**
 * Title of an `Alert`. Truncated to a single line.
 *
 * @component
 * @param {AlertTitleProps} props - Standard div props.
 * @returns {JSX.Element} The alert title.
 *
 * @example
 * <AlertTitle>Alterações salvas</AlertTitle>
 */
function AlertTitle({ className, ...props }: AlertTitleProps) {
  return (
    <div
      data-slot="alert-title"
      className={clsx(styles.alertTitle, className)}
      {...props}
    />
  );
}

/**
 * Body text of an `Alert`. Accepts paragraphs, lists and other content.
 *
 * @component
 * @param {AlertDescriptionProps} props - Standard div props.
 * @returns {JSX.Element} The alert description.
 *
 * @example
 * <AlertDescription>
 *   <p>Verifique os dados e tente de novo.</p>
 * </AlertDescription>
 */
function AlertDescription({ className, ...props }: AlertDescriptionProps) {
  return (
    <div
      data-slot="alert-description"
      className={clsx(styles.alertDescription, className)}
      {...props}
    />
  );
}

export { Alert, AlertDescription, AlertTitle };
