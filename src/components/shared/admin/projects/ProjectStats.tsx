"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PROJECT_STATS } from "@/constants/projects";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import {
    BarChart3,
    TrendingUp,
    CircleDot,
} from "lucide-react";

export default function ProjectStats() {
    return (
        <TooltipProvider>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                {/* PREMIUM STAT CARDS */}
                {PROJECT_STATS.map((stat, index) => {
                    const Icon = stat.icon;

                    return (
                        <Card
                            key={index}
                            className="
                                backdrop-blur-xl bg-white/50 dark:bg-neutral-900/40
                                border border-white/30 dark:border-white/10
                                shadow-[0_8px_30px_rgba(0,0,0,0.08)]
                                hover:shadow-[0_12px_45px_rgba(0,0,0,0.12)]
                                transition-all duration-500
                                hover:scale-[1.02]
                            "
                        >
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium tracking-tight">
                                    {stat.title}
                                </CardTitle>

                                <div className="
                                        p-2 rounded-full 
                                        bg-primary/10 text-primary 
                                        shadow-inner
                                    ">
                                    <Icon className="w-5 h-5" />
                                </div>
                            </CardHeader>

                            <CardContent>
                                <p className="text-3xl font-bold bg-gradient-to-br from-primary to-purple-500 text-transparent bg-clip-text">
                                    {stat.value}
                                </p>
                            </CardContent>
                        </Card>
                    );
                })}

                {/* 🔥 NEW COMPARISON CARD */}
                <Card
                    className="
                        backdrop-blur-xl bg-white/60 dark:bg-neutral-900/50
                        border border-white/30 dark:border-white/10
                        shadow-[0_8px_40px_rgba(0,0,0,0.1)]
                        hover:shadow-[0_12px_50px_rgba(0,0,0,0.15)]
                        transition-all duration-500
                        col-span-1 sm:col-span-2 lg:col-span-4
                        hover:scale-[1.01]
                    "
                >
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BarChart3 className="w-5 h-5" />
                            Project Status Comparison
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-4">

                        {PROJECT_STATS.map((stat, index) => {
                            const percent = Math.round((stat.value / PROJECT_STATS[0].value) * 100);

                            return (
                                <div key={index} className="flex flex-col gap-1">
                                    <div className="flex justify-between text-sm">
                                        <span className="font-medium">{stat.title}</span>
                                        <span className="text-neutral-500">{percent}%</span>
                                    </div>

                                    {/* BAR GRAPH */}
                                    <div className="h-2 w-full bg-neutral-200/60 dark:bg-neutral-700/40 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-primary to-purple-500 transition-all duration-700 ease-out"
                                            style={{ width: `${percent}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}

                        {/* FOOTNOTE */}
                        <div className="flex items-center gap-2 text-xs text-neutral-500 mt-3">
                            <TrendingUp className="w-4 h-4" />
                            <span>Performance is calculated based on total active and completed projects.</span>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </TooltipProvider>
    );
}
