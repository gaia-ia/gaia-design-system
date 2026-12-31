import { ChevronLeftIcon, ChevronRightIcon, Ellipsis } from "lucide-react";
import * as React from "react";

import { Button } from "../../buttons/Button";
import type { ButtonProps } from "../../buttons/Button/types";
import clsx from "../../utils/clsx";
import styles from "./styles.module.css";
import type { PaginationAllProps, PaginationLinkProps } from "./types";

/**
 * The root container for the pagination component.
 *
 * Adds `aria-label="Paginação"` (override with your own `aria-label`) and
 * applies layout styles.
 *
 * @component
 * @param {React.ComponentProps<"nav">} props - Native `nav` element props.
 * @returns {JSX.Element}
 *
 * @example
 * <Pagination>
 *   <PaginationContent>
 *     ...
 *   </PaginationContent>
 * </Pagination>
 */
export function Pagination({
  className,
  ...props
}: React.ComponentProps<"nav">) {
  return (
    <nav
      role="navigation"
      aria-label="Paginação"
      data-slot="pagination"
      className={clsx(styles.pagination, className)}
      {...props}
    />
  );
}

/**
 * A flex container (`ul`) for pagination items.
 *
 * Wraps pagination buttons, ellipsis, and controls in an accessible list.
 *
 * @component
 * @param {React.ComponentProps<"ul">} props - Native `ul` props.
 * @returns {JSX.Element}
 */
export function PaginationContent({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={clsx(styles.paginationContent, className)}
      {...props}
    />
  );
}

/**
 * A wrapper for individual pagination elements like links or ellipsis.
 *
 * @component
 * @param {React.ComponentProps<"li">} props - Native `li` props.
 * @returns {JSX.Element}
 */
export function PaginationItem(props: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />;
}

/**
 * A button-like link for individual pages (shadcn: `outline` when active,
 * `ghost` otherwise). Use `asChild` to render a real `<a href>`.
 *
 * @component
 * @param {PaginationLinkProps} props - Props for the pagination link.
 * @param {boolean} [props.isActive] - Highlights the button as the current page.
 * @param {"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"} [props.size="icon"] - Button size.
 * @param {boolean} [props.asChild=false] - Renders the child element (e.g. `<a>`).
 * @returns {JSX.Element}
 *
 * @example
 * <PaginationLink isActive onClick={() => setPage(3)}>3</PaginationLink>
 *
 * @example
 * <PaginationLink asChild><a href="?page=2">2</a></PaginationLink>
 */
export function PaginationLink({
  className,
  isActive,
  size = "icon",
  ...props
}: PaginationLinkProps) {
  return (
    <Button
      type={props.asChild ? undefined : "button"}
      variant={isActive ? "outline" : "ghost"}
      size={size}
      data-slot="pagination-link"
      data-active={isActive}
      aria-current={isActive ? "page" : undefined}
      className={clsx(styles.paginationLink, className)}
      {...props}
    />
  );
}

/**
 * A button to navigate to the previous page.
 *
 * Automatically applies `aria-label` ("Ir para a página anterior") and a
 * left-chevron icon. Pass `children` to replace the icon (e.g. with `asChild`).
 *
 * @component
 * @param {ButtonProps} props - Button props.
 * @returns {JSX.Element}
 *
 * @example
 * <PaginationPrevious onClick={() => setPage(page - 1)} />
 */
export function PaginationPrevious({
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <Button
      type={props.asChild ? undefined : "button"}
      aria-label="Ir para a página anterior"
      size="icon"
      variant="ghost"
      data-slot="pagination-previous"
      className={clsx(styles.prevNext, className)}
      {...props}
    >
      {children ?? <ChevronLeftIcon aria-hidden />}
    </Button>
  );
}

/**
 * A button to navigate to the next page.
 *
 * Automatically applies `aria-label` ("Ir para a próxima página") and a
 * right-chevron icon. Pass `children` to replace the icon (e.g. with `asChild`).
 *
 * @component
 * @param {ButtonProps} props - Button props.
 * @returns {JSX.Element}
 *
 * @example
 * <PaginationNext onClick={() => setPage(page + 1)} />
 */
export function PaginationNext({ className, children, ...props }: ButtonProps) {
  return (
    <Button
      type={props.asChild ? undefined : "button"}
      aria-label="Ir para a próxima página"
      size="icon"
      variant="ghost"
      data-slot="pagination-next"
      className={clsx(styles.prevNext, className)}
      {...props}
    >
      {children ?? <ChevronRightIcon aria-hidden />}
    </Button>
  );
}

/**
 * A non-interactive ellipsis element used when pagination range is truncated.
 *
 * Visually rendered as "...", and hidden from screen readers.
 *
 * @component
 * @param {React.ComponentProps<"span">} props - Native span props.
 * @returns {JSX.Element}
 *
 * @example
 * <PaginationEllipsis />
 */
export function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={clsx(styles.ellipsis, className)}
      {...props}
    >
      <Ellipsis className={styles.ellipsisIcon} aria-hidden />
    </span>
  );
}

/**
 * A full-featured pagination component that renders numbered links, previous/next buttons,
 * and automatic ellipsis for large page sets.
 *
 * Manages truncation logic and handles updating state via `setPage`.
 *
 * @component
 * @param {PaginationAllProps} props
 * @param {number} props.page - The current active page (1-based).
 * @param {number} props.totalPages - Total number of pages to paginate.
 * @param {React.Dispatch<React.SetStateAction<number>>} props.setPage - State setter to update the current page.
 * @param {React.ComponentProps<"nav">} [props] - Additional props passed to the root `<Pagination />`.
 * @returns {JSX.Element}
 *
 * @example
 * const [page, setPage] = useState(1);
 *
 * <PaginationAll page={page} setPage={setPage} totalPages={10} />
 */
export function PaginationAll({
  page,
  totalPages,
  setPage,
  onPageChange,
  ...props
}: PaginationAllProps) {
  // garante ao menos 1 página e um número inteiro
  const pages = Math.max(1, Math.floor(totalPages));
  let wasEllipsisInserted = false;

  const goTo = (next: number) => {
    setPage?.(next);
    onPageChange?.(next);
  };

  return (
    <Pagination {...props}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            onClick={() => goTo(Math.max(page - 1, 1))}
            disabled={page <= 1}
          />
        </PaginationItem>

        {[...Array(pages)].map((_, index) => {
          const pageNumber = index + 1;
          const isFirst = pageNumber === 1;
          const isLast = pageNumber === pages;
          const isNearCurrent = Math.abs(pageNumber - page) <= 1;
          const isEdgeCaseStart = page <= 2 && pageNumber <= 3;
          const isEdgeCaseEnd = page >= pages - 2 && pageNumber >= pages - 2;

          const shouldRender =
            isFirst ||
            isLast ||
            isNearCurrent ||
            isEdgeCaseStart ||
            isEdgeCaseEnd;

          if (!shouldRender) {
            if (!wasEllipsisInserted) {
              wasEllipsisInserted = true;
              return (
                <PaginationItem key={`ellipsis-${pageNumber}`}>
                  <PaginationEllipsis />
                </PaginationItem>
              );
            }
            return null;
          }

          wasEllipsisInserted = false;

          return (
            <PaginationItem key={pageNumber}>
              <PaginationLink
                isActive={page === pageNumber}
                onClick={() => goTo(pageNumber)}
              >
                {pageNumber}
              </PaginationLink>
            </PaginationItem>
          );
        })}
        <PaginationItem>
          <PaginationNext
            onClick={() => goTo(Math.min(page + 1, pages))}
            disabled={page >= pages}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
