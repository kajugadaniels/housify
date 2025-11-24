"use client";

import React from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, MapPin, BedDouble, Bath } from "lucide-react";
import { cn } from "@/lib/utils";

type Apartment = {
    id: string;
    title: string;
    location: string;
    image: string;
    beds?: number;
    baths?: number;
    price?: number;
};

export default function ApartmentCard({
    apartment,
    onEdit,
    onView,
}: {
    apartment: Apartment;
    onEdit: (id: string) => void;
    onView: (id: string) => void;
}) {
    return (
        <Card
            className={cn(
                "group relative overflow-hidden rounded-2xl border bg-white/50 backdrop-blur-md shadow-lg",
                "hover:shadow-[0_12px_40px_rgba(2,6,23,0.08)] transition"
            )}
        >
            <div className="relative h-44 sm:h-44 w-full">
                <Image
                    src={apartment.image}
                    alt={apartment.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover"
                />
                <div className="absolute right-3 top-3 z-10">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <button
                                aria-label="Actions"
                                className="rounded-full bg-white/60 backdrop-blur-sm p-2 shadow-sm hover:brightness-95 transition"
                            >
                                <MoreHorizontal size={16} />
                            </button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent className="w-44">
                            <DropdownMenuItem
                                onSelect={() => onView(apartment.id)}
                            >
                                View details
                            </DropdownMenuItem>
                            <DropdownMenuItem
                                onSelect={() => onEdit(apartment.id)}
                            >
                                Edit
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>

            <CardHeader className="p-4 pt-3">
                <CardTitle className="text-sm sm:text-base font-semibold text-neutral-800">
                    {apartment.title}
                </CardTitle>
            </CardHeader>

            <CardContent className="pt-0 px-4 pb-4">
                <div className="flex items-center justify-between gap-3">
                    <div>
                        <div className="flex items-center gap-2 text-xs text-neutral-500">
                            <MapPin size={14} className="text-neutral-400" />
                            <span>{apartment.location}</span>
                        </div>

                        <div className="mt-2 flex items-center gap-3 text-xs text-neutral-500">
                            <div className="flex items-center gap-1">
                                <BedDouble size={14} />
                                <span>{apartment.beds ?? 0}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Bath size={14} />
                                <span>{apartment.baths ?? 0}</span>
                            </div>
                        </div>
                    </div>

                    <div className="text-right">
                        <div className="text-sm font-semibold text-neutral-900">
                            ${apartment.price}
                        </div>
                        <div className="text-xs text-neutral-500">/ month</div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
