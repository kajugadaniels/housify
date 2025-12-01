"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PROJECT_STATS } from "@/constants/projects";

export default function ProjectStats() {
    const [counts, setCounts] = useState(PROJECT_STATS.map(() => 0));

    useEffect(() => {
        PROJECT_STATS.forEach((stat, index) => {
            let start = 0;
            const end = stat.value;
            const duration = 1200; // 1.2s animation
            const stepTime = Math.max(20, duration / end);

            const counter = setInterval(() => {
                start += 1;
                setCounts((prev) => {
                    const updated = [...prev];
                    updated[index] = start;
                    return updated;
                });

                if (start >= end) clearInterval(counter);
            }, stepTime);
        });
    }, []);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROJECT_STATS.map((stat, index) => {
                const Icon = stat.icon;

                return (
                    <Card
                        key={index}
                        className="
                            relative overflow-hidden rounded-xl backdrop-blur-xl
                            bg-white/40 border border-white/20
                            shadow-[0_8px_25px_rgba(0,0,0,0.08)]
                            transition-all duration-300
                            hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)]
                            hover:-translate-y-1
                            animate-fade-in
                        "
                    >
                        {/* Glow Layer */}
                        <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-transparent opacity-0 hover:opacity-40 transition-all"></div>

                        <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
                            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                            <Icon className="w-6 h-6 text-primary drop-shadow-sm" />
                        </CardHeader>

                        <CardContent className="z-10 relative">
                            <p className="text-3xl font-semibold tracking-tight transition-all">
                                {counts[index]}
                            </p>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}
