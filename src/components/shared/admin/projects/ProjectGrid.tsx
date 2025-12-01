"use client";

import React, { useState } from "react";
import { PROJECT_LIST } from "@/constants/projects";
import ProjectCard from "./ProjectCard";
import FilterChips from "./FilterChips";
import { useProjectFilterStore } from "@/store/projectFilterStore";
import ProjectGridSkeleton from "./skeleton/ProjectGridSkeleton";
import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "@/components/ui/pagination";

export default function ProjectGrid() {
    const { search, status, sort } = useProjectFilterStore();
    const [loading] = useState(false);
    const [page, setPage] = useState(1);
    const limit = 15;

    if (loading) return <ProjectGridSkeleton />;

    // Filter logic
    let filtered = PROJECT_LIST.filter((project) => {
        const matchesSearch =
            search.trim() === "" ||
            project.title.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
            status === "all" ||
            project.status.toLowerCase().replace(" ", "-") === status;

        return matchesSearch && matchesStatus;
    });

    // Sorting logic
    filtered = [...filtered].sort((a, b) => {
        switch (sort) {
            case "newest":
                return b.id - a.id;
            case "oldest":
                return a.id - b.id;
            case "az":
                return a.title.localeCompare(b.title);
            case "za":
                return b.title.localeCompare(a.title);
            case "status-asc":
                return a.status.localeCompare(b.status);
            case "status-desc":
                return b.status.localeCompare(a.status);
            default:
                return 0;
        }
    });

    // Pagination
    const total = filtered.length;
    const totalPages = Math.ceil(total / limit);

    const paginated = filtered.slice((page - 1) * limit, page * limit);

    return (
        <div>
            <h2 className="text-lg font-semibold mb-2">All Projects</h2>

            <FilterChips />

            {paginated.length === 0 ? (
                <p className="text-sm text-neutral-500 animate-fade-in">
                    No projects match your filters.
                </p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {paginated.map((p, index) => (
                        <div
                            key={p.id}
                            className="animate-fade-in-up"
                            style={{ animationDelay: `${index * 80}ms` }}
                        >
                            <ProjectCard {...p} />
                        </div>
                    ))}
                </div>
            )}


            {/* Pagination */}
            {total > limit && (
                <div className="mt-8 flex justify-center">
                    <Pagination>
                        <PaginationContent>
                            {Array.from({ length: totalPages }).map((_, i) => (
                                <PaginationItem key={i} className="cursor-pointer">
                                    <PaginationLink
                                        isActive={page === i + 1}
                                        onClick={() => setPage(i + 1)}
                                    >
                                        {i + 1}
                                    </PaginationLink>
                                </PaginationItem>
                            ))}
                        </PaginationContent>
                    </Pagination>
                </div>
            )}
        </div>
    );
}
