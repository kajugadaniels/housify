import { create } from "zustand";

interface ProjectFilterState {
    search: string;
    status: string;

    setSearch: (v: string) => void;
    setStatus: (v: string) => void;

    resetFilters: () => void;
}

export const useProjectFilterStore = create<ProjectFilterState>((set) => ({
    search: "",
    status: "all",

    setSearch: (v) => set({ search: v }),
    setStatus: (v) => set({ status: v }),

    resetFilters: () =>
        set({
            search: "",
            status: "all",
        }),
}));
