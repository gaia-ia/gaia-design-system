import type { ButtonProps } from "../../buttons/Button/types";

/** Props do `PaginationLink`: um `Button` com `isActive` (página atual). */
export type PaginationLinkProps = ButtonProps & {
  isActive?: boolean;
};

/** Props do `PaginationAll`: paginação completa controlada por estado. */
export type PaginationAllProps = React.ComponentProps<"nav"> & {
  page: number;
  totalPages: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
};
