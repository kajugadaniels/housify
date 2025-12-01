"use client";

import React from "react";

interface Props {
    lat: number;
    lng: number;
    address?: string;
}

export default function ProjectMap({ lat, lng, address }: Props) {
    const q = `${lat},${lng}`;
    const src = `https://maps.google.com/maps?q=${q}&z=15&output=embed`;

    return (
        <div className="rounded-xl overflow-hidden border border-neutral-200 shadow-sm">
            <div className="w-full h-56">
                <iframe
                    title="project-location"
                    src={src}
                    className="w-full h-full"
                    loading="lazy"
                />
            </div>

            <div className="p-3 bg-white">
                <p className="text-sm font-medium">Location</p>
                <p className="text-sm text-neutral-600">{address}</p>
            </div>
        </div>
    );
}
