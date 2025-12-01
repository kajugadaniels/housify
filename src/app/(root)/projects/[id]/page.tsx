"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { PROJECT_LIST } from "@/constants/projects";

import ProjectDetailsHeaderSkeleton from "@/components/shared/admin/projects/details/skeleton/ProjectDetailsHeaderSkeleton";
import ProjectDetailsHeader from "@/components/shared/admin/projects/details/ProjectDetailsHeader";
import ProjectDetailsGallerySkeleton from "@/components/shared/admin/projects/details/skeleton/ProjectDetailsGallerySkeleton";
import ProjectDetailsGallery from "@/components/shared/admin/projects/details/ProjectDetailsGallery";
import ProjectDetailsDescriptionSkeleton from "@/components/shared/admin/projects/details/skeleton/ProjectDetailsDescriptionSkeleton";
import ProjectDetailsDescription from "@/components/shared/admin/projects/details/ProjectDetailsDescription";
import ProjectDetailsMetaSkeleton from "@/components/shared/admin/projects/details/skeleton/ProjectDetailsMetaSkeleton";
import ProjectDetailsMeta from "@/components/shared/admin/projects/details/ProjectDetailsMeta";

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
