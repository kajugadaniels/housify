import { create } from "zustand";

export type ProjectSheetMode = "create" | "edit";

interface ProjectSheetState {
    open: boolean;
    mode: ProjectSheetMode;
    project: Record<string, any> | null;

    openCreate: () => void;
    openEdit: (project: Record<string, any>) => void;
    close: () => void;
}

export const useProjectSheetStore = create<ProjectSheetState>((set) => ({
    open: false,
    mode: "create",
    project: null,

    openCreate: () => set({ open: true, mode: "create", project: null }),
    openEdit: (project) => set({ open: true, mode: "edit", project }),
    close: () => set({ open: false }),
}));
