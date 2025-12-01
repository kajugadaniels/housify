"use client";

import { useParams } from "next/navigation";
import { PROJECT_LIST } from "@/constants/projects";

import ProjectDetailsHeader from "@/components/shared/projects/details/ProjectDetailsHeader";
import ProjectDetailsDescription from "@/components/shared/projects/details/ProjectDetailsDescription";
import ProjectDetailsGallery from "@/components/shared/projects/details/ProjectDetailsGallery";
import ProjectDetailsMeta from "@/components/shared/projects/details/ProjectDetailsMeta";

import ProjectDetailsHeaderSkeleton from "@/components/shared/projects/details/ProjectDetailsHeaderSkeleton";
import ProjectDetailsDescriptionSkeleton from "@/components/shared/projects/details/ProjectDetailsDescriptionSkeleton";
import ProjectDetailsGallerySkeleton from "@/components/shared/projects/details/ProjectDetailsGallerySkeleton";
import ProjectDetailsMetaSkeleton from "@/components/shared/projects/details/ProjectDetailsMetaSkeleton";

import { useEffect, useState } from "react";

export default function ProjectDetails() {
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [project, setProject] = useState<any>(null);

    useEffect(() => {
        // simulate network delay
        setTimeout(() => {
            const found = PROJECT_LIST.find((p) => p.id === Number(id));
            setProject(found ?? null);
            setLoading(false);
        }, 600);
    }, [id]);

    if (!project && !loading)
        return <div className="text-center text-red-600 mt-20">Project not found.</div>;

    return (
        <div className="space-y-10">
            {/* HEADER */}
            {loading ? <ProjectDetailsHeaderSkeleton /> : <ProjectDetailsHeader project={project} />}

            {/* GALLERY */}
            {loading ? <ProjectDetailsGallerySkeleton /> : <ProjectDetailsGallery images={project.images ?? []} />}

            {/* DESCRIPTION */}
            {loading ? <ProjectDetailsDescriptionSkeleton /> : <ProjectDetailsDescription html={project.description} />}

            {/* META DATA */}
            {loading ? <ProjectDetailsMetaSkeleton /> : <ProjectDetailsMeta project={project} />}
        </div>
    );
}
