"use client";

import { useProjectSheetStore } from "@/store/projectSheetStore";
import ProjectFormSheet from "./ProjectFormSheet";

export default function ProjectSheetWrapper() {
    const { open, mode, project, close } = useProjectSheetStore();

    return (
        <ProjectFormSheet
            open={open}
            setOpen={close}
            mode={mode}
            defaultValues={project ?? undefined}
        />
    );
}
