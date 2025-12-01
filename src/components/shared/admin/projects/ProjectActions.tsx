"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, SlidersHorizontal } from "lucide-react";
import ProjectFilterSheet from "./ProjectFilterSheet";

export default function ProjectActions() {
    const [open, setOpen] = useState(false);

    // Filters state
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");

    const applyFilters = () => {
        const filters = { search, status };
        console.log("Applied Filters:", filters);

        // Later: update global store or API request
        setOpen(false);
    };

    return (
        <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Manage Projects</h2>

            <div className="flex items-center gap-2">

                {/* FILTER BUTTON */}
                <Button
                    variant="outline"
                    className="gap-2"
                    onClick={() => setOpen(true)}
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

            {/* FILTER SIDEBAR COMPONENT */}
            <ProjectFilterSheet
                open={open}
                setOpen={setOpen}
                search={search}
                setSearch={setSearch}
                status={status}
                setStatus={setStatus}
                applyFilters={applyFilters}
            />
        </div>
    );
}
