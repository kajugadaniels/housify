"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { MoreVertical, Edit, Trash } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ProjectCardProps {
    title: string;
    status: string;
    thumbnail: string;
    description: string;
}

export default function ProjectCard({
    title,
    status,
    thumbnail,
    description,
}: ProjectCardProps) {
    const statusStyles: Record<string, string> = {
        Completed: "bg-emerald-50 border-emerald-200",
        "In Progress": "bg-blue-50 border-blue-200",
        Pending: "bg-amber-50 border-amber-200",
    };

    const badgeStyles: Record<string, string> = {
        Completed: "bg-emerald-500 hover:bg-emerald-600",
        "In Progress": "bg-blue-500 hover:bg-blue-600",
        Pending: "bg-amber-500 hover:bg-amber-600",
    };

    return (
        <Card
            className={`
                group overflow-hidden rounded-xl border 
                transition-all duration-300 
                hover:shadow-xl hover:-translate-y-1
                ${statusStyles[status] || "bg-white"}
            `}
        >
            {/* Image Section */}
            <div className="relative w-full h-44 overflow-hidden">
                <Image
                    src={thumbnail}
                    fill
                    alt={title}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
            </div>

            {/* Title + Menu */}
            <CardHeader className="pb-2 flex flex-row items-start justify-between">
                <div>
                    <CardTitle className="text-sm font-semibold">{title}</CardTitle>
                </div>

                <DropdownMenu>
                    <DropdownMenuTrigger className="p-2 rounded-md hover:bg-black/5 transition">
                        <MoreVertical size={16} />
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end" className="w-32">
                        <DropdownMenuItem
                            onClick={() => console.log("Edit project:", title)}
                            className="flex items-center gap-2"
                        >
                            <Edit size={14} />
                            Edit
                        </DropdownMenuItem>

                        <DropdownMenuItem
                            onClick={() => console.log("Delete project:", title)}
                            className="flex items-center gap-2 text-red-600 focus:text-red-600"
                        >
                            <Trash size={14} />
                            Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </CardHeader>

            {/* Status + Description */}
            <CardContent>
                <Badge className={`${badgeStyles[status]} text-white mb-2`}>
                    {status}
                </Badge>

                <p className="text-xs text-neutral-600 leading-relaxed mt-1">
                    {description}
                </p>
            </CardContent>
        </Card>
    );
}
