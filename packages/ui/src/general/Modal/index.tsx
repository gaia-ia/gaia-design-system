import { useState } from "react";

import clsx from "../../utils/clsx";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../Dialog";
import styles from "./styles.module.css";
import { ModalButtonsProps, ModalContentProps } from "./types";

/**
 * A ready-made `Dialog`: title, close button and wider body in one component.
 * For anything more custom, compose the `Dialog` parts directly.
 *
 * Render it only while open (e.g. `{open && <ModalContent ... />}`); closing calls
 * `onOpenChange(false)` and returns focus to the element that had it before.
 *
 * @component
 * @param {ModalContentProps} props - Props for configuring the modal content.
 * @param {React.ReactNode} props.children - Content to render inside the modal body.
 * @param {(open: boolean) => void} [props.onOpenChange] - Called with `false` when the user closes it.
 * @param {React.Dispatch<React.SetStateAction<boolean>>} [props.setOpen] - Former name of `onOpenChange`; still works.
 * @param {string} props.title - Title text displayed in the modal header.
 * @param {string} [props.className] - Optional custom class name for the modal container.
 * @param {string} [props.closeLabel="Fechar"] - Accessible name of the close icon button.
 * @returns {JSX.Element} A modal structure with header, content area, and backdrop.
 *
 * @example
 * <ModalContent title="Confirm Delete" onOpenChange={setOpen}>
 *   <p>Are you sure you want to delete this item?</p>
 *   <ModalButtons>
 *     <Button onClick={() => setOpen(false)}>Cancel</Button>
 *     <Button variant="destructive" onClick={handleDelete}>Delete</Button>
 *   </ModalButtons>
 * </ModalContent>
 */
export const ModalContent: React.FC<ModalContentProps> = ({
  children,
  setOpen,
  onOpenChange,
  title,
  className,
  closeLabel = "Fechar",
}) => {
  // O modal monta já aberto e sem Trigger do Radix: guarda quem tinha o foco
  // antes de abrir para devolver ao fechar.
  const [returnFocusTo] = useState(() =>
    typeof document === "undefined"
      ? null
      : (document.activeElement as HTMLElement | null),
  );

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        setOpen?.(open);
        onOpenChange?.(open);
      }}
    >
      <DialogContent
        className={clsx(styles.modal, className)}
        closeLabel={closeLabel}
        aria-describedby={undefined}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          returnFocusTo?.focus();
        }}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div className={styles.content}>{children}</div>
      </DialogContent>
    </Dialog>
  );
};

/**
 * A layout component for rendering modal action buttons in a consistent style.
 *
 * Typically used inside `ModalContent` to wrap primary and secondary actions.
 *
 * @component
 * @param {ModalButtonsProps} props - Props for the button container.
 * @param {React.ReactNode} props.children - Buttons or other interactive elements.
 * @param {string} [props.className] - Optional additional class name(s).
 * @returns {JSX.Element} A styled container for modal buttons.
 *
 * @example
 * <ModalButtons>
 *   <Button>Cancel</Button>
 *   <Button>Confirm</Button>
 * </ModalButtons>
 */
export const ModalButtons: React.FC<ModalButtonsProps> = ({
  children,
  className,
}) => {
  return <div className={clsx(styles.buttons, className)}>{children}</div>;
};
