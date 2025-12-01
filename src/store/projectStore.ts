import { create } from "zustand";
import { PROJECT_LIST } from "@/constants/projects";

interface Project {
    id: number;
    title: string;
    status: string;
    thumbnail: string;
    description: string;
}

interface ProjectState {
    projects: Project[];
    deleteProject: (id: number) => void;
    restoreProject: (project: Project) => void;
}

export const useProjectStore = create<ProjectState>((set) => ({
    projects: PROJECT_LIST,

    deleteProject: (id) =>
        set((state) => ({
            projects: state.projects.filter((p) => p.id !== id),
        })),

    restoreProject: (project) =>
        set((state) => ({
            projects: [project, ...state.projects],
        })),
}));
