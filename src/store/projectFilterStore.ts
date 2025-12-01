import { create } from "zustand";

type SortType =
    | "newest"
    | "oldest"
    | "az"
    | "za"
    | "status-asc"
    | "status-desc"
    | "none";

interface ProjectFilterState {
    search: string;
    status: string;
    sort: SortType;

    setSearch: (v: string) => void;
    setStatus: (v: string) => void;
    setSort: (v: SortType) => void;

    resetFilters: () => void;
    hasActiveFilters: () => boolean;
}

export const useProjectFilterStore = create<ProjectFilterState>((set, get) => ({
    search: "",
    status: "all",
    sort: "none",

    setSearch: (v) => set({ search: v }),
    setStatus: (v) => set({ status: v }),
    setSort: (v) => set({ sort: v }),

    resetFilters: () =>
        set({
            search: "",
            status: "all",
            sort: "none",
        }),

    hasActiveFilters: () => {
        const { search, status, sort } = get();
        return search.length > 0 || status !== "all" || sort !== "none";
    },
}));
