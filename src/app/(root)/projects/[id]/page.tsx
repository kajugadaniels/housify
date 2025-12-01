import React from "react";
import { PROJECT_DETAILS } from "@/constants/projectDetails";
import ProjectGallery from "@/components/shared/admin/projects/details/ProjectGallery";
import ProjectMap from "@/components/shared/admin/projects/details/ProjectMap";
import ProjectInfo from "@/components/shared/admin/projects/details/ProjectInfo";
import { notFound } from "next/navigation";

interface Props {
    params: { id: string };
}

export default function ProjectDetailsPage({ params }: Props) {
    const id = Number(params.id);
    const project = PROJECT_DETAILS.find((p) => p.id === id);

    if (!project) return notFound();

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-start justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-semibold">{project.title}</h1>
                    <p className="text-sm text-neutral-500 mt-1">{project.shortDescription}</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="text-right">
                        <p className="text-xs text-neutral-500">Status</p>
                        <p className="font-medium">{project.status}</p>
                    </div>

                    <div className="text-right">
                        <p className="text-xs text-neutral-500">Progress</p>
                        <p className="font-semibold">{project.progress}%</p>
                    </div>
                </div>
            </div>

            {/* Main grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left column: gallery + map */}
                <div className="lg:col-span-2 space-y-6">
                    <ProjectGallery images={project.images} title={project.title} />
                    {project.coordinates && (
                        <ProjectMap lat={project.coordinates.lat} lng={project.coordinates.lng} address={project.address} />
                    )}

                    {/* Long description */}
                    <div className="rounded-xl p-6 bg-white border border-neutral-200 shadow-sm prose max-w-none">
                        <div dangerouslySetInnerHTML={{ __html: project.longDescription }} />
                    </div>
                </div>

                {/* Right column: project info */}
                <aside>
                    <ProjectInfo
                        title={project.title}
                        client={project.client}
                        budget={project.budget}
                        startDate={project.startDate}
                        endDate={project.endDate}
                        progress={project.progress}
                        stats={project.stats}
                        milestones={project.milestones}
                        team={project.team}
                        documents={project.documents}
                    />
                </aside>
            </div>
        </div>
    );
}
