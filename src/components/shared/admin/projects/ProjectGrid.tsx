"use client";

import React from "react";
import { PROJECT_LIST } from "@/constants/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid() {
    return (
        <div>
            <h2 className="text-lg font-semibold mb-4">All Projects</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {PROJECT_LIST.map((p) => (
                    <ProjectCard
                        key={p.id}
                        title={p.title}
                        status={p.status}
                        thumbnail={p.thumbnail}
                        description={p.description}
                    />
                ))}
            </div>
        </div>
    );
}
