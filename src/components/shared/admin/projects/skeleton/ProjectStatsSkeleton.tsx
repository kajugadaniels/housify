import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function ProjectStatsSkeleton() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">

            {/* 4 STAT SKELETON CARDS */}
            {[1, 2, 3, 4].map((i) => (
                <Card
                    key={i}
                    className="
                        backdrop-blur-xl bg-white/40 dark:bg-neutral-900/40
                        border border-white/20 dark:border-white/10
                        shadow-[0_4px_20px_rgba(0,0,0,0.05)]
                    "
                >
                    <CardHeader>
                        <div className="h-4 w-24 bg-neutral-300/50 dark:bg-neutral-700/50 rounded-md" />
                    </CardHeader>

                    <CardContent>
                        <div className="h-6 w-16 bg-neutral-300/50 dark:bg-neutral-700/50 rounded-md" />
                    </CardContent>
                </Card>
            ))}

            {/* COMPARISON SKELETON */}
            <Card
                className="
                    col-span-1 sm:col-span-2 lg:col-span-4
                    backdrop-blur-xl bg-white/40 dark:bg-neutral-900/40
                    border border-white/20 dark:border-white/10
                    shadow-[0_4px_20px_rgba(0,0,0,0.05)]
                "
            >
                <CardHeader>
                    <div className="h-4 w-40 bg-neutral-300/50 dark:bg-neutral-700/50 rounded-md" />
                </CardHeader>

                <CardContent className="space-y-4">

                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="space-y-2">
                            <div className="h-3 w-28 bg-neutral-300/50 dark:bg-neutral-700/50 rounded-md" />
                            <div className="h-2 w-full bg-neutral-300/40 dark:bg-neutral-700/40 rounded-md" />
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
}
