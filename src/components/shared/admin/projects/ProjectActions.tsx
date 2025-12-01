"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, SlidersHorizontal } from "lucide-react";
import ProjectFilterSheet from "./ProjectFilterSheet";
import ProjectFormSheet from "./ProjectFormSheet";

export default function ProjectActions() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">Manage Projects</h2>

                <div className="flex items-center gap-2">
                    {/* Filter Button */}
                    <Button
                        variant="outline"
                        className="gap-2"
                        onClick={() => setOpen(true)}
                    >
                        <SlidersHorizontal size={16} />
                        Filter
                    </Button>

                    {/* Add New Project */}
                    <Button className="gap-2" onClick={() => setOpen(true)}>
                        <Plus size={16} />
                        Add New Project
                    </Button>
                </div>
            </div>

            {/* Sheet */}
            <ProjectFilterSheet open={open} setOpen={setOpen} />

            <ProjectFormSheet open={open} setOpen={setOpen} mode="create" />
        </>
    );
}
