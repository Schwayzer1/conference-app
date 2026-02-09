import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl p-6 space-y-3">
      <h2 className="text-xl font-semibold">Talk not found</h2>
      <p className="text-sm text-muted-foreground">
        The talk you are looking for doesn’t exist.
      </p>
      <Button asChild>
        <Link href="/talks">Back to talks</Link>
      </Button>
    </div>
  );
}
