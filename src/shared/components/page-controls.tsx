import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/shared/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/shared/components/ui/pagination";

type PageControlsProps = {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
};

export function PageControls({
  page,
  pageCount,
  onPageChange,
}: PageControlsProps): ReactElement | null {
  if (pageCount <= 1) return null;

  const visiblePages: number = Math.min(3, pageCount);
  const first: number = Math.max(
    1,
    Math.min(page - 1, pageCount - visiblePages + 1),
  );

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Página anterior"
            disabled={page <= 1}
            onClick={(): void => onPageChange(page - 1)}
          >
            <ChevronLeft />
          </Button>
        </PaginationItem>
        {Array.from(
          { length: visiblePages },
          (_, offset: number): ReactElement => {
            const number: number = first + offset;
            const current: boolean = page === number;

            return (
              <PaginationItem key={number}>
                <Button
                  type="button"
                  variant={current ? "default" : "ghost"}
                  size="icon"
                  aria-current={current ? "page" : undefined}
                  aria-label={`Página ${number} de ${pageCount}`}
                  onClick={(): void => onPageChange(number)}
                >
                  {number}
                </Button>
              </PaginationItem>
            );
          },
        )}
        <PaginationItem>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Página siguiente"
            disabled={page >= pageCount}
            onClick={(): void => onPageChange(page + 1)}
          >
            <ChevronRight />
          </Button>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
