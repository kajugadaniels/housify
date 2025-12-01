"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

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
    return (
        <Card className="hover:shadow-xl transition-all duration-300 overflow-hidden border-neutral-200/70">
            <div className="relative w-full h-40">
                <Image
                    src={thumbnail}
                    fill
                    alt={title}
                    className="object-cover"
                />
            </div>

            <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-semibold">{title}</CardTitle>
                    <Badge>{status}</Badge>
                </div>
            </CardHeader>

            <CardContent>
                <p className="text-xs text-neutral-500">{description}</p>
            </CardContent>
        </Card>
    );
}
