"use client";

import React from "react";
import { PROJECT_LIST } from "@/constants/projects";
import ProjectCard from "./ProjectCard";
import { useProjectFilterStore } from "@/store/projectFilterStore";

export default function ProjectGrid() {
    const { search, status } = useProjectFilterStore();

    const filteredProjects = PROJECT_LIST.filter((project) => {
        const matchesSearch =
            search.trim().length === 0 ||
            project.title.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
            status === "all" ||
            project.status.toLowerCase().replace(" ", "-") === status;

        return matchesSearch && matchesStatus;
    });

    return (
        <div>
            <h2 className="text-lg font-semibold mb-4">All Projects</h2>

            {filteredProjects.length === 0 ? (
                <p className="text-sm text-neutral-500 mt-4">
                    No projects match your filter criteria.
                </p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProjects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            title={project.title}
                            status={project.status}
                            thumbnail={project.thumbnail}
                            description={project.description}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
