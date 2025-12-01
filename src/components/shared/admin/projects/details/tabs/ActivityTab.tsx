"use client";

import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function ActivityTab({ projectId }: any) {
    const [loading, setLoading] = useState(true);
    const [logs, setLogs] = useState<string[]>([]);

    useEffect(() => {
        setTimeout(() => {
            setLogs([
                "Project created",
                "Images updated",
                "Description was edited",
                "Status changed to In Progress",
            ]);
            setLoading(false);
        }, 700);
    }, []);

    if (loading) {
        return (
            <div className="space-y-4 mt-6">
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-3/4" />
            </div>
        );
    }

    return (
        <ul className="mt-6 space-y-3 text-sm">
            {logs.map((log, i) => (
                <li key={i} className="bg-neutral-100/40 p-3 rounded-lg border">
                    {log}
                </li>
            ))}
        </ul>
    );
}
