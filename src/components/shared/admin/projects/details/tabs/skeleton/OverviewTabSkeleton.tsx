"use client";

import { Skeleton } from "@/components/ui/skeleton";

export default function OverviewTabSkeleton() {
    return (
        <div className="space-y-6 mt-8">
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-4/6" />
        </div>
    );
}
