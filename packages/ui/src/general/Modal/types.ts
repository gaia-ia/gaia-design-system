import { Dispatch, SetStateAction } from "react";

export type ModalContentProps = {
  children: React.ReactNode;
  /** Chamado com `false` quando a pessoa fecha (X, Esc ou clique fora). */
  onOpenChange?: (open: boolean) => void;
  /** Nome antigo de `onOpenChange`; continua funcionando. */
  setOpen?: Dispatch<SetStateAction<boolean>>;
  title: string;
  className?: string;
  /** Accessible name of the close icon button. Defaults to `"Fechar"`. */
  closeLabel?: string;
};

export type ModalButtonsProps = {
  children: React.ReactNode;
  className?: string;
};
