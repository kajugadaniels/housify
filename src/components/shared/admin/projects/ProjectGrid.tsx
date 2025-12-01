"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

const projects = [
    {
        id: 1,
        title: "Luxury Apartments – Downtown",
        status: "In Progress",
        thumbnail: "/bg-auth.jpg",
        description: "High-end apartment project located in the city center.",
    },
    {
        id: 2,
        title: "Riverside Villas",
        status: "Completed",
        thumbnail: "/bg-auth.jpg",
        description: "Exclusive modern villas on the riverside.",
    },
    {
        id: 3,
        title: "Office Tower Renovation",
        status: "Pending",
        thumbnail: "/bg-auth.jpg",
        description: "Full renovation of a 12-floor business tower.",
    },
    {
        id: 4,
        title: "Office Tower Renovation",
        status: "Pending",
        thumbnail: "/bg-auth.jpg",
        description: "Full renovation of a 12-floor business tower.",
    },
];

export default function ProjectGrid() {
    return (
        <div>
            <h2 className="text-lg font-semibold mb-4">All Projects</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {projects.map((p) => (
                    <Card
                        key={p.id}
                        className="hover:shadow-xl transition-all duration-300 overflow-hidden border-neutral-200/70"
                    >
                        <div className="relative w-full h-40">
                            <Image
                                src={p.thumbnail}
                                fill
                                alt={p.title}
                                className="object-cover"
                            />
                        </div>

                        <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-sm font-semibold">{p.title}</CardTitle>
                                <Badge>{p.status}</Badge>
                            </div>
                        </CardHeader>

                        <CardContent>
                            <p className="text-xs text-neutral-500">{p.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
