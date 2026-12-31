import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react";
import * as React from "react";
import { toast, Toaster as Sonner } from "sonner";

import clsx from "../../utils/clsx";
import styles from "./styles.module.css";
import { ToasterProps } from "./types";

// Variáveis do sonner apontadas para os tokens do tema. Como cada token usa
// `light-dark()`, o toast segue o modo claro/escuro sozinho.
const tokenStyle = {
  "--normal-bg": "var(--popover)",
  "--normal-text": "var(--foreground-strong)",
  "--normal-border": "var(--border)",
  "--normal-bg-hover": "var(--accent)",
  "--normal-border-hover": "var(--input)",
  "--border-radius": "var(--radius-lg)",
  "--success-bg": "var(--success-soft)",
  "--success-text": "var(--success-soft-foreground)",
  "--success-border": "color-mix(in oklab, var(--success) 30%, transparent)",
  "--info-bg": "var(--info-soft)",
  "--info-text": "var(--info-soft-foreground)",
  "--info-border": "color-mix(in oklab, var(--info) 30%, transparent)",
  "--warning-bg": "var(--warning-soft)",
  "--warning-text": "var(--warning-soft-foreground)",
  "--warning-border": "color-mix(in oklab, var(--warning) 30%, transparent)",
  "--error-bg": "var(--destructive-soft)",
  "--error-text": "var(--destructive-soft-foreground)",
  "--error-border": "color-mix(in oklab, var(--destructive) 30%, transparent)",
  fontFamily: "var(--font-sans)",
} as React.CSSProperties;

/**
 * Área onde os toasts aparecem, baseada no `sonner`. Aplica os tokens do
 * tema (popover, borda, raio, cores de status) e os ícones do lucide.
 * Renderize uma vez na raiz do app e dispare com `toast()`.
 * Segue a API do `Sonner` do shadcn/ui, sem depender do `next-themes`.
 *
 * @component
 * @param {ToasterProps} props - Props do `<Toaster />` do sonner.
 * @param {"light" | "dark" | "system"} [props.theme="system"] - Tema do sonner; as cores vêm dos tokens.
 * @param {boolean} [props.richColors] - Usa as cores de status (sucesso, erro…) no fundo do toast.
 * @param {string} [props.position="bottom-right"] - Posição na tela.
 * @returns {React.ReactElement} A área de toasts.
 *
 * @example
 * // Na raiz do app:
 * <Toaster />
 *
 * // Em qualquer lugar:
 * toast.success("Projeto salvo", { description: "Tudo certo." });
 */
function Toaster({
  theme = "system",
  className,
  style,
  toastOptions,
  icons,
  containerAriaLabel = "Notificações",
  ...props
}: ToasterProps) {
  const classNames = toastOptions?.classNames;

  return (
    <Sonner
      theme={theme}
      containerAriaLabel={containerAriaLabel}
      className={clsx(styles.toaster, className)}
      icons={{
        success: <CircleCheckIcon />,
        info: <InfoIcon />,
        warning: <TriangleAlertIcon />,
        error: <OctagonXIcon />,
        loading: <Loader2Icon className={styles.spinner} />,
        ...icons,
      }}
      style={{ ...tokenStyle, ...style }}
      toastOptions={{
        closeButtonAriaLabel: "Fechar aviso",
        ...toastOptions,
        classNames: {
          ...classNames,
          toast: clsx(styles.toast, classNames?.toast),
          description: clsx(styles.description, classNames?.description),
          actionButton: clsx(styles.actionButton, classNames?.actionButton),
          cancelButton: clsx(styles.cancelButton, classNames?.cancelButton),
          closeButton: clsx(styles.closeButton, classNames?.closeButton),
        },
      }}
      {...props}
    />
  );
}

export { toast, Toaster };
