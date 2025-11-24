"use client";

import React from "react";

export default function ApartmentCardSkeleton() {
    return (
        <div className="overflow-hidden rounded-2xl border bg-linear-to-b from-white/40 to-white/20 backdrop-blur-md animate-pulse">
            <div className="h-44 w-full bg-linear-to-r from-neutral-200 via-neutral-150 to-neutral-200" />
            <div className="p-4 space-y-3">
                <div className="h-4 w-3/4 rounded bg-neutral-200" />
                <div className="h-3 w-1/2 rounded bg-neutral-200" />
                <div className="flex items-center justify-between mt-3">
                    <div className="h-3 w-24 rounded bg-neutral-200" />
                    <div className="h-6 w-20 rounded bg-neutral-200" />
                </div>
            </div>
        </div>
    );
}
