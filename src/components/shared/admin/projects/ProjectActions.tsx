"use client";

import React from "react";
import { Plus } from "lucide-react";

const ProjectActions = () => {
    return (
        <div className="flex justify-end mb-6">
            <button
                className="
          flex items-center gap-2 bg-primary text-white 
          px-4 py-2 rounded-lg text-sm font-medium
          hover:bg-primary/90 transition
        "
            >
                <Plus size={16} />
                Add New Project
            </button>
        </div>
    );
};

export default ProjectActions;
