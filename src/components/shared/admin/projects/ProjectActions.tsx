"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Plus, SlidersHorizontal } from "lucide-react";
import { useProjectSheetStore } from "@/store/projectSheetStore";
import ProjectFilterSheet from "./ProjectFilterSheet";

export default function ProjectActions() {
    const [filterOpen, setFilterOpen] = React.useState(false);
    const { openCreate } = useProjectSheetStore();

    return (
        <>
            <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">Manage Projects</h2>

                <div className="flex items-center gap-2">
                    {/* Filter Button */}
                    <Button variant="outline" className="gap-2" onClick={() => setFilterOpen(true)}>
                        <SlidersHorizontal size={16} />
                        Filter
                    </Button>

                    {/* Add New Project (now uses store) */}
                    <Button className="gap-2" onClick={() => openCreate()}>
                        <Plus size={16} />
                        Add New Project
                    </Button>
                </div>
            </div>

            {/* Filter Sheet */}
            <ProjectFilterSheet open={filterOpen} setOpen={setFilterOpen} />
        </>
    );
}
