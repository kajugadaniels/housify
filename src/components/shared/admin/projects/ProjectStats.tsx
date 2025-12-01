"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ClipboardList, Loader, CheckCircle, Clock } from "lucide-react";

const stats = [
    { title: "All Projects", value: 128, icon: ClipboardList },
    { title: "Pending", value: 12, icon: Clock },
    { title: "In Progress", value: 34, icon: Loader },
    { title: "Completed", value: 82, icon: CheckCircle },
];

export default function ProjectStats() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((item, index) => {
                const Icon = item.icon;
                return (
                    <Card
                        key={index}
                        className="hover:shadow-lg transition-all duration-300 border-neutral-200/60"
                    >
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
                            <Icon className="w-5 h-5 text-primary" />
                        </CardHeader>
                        <CardContent>
                            <p className="text-2xl font-semibold">{item.value}</p>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}
