"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function ProjectDetailsHeader({ project }: any) {
    const statusColors = {
        completed: "bg-green-600 text-white",
        "in progress": "bg-blue-600 text-white",
        pending: "bg-amber-500 text-white",
    };

    return (
        <div className="relative w-full h-64 rounded-2xl overflow-hidden shadow-lg">
            <Image
                src={project.thumbnail}
                alt={project.title}
                fill
                className="object-cover brightness-[0.6]"
            />

            {/* Overlay Content */}
            <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                <h1 className="text-3xl font-semibold">{project.title}</h1>

                <div className="flex items-center gap-3 mt-3">
                    <Badge
                        className={cn(
                            "px-3 py-1 text-xs",
                            statusColors[
                                ["completed", "in progress", "pending"].includes(project.status.toLowerCase())
                                    ? (project.status.toLowerCase() as "completed" | "in progress" | "pending")
                                    : "pending"
                            ] || "bg-neutral-700"
                        )}
                    >
                        {project.status}
                    </Badge>

                    <p className="text-sm opacity-90">Updated 2 days ago</p>
                </div>
            </div>
        </div>
    );
}
