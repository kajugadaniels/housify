import React from "react";
import ProjectActions from "@/components/shared/admin/projects/ProjectActions";
import ProjectGrid from "@/components/shared/admin/projects/ProjectGrid";
import { ProjectStatsWithSuspense } from "@/components/shared/admin/projects/ProjectStats";

export default function AdminProjects() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-semibold tracking-tight">Projects Overview</h1>
                <p className="text-sm text-neutral-500 mt-1">
                    Manage, analyze and monitor all your ongoing and completed projects.
                </p>
            </div>

            {/* Suspense-enabled stats */}
            <ProjectStatsWithSuspense />

            <ProjectActions />
            <ProjectGrid />
        </div>
    );
}
