"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { PROJECT_STATS } from "@/constants/projects";

export default function ComparisonCard() {
    const total = PROJECT_STATS.reduce((sum, s) => sum + s.value, 0);

    return (
        <Card
            className="
                relative rounded-2xl overflow-hidden backdrop-blur-xl
                bg-white/50 border border-white/20
                shadow-[0_8px_30px_rgba(0,0,0,0.1)]
                animate-fade-in-up
            "
        >
            <CardHeader>
                <CardTitle className="text-lg font-semibold">
                    Overall Status Comparison
                </CardTitle>
                <p className="text-sm text-neutral-500">
                    Percentage distribution of all project stages
                </p>
            </CardHeader>

            <CardContent className="space-y-4">
                {PROJECT_STATS.map((stat, index) => {
                    const percentage = total ? Math.round((stat.value / total) * 100) : 0;
                    const Icon = stat.icon;

                    return (
                        <div key={index} className="space-y-1">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <Icon className="w-4 h-4 text-primary" />
                                    <span className="text-sm font-medium">{stat.title}</span>
                                </div>
                                <span className="text-sm font-semibold">{percentage}%</span>
                            </div>

                            {/* Progress Bar */}
                            <div className="w-full h-2 bg-neutral-200/50 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-primary rounded-full transition-all duration-700"
                                    style={{ width: `${percentage}%` }}
                                ></div>
                            </div>
                        </div>
                    );
                })}
            </CardContent>
        </Card>
    );
}
