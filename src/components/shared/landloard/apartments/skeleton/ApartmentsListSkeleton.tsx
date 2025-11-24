"use client";

import React from "react";
import ApartmentCardSkeleton from "./ApartmentCardSkeleton";

export default function ApartmentsListSkeleton() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
                <ApartmentCardSkeleton key={i} />
            ))}
        </div>
    );
}
