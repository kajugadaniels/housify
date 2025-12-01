"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function ProjectActions() {
    return (
        <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Manage Projects</h2>

            <Button
                className="gap-2"
                onClick={() => console.log("Open create project modal")}
            >
                <Plus size={16} />
                Add New Project
            </Button>
        </div>
    );
}
