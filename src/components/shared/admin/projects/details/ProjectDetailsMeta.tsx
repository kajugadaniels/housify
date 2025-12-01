"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type ProjectStatus = "completed" | "in progress" | "pending";

interface Project {
    id: string | number;
    status: ProjectStatus;
}

export default function ProjectDetailsMeta({ project }: { project: Project }) {
    const statusColors: Record<ProjectStatus, string> = {
        completed: "bg-green-600 text-white",
        "in progress": "bg-blue-600 text-white",
        pending: "bg-amber-500 text-white",
    };

    return (
        <div className="p-6 rounded-xl border bg-white shadow-sm space-y-4">
            <h2 className="text-xl font-semibold">Project Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <p>
                    <strong>ID:</strong> {project.id}
                </p>
                <p>
                    <strong>Status:</strong>{" "}
                    <Badge className={cn("px-2", statusColors[project.status])}>
                        {project.status}
                    </Badge>
                </p>

                <p>
                    <strong>Created:</strong> 3 months ago
                </p>
                <p>
                    <strong>Last Updated:</strong> 2 days ago
                </p>
            </div>
        </div>
    );
}
