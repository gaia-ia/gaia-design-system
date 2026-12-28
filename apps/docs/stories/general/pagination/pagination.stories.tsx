import {
  Pagination,
  PaginationAll,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@gaia-dev/ui";
import { Meta, StoryObj } from "@storybook/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const PaginationExample = ({ totalPages = 20 }) => {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <PaginationAll
      page={currentPage}
      totalPages={totalPages}
      setPage={setCurrentPage}
    />
  );
};

const meta: Meta<typeof PaginationExample> = {
  title: "Components/general/Pagination",
  component: PaginationExample,
  tags: ["autodocs"],
  argTypes: {
    totalPages: {
      control: { type: "range", min: 1, max: 50, step: 1 },
      description: "Total de páginas",
    },
  },
};

export default meta;

type Story = StoryObj<typeof PaginationExample>;

/** `PaginationAll`: monta tudo a partir de `page`, `totalPages` e `setPage`. */
export const Default: Story = {
  args: {
    totalPages: 20,
  },
};

/** Composição manual (API do shadcn), com links reais via `asChild`. */
export const Composed: Story = {
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious asChild>
            <a href="#pagina-1">
              <ChevronLeft aria-hidden />
            </a>
          </PaginationPrevious>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink asChild>
            <a href="#pagina-1">1</a>
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink isActive asChild>
            <a href="#pagina-2">2</a>
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink asChild>
            <a href="#pagina-3">3</a>
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext asChild>
            <a href="#pagina-3">
              <ChevronRight aria-hidden />
            </a>
          </PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
};
