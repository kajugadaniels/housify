"use client";

import { Skeleton } from "@/components/ui/skeleton";

export default function ProjectDetailsMetaSkeleton() {
    return (
        <div className="p-6 rounded-xl border bg-white shadow-sm space-y-4">
            <Skeleton className="h-6 w-48" />

            <div className="grid grid-cols-2 gap-4">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-2/4" />
            </div>
        </div>
    );
}
