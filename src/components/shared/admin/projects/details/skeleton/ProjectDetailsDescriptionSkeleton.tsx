"use client";

import { Skeleton } from "@/components/ui/skeleton";

export default function ProjectDetailsDescriptionSkeleton() {
    return (
        <div className="p-6 rounded-xl border bg-white shadow-sm space-y-4">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-2/3" />
        </div>
    );
}
