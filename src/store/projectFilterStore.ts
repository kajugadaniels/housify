import { create } from "zustand";

interface ProjectFilterState {
    search: string;
    status: string;

    setSearch: (v: string) => void;
    setStatus: (v: string) => void;

    resetFilters: () => void;

    hasActiveFilters: () => boolean;
}

export const useProjectFilterStore = create<ProjectFilterState>((set, get) => ({
    search: "",
    status: "all",

    setSearch: (v) => set({ search: v }),
    setStatus: (v) => set({ status: v }),

    resetFilters: () =>
        set({
            search: "",
            status: "all",
        }),

    hasActiveFilters: () => {
        const { search, status } = get();
        return search.length > 0 || status !== "all";
    },
}));
