"use client";

import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function StatsSkeleton() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
                <div
                    key={i}
                    className="
                        rounded-xl backdrop-blur-xl bg-white/30 border border-white/20 
                        p-10 shadow-[0_8px_25px_rgba(0,0,0,0.05)]
                        animate-fade-in
                    "
                >
                    <div className="flex justify-between items-center mb-4">
                        <Skeleton className="h-4 w-24 rounded-md" />
                        <Skeleton className="h-6 w-6 rounded-full" />
                    </div>
                    <Skeleton className="h-8 w-16 rounded-md" />
                </div>
            ))}
        </div>
    );
}
