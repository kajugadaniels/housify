"use client";

import ProjectActions from "@/components/shared/admin/projects/ProjectActions";
import ProjectGrid from "@/components/shared/admin/projects/ProjectGrid";
import ProjectFormSheet from "@/components/shared/admin/projects/ProjectFormSheet";
import { useProjectSheetStore } from "@/store/projectSheetStore";

export default function AdminProjects() {
    const { open, close, mode, project } = useProjectSheetStore();

    return (
        <div className="space-y-8">
            <ProjectActions />

            <ProjectGrid />

            {/* GLOBAL SHEET LISTENING TO THE STORE */}
            <ProjectFormSheet
                open={open}
                setOpen={close}
                mode={mode}
                defaultValues={project || undefined}
            />
        </div>
    );
}
