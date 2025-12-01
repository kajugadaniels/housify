"use client";

import React from "react";

interface StatItem {
    label: string;
    value: number;
}

const stats: StatItem[] = [
    { label: "Total Projects", value: 24 },
    { label: "Pending", value: 5 },
    { label: "In Progress", value: 12 },
    { label: "Completed", value: 7 },
];

const ProjectStats = () => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {stats.map((item) => (
                <div
                    key={item.label}
                    className="rounded-xl border border-neutral-200 bg-white shadow-sm p-4 flex flex-col items-start"
                >
                    <p className="text-neutral-500 text-sm">{item.label}</p>
                    <h2 className="text-2xl font-semibold text-neutral-800">{item.value}</h2>
                </div>
            ))}
        </div>
    );
};

export default ProjectStats;
