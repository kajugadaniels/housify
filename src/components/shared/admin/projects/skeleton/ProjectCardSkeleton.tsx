"use client";

import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

export default function ProjectCardSkeleton() {
    return (
        <div className="rounded-xl overflow-hidden border border-neutral-200/50 shadow-sm">
            <Skeleton className="w-full h-40" />

            <div className="p-4 space-y-3">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-full" />
            </div>
        </div>
    );
}
