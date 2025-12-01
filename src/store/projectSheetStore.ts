import { create } from "zustand";

interface ProjectSheetState {
    open: boolean;
    mode: "create" | "edit";
    project: any | null;

    openCreate: () => void;
    openEdit: (project: any) => void;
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
