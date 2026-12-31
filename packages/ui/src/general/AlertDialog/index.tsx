import { AlertDialog as AlertDialogPrimitive } from "radix-ui";

import { Button } from "../../buttons/Button";
import clsx from "../../utils/clsx";
import { usePortalContainer } from "../../utils/portalContainer";
import styles from "./styles.module.css";
import type {
  AlertDialogActionProps,
  AlertDialogCancelProps,
  AlertDialogContentProps,
  AlertDialogDescriptionProps,
  AlertDialogFooterProps,
  AlertDialogHeaderProps,
  AlertDialogMediaProps,
  AlertDialogOverlayProps,
  AlertDialogPortalProps,
  AlertDialogProps,
  AlertDialogTitleProps,
  AlertDialogTriggerProps,
} from "./types";

/**
 * Root of a modal dialog that interrupts the user and expects a response.
 * Unlike `Dialog`, it does not close on outside click.
 *
 * @component
 * @param {AlertDialogProps} props - Props of Radix `AlertDialog.Root` (`open`, `defaultOpen`, `onOpenChange`).
 * @returns {JSX.Element} The alert dialog context provider.
 *
 * @example
 * <AlertDialog>
 *   <AlertDialogTrigger asChild>
 *     <Button variant="outline">Excluir</Button>
 *   </AlertDialogTrigger>
 *   <AlertDialogContent>
 *     <AlertDialogHeader>
 *       <AlertDialogTitle>Excluir projeto?</AlertDialogTitle>
 *       <AlertDialogDescription>Essa ação não pode ser desfeita.</AlertDialogDescription>
 *     </AlertDialogHeader>
 *     <AlertDialogFooter>
 *       <AlertDialogCancel>Cancelar</AlertDialogCancel>
 *       <AlertDialogAction variant="destructive">Excluir</AlertDialogAction>
 *     </AlertDialogFooter>
 *   </AlertDialogContent>
 * </AlertDialog>
 */
function AlertDialog(props: AlertDialogProps) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />;
}

/**
 * Element that opens the alert dialog.
 *
 * @component
 * @param {AlertDialogTriggerProps} props - Props of Radix `AlertDialog.Trigger` (supports `asChild`).
 * @returns {JSX.Element} The trigger.
 *
 * @example
 * <AlertDialogTrigger asChild>
 *   <Button>Abrir</Button>
 * </AlertDialogTrigger>
 */
function AlertDialogTrigger(props: AlertDialogTriggerProps) {
  return (
    <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
  );
}

/**
 * Renders its children in a portal (the `PortalContainerProvider` element,
 * or `document.body`).
 *
 * @component
 * @param {AlertDialogPortalProps} props - Props of Radix `AlertDialog.Portal`.
 * @returns {JSX.Element} The portal.
 *
 * @example
 * <AlertDialogPortal>
 *   <AlertDialogOverlay />
 * </AlertDialogPortal>
 */
function AlertDialogPortal(props: AlertDialogPortalProps) {
  const container = usePortalContainer();
  return (
    <AlertDialogPrimitive.Portal
      data-slot="alert-dialog-portal"
      container={container ?? undefined}
      {...props}
    />
  );
}

/**
 * Backdrop behind the alert dialog.
 *
 * @component
 * @param {AlertDialogOverlayProps} props - Props of Radix `AlertDialog.Overlay`.
 * @param {string} [props.className] - Additional CSS class names.
 * @returns {JSX.Element} The overlay.
 *
 * @example
 * <AlertDialogOverlay />
 */
function AlertDialogOverlay({ className, ...props }: AlertDialogOverlayProps) {
  return (
    <AlertDialogPrimitive.Overlay
      data-slot="alert-dialog-overlay"
      className={clsx(styles.alertDialogOverlay, className)}
      {...props}
    />
  );
}

/**
 * Dialog panel, rendered in a portal with its overlay.
 *
 * @component
 * @param {AlertDialogContentProps} props - Props of Radix `AlertDialog.Content` plus `size`.
 * @param {"default" | "sm"} [props.size="default"] - `sm` is narrower, centered and puts the footer buttons side by side.
 * @param {string} [props.className] - Additional CSS class names.
 * @returns {JSX.Element} The dialog panel.
 *
 * @example
 * <AlertDialogContent size="sm">...</AlertDialogContent>
 */
function AlertDialogContent({
  className,
  size = "default",
  ...props
}: AlertDialogContentProps) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Content
        data-slot="alert-dialog-content"
        data-size={size}
        className={clsx(styles.alertDialogContent, className)}
        {...props}
      />
    </AlertDialogPortal>
  );
}

/**
 * Wraps the media, title and description at the top of the dialog.
 *
 * @component
 * @param {AlertDialogHeaderProps} props - Standard div props.
 * @returns {JSX.Element} The header.
 *
 * @example
 * <AlertDialogHeader>
 *   <AlertDialogTitle>Título</AlertDialogTitle>
 *   <AlertDialogDescription>Descrição</AlertDialogDescription>
 * </AlertDialogHeader>
 */
function AlertDialogHeader({ className, ...props }: AlertDialogHeaderProps) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={clsx(styles.alertDialogHeader, className)}
      {...props}
    />
  );
}

/**
 * Holds the action buttons. Stacked on small screens, a row from 640px up.
 *
 * @component
 * @param {AlertDialogFooterProps} props - Standard div props.
 * @returns {JSX.Element} The footer.
 *
 * @example
 * <AlertDialogFooter>
 *   <AlertDialogCancel>Cancelar</AlertDialogCancel>
 *   <AlertDialogAction>Continuar</AlertDialogAction>
 * </AlertDialogFooter>
 */
function AlertDialogFooter({ className, ...props }: AlertDialogFooterProps) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={clsx(styles.alertDialogFooter, className)}
      {...props}
    />
  );
}

/**
 * Accessible title of the alert dialog.
 *
 * @component
 * @param {AlertDialogTitleProps} props - Props of Radix `AlertDialog.Title`.
 * @returns {JSX.Element} The title.
 *
 * @example
 * <AlertDialogTitle>Tem certeza?</AlertDialogTitle>
 */
function AlertDialogTitle({ className, ...props }: AlertDialogTitleProps) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={clsx(styles.alertDialogTitle, className)}
      {...props}
    />
  );
}

/**
 * Accessible description of the alert dialog.
 *
 * @component
 * @param {AlertDialogDescriptionProps} props - Props of Radix `AlertDialog.Description`.
 * @returns {JSX.Element} The description.
 *
 * @example
 * <AlertDialogDescription>Essa ação não pode ser desfeita.</AlertDialogDescription>
 */
function AlertDialogDescription({
  className,
  ...props
}: AlertDialogDescriptionProps) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={clsx(styles.alertDialogDescription, className)}
      {...props}
    />
  );
}

/**
 * Optional icon or image tile shown in the header, before the title.
 *
 * @component
 * @param {AlertDialogMediaProps} props - Standard div props.
 * @returns {JSX.Element} The media tile.
 *
 * @example
 * <AlertDialogMedia>
 *   <TrashIcon />
 * </AlertDialogMedia>
 */
function AlertDialogMedia({ className, ...props }: AlertDialogMediaProps) {
  return (
    <div
      data-slot="alert-dialog-media"
      className={clsx(styles.alertDialogMedia, className)}
      {...props}
    />
  );
}

/**
 * Confirms the action and closes the dialog. Rendered as a `Button`.
 *
 * @component
 * @param {AlertDialogActionProps} props - Props of Radix `AlertDialog.Action` plus Button `variant` and `size`.
 * @param {"default" | "outline" | "secondary" | "ghost" | "destructive" | "link"} [props.variant="default"] - Button variant.
 * @param {"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"} [props.size="default"] - Button size.
 * @returns {JSX.Element} The action button.
 *
 * @example
 * <AlertDialogAction variant="destructive">Excluir</AlertDialogAction>
 */
function AlertDialogAction({
  className,
  variant = "default",
  size = "default",
  ...props
}: AlertDialogActionProps) {
  return (
    <Button variant={variant} size={size} asChild>
      <AlertDialogPrimitive.Action
        data-slot="alert-dialog-action"
        className={className}
        {...props}
      />
    </Button>
  );
}

/**
 * Dismisses the dialog without acting. Rendered as an outline `Button`;
 * receives focus when the dialog opens.
 *
 * @component
 * @param {AlertDialogCancelProps} props - Props of Radix `AlertDialog.Cancel` plus Button `variant` and `size`.
 * @param {"default" | "outline" | "secondary" | "ghost" | "destructive" | "link"} [props.variant="outline"] - Button variant.
 * @param {"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"} [props.size="default"] - Button size.
 * @returns {JSX.Element} The cancel button.
 *
 * @example
 * <AlertDialogCancel>Cancelar</AlertDialogCancel>
 */
function AlertDialogCancel({
  className,
  variant = "outline",
  size = "default",
  ...props
}: AlertDialogCancelProps) {
  return (
    <Button variant={variant} size={size} asChild>
      <AlertDialogPrimitive.Cancel
        data-slot="alert-dialog-cancel"
        className={className}
        {...props}
      />
    </Button>
  );
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
};
