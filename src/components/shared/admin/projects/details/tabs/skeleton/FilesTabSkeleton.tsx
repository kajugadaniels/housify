"use client";

import { Skeleton } from "@/components/ui/skeleton";

export default function FilesTabSkeleton() {
    return (
        <div className="mt-8 space-y-4">
            <Skeleton className="h-10 w-40" />
            <Skeleton className="h-4 w-2/3" />
        </div>
    );
}
