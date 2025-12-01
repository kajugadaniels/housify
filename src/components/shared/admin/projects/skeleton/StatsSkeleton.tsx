"use client";

import React from "react";

export default function StatsSkeleton() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
            {Array.from({ length: 4 }).map((_, i) => (
                <div
                    key={i}
                    className="
                        h-24 rounded-xl bg-white/20 backdrop-blur-xl 
                        border border-white/10 shadow-inner
                    "
                ></div>
            ))}
        </div>
    );
}
