"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { MoreVertical, Eye, Pencil, Trash } from "lucide-react";
import Image from "next/image";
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

    // Dynamic status styles
    const statusStyle = {
        completed: "bg-green-50 border-green-200 shadow-[0_4px_20px_rgba(0,200,0,0.15)]",
        "in progress": "bg-blue-50 border-blue-200 shadow-[0_4px_20px_rgba(0,120,255,0.15)]",
        pending: "bg-amber-50 border-amber-200 shadow-[0_4px_20px_rgba(255,180,0,0.15)]",
    }[status.toLowerCase()] || "bg-white";

    return (
        <Card
            className={cn(
                "overflow-hidden rounded-xl border backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
                statusStyle
            )}
        >
            {/* IMAGE HEADER */}
            <div className="relative w-full h-40 overflow-hidden">
                <Image
                    src={thumbnail}
                    fill
                    alt={title}
                    className="object-cover"
                />

                {/* ACTION BUTTON INSIDE IMAGE */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button
                            className="
                                absolute top-3 right-3 p-2 rounded-full 
                                bg-linear-to-br from-primary to-primary/60
                                shadow-lg text-white hover:scale-105 transition
                            "
                        >
                            <MoreVertical size={16} />
                        </button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent className="w-40 bg-white/90 backdrop-blur-xl border border-white/20 shadow-xl">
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

            <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-semibold">{title}</CardTitle>
                    <Badge>{status}</Badge>
                </div>
            </CardHeader>

            <CardContent>
                <p className="text-xs text-neutral-600">{description}</p>
            </CardContent>
        </Card>
    );
}
