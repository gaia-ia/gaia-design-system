import type { ButtonProps } from "../../buttons/Button/types";

/** Props do `PaginationLink`: um `Button` com `isActive` (página atual). */
export type PaginationLinkProps = ButtonProps & {
  isActive?: boolean;
};

/** Props do `PaginationAll`: paginação completa controlada por estado. */
export type PaginationAllProps = React.ComponentProps<"nav"> & {
  page: number;
  totalPages: number;
  /** Chamado com o número da página escolhida. */
  onPageChange?: (page: number) => void;
  /** Nome antigo de `onPageChange`; continua funcionando. */
  setPage?: React.Dispatch<React.SetStateAction<number>>;
};
