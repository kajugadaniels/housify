"use client";

import { Skeleton } from "@/components/ui/skeleton";

export default function ProjectDetailsHeaderSkeleton() {
    return (
        <div className="relative w-full h-64 rounded-2xl overflow-hidden">
            <Skeleton className="w-full h-full rounded-2xl" />

            <div className="absolute bottom-6 left-6 space-y-3">
                <Skeleton className="h-8 w-64" />
                <Skeleton className="h-5 w-32" />
            </div>
        </div>
    );
}
