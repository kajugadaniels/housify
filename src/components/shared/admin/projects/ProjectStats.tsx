"use client";

import React, { JSX, Suspense } from "react";
import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ComparisonCard from "./ComparisonCard";
import ProjectStatsSkeleton from "./skeleton/ProjectStatsSkeleton";
import { motion } from "framer-motion";

type StatsItem = { title: string; value: number; icon: any };

function StatCard({ stat }: { stat: StatsItem }) {
    const Icon = stat.icon;
    return (
        <motion.div
            initial={{ y: 6, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.36 }}
            className="
        relative overflow-hidden rounded-xl backdrop-blur-xl 
        bg-white/40 border border-white/20
        shadow-[0_8px_30px_rgba(0,0,0,0.06)]
        hover:shadow-[0_12px_40px_rgba(0,0,0,0.09)]
        hover:-translate-y-1 transition-transform duration-300
      "
        >
            <CardHeader className="flex items-center justify-between p-4">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className="w-6 h-6 text-primary" />
            </CardHeader>

            <CardContent className="p-4 pt-0">
                <p className="text-3xl font-semibold tracking-tight">{stat.value}</p>
            </CardContent>
        </motion.div>
    );
}

export default function ProjectStatsWrapper(): JSX.Element {
    // SWR with suspense -> requires the parent to wrap in <Suspense>
    const { data } = useSWR<{ stats: StatsItem[]; projects: any[] }>(
        "/api/projects",
        fetcher,
        { suspense: true }
    );

    const stats = data?.stats ?? [];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((s, i) => (
                    <StatCard key={i} stat={s} />
                ))}
            </div>

            <ComparisonCard stats={stats} />
        </div>
    );
}

/**
 * Export a Suspense-wrapped component for ease-of-use in page:
 * <Suspense fallback={<ProjectStatsSkeleton/>}><ProjectStats/></Suspense>
 */
export function ProjectStatsWithSuspense() {
    return (
        <Suspense fallback={<ProjectStatsSkeleton />}>
            <ProjectStatsWrapper />
        </Suspense>
    );
}
