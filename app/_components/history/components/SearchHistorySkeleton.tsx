import { Skeleton } from "@heroui/react";
import Container from "../../Container";

export default function SearchHistorySkeleton() {
  return (
    <Container className="flex flex-col gap-4 pt-6">
      <div className="flex items-center justify-between">
        <Skeleton className="h-6 w-36 rounded-md" />
        <Skeleton className="h-5 w-20 rounded-md max-md:hidden" />
      </div>

      <div className="flex gap-4 overflow-hidden">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className="h-10 w-38 shrink-0 rounded-md" />
        ))}
      </div>
    </Container>
  );
}
