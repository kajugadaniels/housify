"use client";

import React from "react";
import Image from "next/image";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { MoreVertical, Eye, Pencil, Trash } from "lucide-react";
import { cn } from "@/lib/utils";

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
    // Status pill styles
    const statusColor =
        {
            completed: "bg-green-600 text-white",
            "in progress": "bg-blue-600 text-white",
            pending: "bg-amber-500 text-white",
        }[status.toLowerCase()] || "bg-neutral-700 text-white";

    return (
        <Card
            className="
                group rounded-2xl overflow-hidden
                bg-white border border-neutral-200
                shadow-sm hover:shadow-xl transition-all duration-300
                hover:-translate-y-1
            "
        >
            {/* === IMAGE HEADER === */}
            <div className="relative w-full h-40 rounded-t-2xl overflow-hidden">
                <Image
                    src={thumbnail}
                    alt={title}
                    fill
                    className="
                        object-cover
                        transition-transform duration-500
                        group-hover:scale-[1.05]
                    "
                />

                {/* STATUS LABEL (top-left or top-right) */}
                <div
                    className={cn(
                        "absolute top-3 left-3 px-3 py-1 text-xs font-medium rounded-full shadow-md",
                        statusColor
                    )}
                >
                    {status}
                </div>

                {/* ACTION MENU BUTTON */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button
                            className="
                                absolute top-3 right-3 p-2 rounded-full
                                bg-black/50 backdrop-blur-md text-white
                                hover:bg-black/70 transition
                                shadow-lg
                            "
                        >
                            <MoreVertical size={16} />
                        </button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent
                        className="
                            w-40 bg-white/90 backdrop-blur-xl shadow-xl
                            border border-neutral-200 rounded-lg
                        "
                    >
                        <DropdownMenuItem className="flex items-center gap-2">
                            <Eye size={16} /> View
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center gap-2">
                            <Pencil size={16} /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center text-red-600 gap-2">
                            <Trash size={16} /> Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            {/* === CONTENT === */}
            <CardHeader className="pt-4 pb-1">
                <CardTitle className="text-base font-semibold">
                    {title}
                </CardTitle>
            </CardHeader>

            <CardContent>
                <p className="text-sm text-neutral-600 leading-relaxed">
                    {description}
                </p>
            </CardContent>
        </Card>
    );
}
