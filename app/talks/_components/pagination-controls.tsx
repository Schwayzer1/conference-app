"use client";

import { Button } from "@/components/ui/button";

type PaginationControlsProps = {
  page: number;
  totalPages: number;
  isPending: boolean;
  onPageChange: (nextPage: number) => void;
};

export default function PaginationControls({
  page,
  totalPages,
  isPending,
  onPageChange,
}: PaginationControlsProps) {
  const canPrev = page > 1 && !isPending;
  const canNext = page < totalPages && !isPending;

  return (
    <div className="flex items-center justify-center gap-2">
      <Button
        variant="outline"
        disabled={!canPrev}
        onClick={() => onPageChange(page - 1)}
        className="cursor-pointer"
      >
        Prev
      </Button>

      <Button
        variant="outline"
        disabled={!canNext}
        onClick={() => onPageChange(page + 1)}
        className="cursor-pointer"
      >
        Next
      </Button>
    </div>
  );
}
