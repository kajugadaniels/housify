"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import { MoreVertical, Eye, Pencil, Trash } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { useProjectSheetStore } from "@/store/projectSheetStore";
import DeleteProjectDialog from "./DeleteProjectDialog";
import { useProjectStore } from "@/store/projectStore";
import { toast } from "sonner"

interface ProjectCardProps {
    id: number;
    title: string;
    status: string;
    thumbnail: string;
    description: string;
}

export default function ProjectCard({
    id,
    title,
    status,
    thumbnail,
    description,
}: ProjectCardProps) {
    const router = useRouter();
    const { openEdit } = useProjectSheetStore();
    const [deleteOpen, setDeleteOpen] = useState(false);

    const { deleteProject, restoreProject } = useProjectStore();

    const statusColors = {
        completed: "bg-green-600 text-white",
        "in progress": "bg-blue-600 text-white",
        pending: "bg-amber-500 text-white",
    };

    const onConfirmDelete = async () => {
        const deletedProject = {
            id,
            title,
            status,
            thumbnail,
            description,
        };

        // ⭐ Optimistic update: remove from UI instantly
        deleteProject(id);

        // ⭐ Show toast with UNDO option
        toast.success("Project Deleted", {
            description: `${title} has been removed.`,
            action: {
                label: "Undo",
                onClick: () => restoreProject(deletedProject),
            },
        });

        // Simulate server delay (optional)
        await new Promise((res) => setTimeout(res, 1200));
    };

    return (
        <>
            <Card
                className="
                    group rounded-2xl overflow-hidden bg-white border-none
                    shadow-sm hover:shadow-xl transition-all duration-300
                    hover:-translate-y-1 cursor-pointer
                "
            >
                {/* === IMAGE HEADER === */}
                <div className="relative w-full h-56 rounded-t-2xl overflow-hidden">
                    <Image
                        src={thumbnail}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />

                    {/* STATUS LABEL */}
                    <div
                        className={cn(
                            "absolute top-3 left-3 px-3 py-1 text-xs font-medium rounded-full shadow-md",
                            statusColors[status.toLowerCase() as keyof typeof statusColors] || "bg-neutral-700 text-white"
                        )}
                    >
                        {status}
                    </div>

                    {/* ACTION MENU */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <button
                                className="
                                    absolute top-3 right-3 p-2 rounded-full
                                    bg-black/50 backdrop-blur-md text-white
                                    hover:bg-black/70 transition shadow-lg
                                "
                            >
                                <MoreVertical size={12} />
                            </button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent className="w-40 bg-white/90 backdrop-blur-xl shadow-xl border rounded-lg">
                            <DropdownMenuItem
                                className="flex items-center gap-2 text-xs cursor-pointer"
                                onClick={() => router.push(`/projects/${id}`)}
                            >
                                <Eye size={12} /> View
                            </DropdownMenuItem>

                            <DropdownMenuItem
                                className="flex items-center gap-2 text-xs cursor-pointer"
                                onClick={() =>
                                    openEdit({ id, title, status, thumbnail, description })
                                }
                            >
                                <Pencil size={12} /> Edit
                            </DropdownMenuItem>

                            <DropdownMenuItem
                                className="flex items-center gap-2 text-xs cursor-pointer text-red-600"
                                onClick={() => setDeleteOpen(true)}
                            >
                                <Trash size={12} /> Delete
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <CardHeader className="bg-white pt-4 pb-3">
                    <CardTitle className="text-base font-semibold">{title}</CardTitle>
                </CardHeader>
            </Card>

            {/* Delete Confirmation Dialog */}
            <DeleteProjectDialog
                open={deleteOpen}
                setOpen={setDeleteOpen}
                projectTitle={title}
                onConfirm={onConfirmDelete}
            />
        </>
    );
}
