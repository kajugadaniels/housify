"use client";

import { Skeleton } from "@/components/ui/skeleton";

export default function NotesTabSkeleton() {
    return (
        <div className="space-y-4 mt-8">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-10 w-32" />
        </div>
    );
}
