"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, SlidersHorizontal } from "lucide-react";
import ProjectFilter from "./ProjectFilterSheet";

export default function ProjectActions() {
    const [openFilter, setOpenFilter] = useState(false);

    const applyFilters = (filters: { search: string; status: string }) => {
        console.log("🔥 Filters Applied:", filters);
        // Later update Zustand store or trigger API fetch
    };

    return (
        <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Manage Projects</h2>

            <div className="flex items-center gap-2">

                {/* FILTER BUTTON */}
                <Button
                    variant="outline"
                    className="gap-2"
                    onClick={() => setOpenFilter(true)}
                >
                    <SlidersHorizontal size={16} />
                    Filter
                </Button>

                {/* ADD PROJECT BUTTON */}
                <Button
                    className="gap-2"
                    onClick={() => console.log("Open create project modal")}
                >
                    <Plus size={16} />
                    Add New Project
                </Button>
            </div>

            {/* FILTER COMPONENT */}
            <ProjectFilter
                open={openFilter}
                onOpenChange={setOpenFilter}
                onApply={applyFilters}
            />
        </div>
    );
}
