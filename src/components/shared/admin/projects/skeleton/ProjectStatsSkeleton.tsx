"use client";

import React, { JSX } from "react";

export default function ProjectStatsSkeleton(): JSX.Element {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div
                        key={i}
                        className="h-28 rounded-xl bg-linear-to-br from-white/8 to-white/4 border border-white/10 shadow-inner"
                    />
                ))}
            </div>

            <div className="w-full h-44 rounded-2xl bg-linear-to-br from-white/8 to-white/4 border border-white/10 shadow-inner animate-pulse" />
        </div>
    );
}
