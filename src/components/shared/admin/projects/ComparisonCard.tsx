"use client";

import React, { useMemo } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

type Stat = {
    title: string;
    value: number;
    icon: React.ComponentType<any>;
};

export default function ComparisonCard({ stats }: { stats: Stat[] }) {
    const total = useMemo(() => stats.reduce((s, it) => s + (it.value || 0), 0), [stats]);

    // pick the largest stat to show in center radial
    const primary = useMemo(() => {
        if (!stats.length) return null;
        return stats.reduce((prev, cur) => (cur.value > prev.value ? cur : prev), stats[0]);
    }, [stats]);

    // radial % for primary
    const primaryPercent = primary && total ? Math.round((primary.value / total) * 100) : 0;

    return (
        <Card
            className="
        relative rounded-2xl overflow-hidden backdrop-blur-xl
        bg-white/50 border border-white/20
        shadow-[0_12px_40px_rgba(0,0,0,0.08)]
      "
        >
            <CardHeader className="pb-0">
                <CardTitle className="text-lg font-semibold">Overall Status Comparison</CardTitle>
                <p className="text-sm text-neutral-500 mt-1">
                    Percentage distribution of all project stages
                </p>
            </CardHeader>

            <CardContent className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                {/* Radial chart + center */}
                <div className="flex items-center justify-center">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        className="flex flex-col items-center gap-3"
                    >
                        {/* SVG radial ring */}
                        <svg width="120" height="120" viewBox="0 0 120 120" className="block">
                            <defs>
                                <linearGradient id="g1" x1="0" x2="1">
                                    <stop offset="0%" stopColor="rgb(99,102,241)" />
                                    <stop offset="100%" stopColor="rgb(139,92,246)" />
                                </linearGradient>
                            </defs>

                            {/* Background circle */}
                            <circle cx="60" cy="60" r="50" stroke="rgba(255,255,255,0.12)" strokeWidth="12" fill="none" />

                            {/* Foreground arc */}
                            <circle
                                cx="60"
                                cy="60"
                                r="50"
                                stroke="url(#g1)"
                                strokeWidth="12"
                                strokeLinecap="round"
                                fill="none"
                                strokeDasharray={Math.PI * 2 * 50}
                                strokeDashoffset={Math.PI * 2 * 50 * (1 - primaryPercent / 100)}
                                transform="rotate(-90 60 60)"
                                style={{ transition: "stroke-dashoffset 0.9s ease" }}
                            />
                        </svg>

                        <div className="text-center">
                            <div className="text-2xl font-semibold">{primaryPercent}%</div>
                            <div className="text-xs text-neutral-500 mt-0.5">{primary?.title || "Top"}</div>
                        </div>
                    </motion.div>
                </div>

                {/* Bars list */}
                <div className="lg:col-span-2 space-y-3">
                    {stats.map((s, i) => {
                        const pct = total ? Math.round((s.value / total) * 100) : 0;
                        const Icon = s.icon;
                        return (
                            <div key={i} className="space-y-1">
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center gap-2">
                                        <Icon className="w-4 h-4 text-primary" />
                                        <span className="text-sm font-medium">{s.title}</span>
                                    </div>

                                    <span className="text-sm font-semibold">{s.value} • {pct}%</span>
                                </div>

                                <div className="w-full h-2 bg-neutral-200/40 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${pct}%` }}
                                        transition={{ duration: 0.9, delay: 0.1 + i * 0.06, ease: "easeOut" }}
                                        className="h-full rounded-full bg-linear-to-r from-primary to-indigo-500"
                                        aria-hidden
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
