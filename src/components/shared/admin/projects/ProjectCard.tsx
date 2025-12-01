import React from "react";

interface ProjectCardProps {
    title?: string;
    status?: string;
}

const ProjectCard = ({ title = "Project Name", status = "Pending" }: ProjectCardProps) => {
    return (
        <div className="
      rounded-xl border border-neutral-200 bg-white shadow-sm p-4
      hover:shadow-md transition cursor-pointer
    ">
            <h3 className="text-lg font-semibold text-neutral-800 mb-2">{title}</h3>

            <span
                className="
          text-xs px-2 py-1 rounded-full 
          bg-neutral-100 text-neutral-700
        "
            >
                {status}
            </span>
        </div>
    );
};

export default ProjectCard;
