import React from "react";
import ProjectStats from "@/components/shared/admin/projects/ProjectStats";
import ProjectActions from "@/components/shared/admin/projects/ProjectActions";
import ProjectGrid from "@/components/shared/admin/projects/ProjectGrid";
import ProjectSheetWrapper from "@/components/shared/admin/projects/ProjectSheetWrapper";

export default function AdminProjects() {
    return (
        <div className="space-y-8">

            {/* GLOBAL SHEET (must stay mounted) */}
            <ProjectSheetWrapper />

            <div>
                <h1 className="text-2xl font-semibold tracking-tight">Projects Overview</h1>
                <p className="text-sm text-neutral-500 mt-1">
                    Manage, analyze and monitor all your ongoing and completed projects.
                </p>
            </div>

            <ProjectStats />
            <ProjectActions />
            <ProjectGrid />
        </div>
    );
}
