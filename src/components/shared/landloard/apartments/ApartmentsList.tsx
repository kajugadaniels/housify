"use client";

import React from "react";
import ApartmentCard from "./ApartmentCard";
import ApartmentCardSkeleton from "./skeleton/ApartmentCardSkeleton";
import Filters from "./Filters";

/**
 * NOTE:
 * - This component now uses a static list of apartments (10 items) declared below.
 * - Search functionality was removed per your request.
 * - Filters (min/max price, beds) still apply to the static list.
 */

/* ---------- Static apartments (10) ---------- */
const STATIC_APARTMENTS = [
    {
        id: "apt-001",
        title: "Bright 1BR in Downtown",
        location: "Downtown, Kigali",
        image:
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80&auto=format&fit=crop",
        beds: 1,
        baths: 1,
        price: 420,
    },
    {
        id: "apt-002",
        title: "Modern Studio with City View",
        location: "Muhima, Kigali",
        image:
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format&fit=crop",
        beds: 0,
        baths: 1,
        price: 300,
    },
    {
        id: "apt-003",
        title: "Family 3BR Near Park",
        location: "Nyarugenge, Kigali",
        image:
            "https://images.unsplash.com/photo-1505691723518-36a73b4c89f7?w=1200&q=80&auto=format&fit=crop",
        beds: 3,
        baths: 2,
        price: 980,
    },
    {
        id: "apt-004",
        title: "Cozy 2BR - Quiet Street",
        location: "Kicukiro, Kigali",
        image:
            "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80&auto=format&fit=crop",
        beds: 2,
        baths: 1,
        price: 650,
    },
    {
        id: "apt-005",
        title: "Loft Apartment with Terrace",
        location: "Gisenyi",
        image:
            "https://images.unsplash.com/photo-1560448204-0f1b8b9b8c40?w=1200&q=80&auto=format&fit=crop",
        beds: 1,
        baths: 1,
        price: 560,
    },
    {
        id: "apt-006",
        title: "Sunny 2BR Near River",
        location: "Rubavu",
        image:
            "https://images.unsplash.com/photo-1598928506311-5726f6b6b3d0?w=1200&q=80&auto=format&fit=crop",
        beds: 2,
        baths: 1,
        price: 480,
    },
    {
        id: "apt-007",
        title: "Minimal Studio - Central",
        location: "Kigali City Centre",
        image:
            "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=80&auto=format&fit=crop",
        beds: 0,
        baths: 1,
        price: 350,
    },
    {
        id: "apt-008",
        title: "Spacious 4BR Family Home",
        location: "Gasabo",
        image:
            "https://images.unsplash.com/photo-1549187774-b4c69f08f1be?w=1200&q=80&auto=format&fit=crop",
        beds: 4,
        baths: 3,
        price: 1250,
    },
    {
        id: "apt-009",
        title: "Chic 1BR with Balcony",
        location: "Remera",
        image:
            "https://images.unsplash.com/photo-1600585154205-6c2b0a1c56e5?w=1200&q=80&auto=format&fit=crop",
        beds: 1,
        baths: 1,
        price: 520,
    },
    {
        id: "apt-010",
        title: "Elegant 2BR in Quiet Block",
        location: "Kacyiru",
        image:
            "https://images.unsplash.com/photo-1549187774-b4c69f08f1be?w=1200&q=80&auto=format&fit=crop",
        beds: 2,
        baths: 2,
        price: 720,
    },
];

export default function ApartmentsList() {
    const [loading, setLoading] = React.useState(true);
    const [minPrice, setMinPrice] = React.useState<number | "">("");
    const [maxPrice, setMaxPrice] = React.useState<number | "">("");
    const [beds, setBeds] = React.useState<number | "">("");
    const [apts, setApts] = React.useState<any[]>([]);

    React.useEffect(() => {
        // Use static apartments regardless of logged-in landlord.
        // Keep a brief skeleton delay for UX.
        const timer = setTimeout(() => {
            setApts(STATIC_APARTMENTS);
            setLoading(false);
        }, 400);

        return () => clearTimeout(timer);
    }, []);

    const onFilterChange = (state: { minPrice: number | ""; maxPrice: number | ""; beds: number | "" }) => {
        setMinPrice(state.minPrice);
        setMaxPrice(state.maxPrice);
        setBeds(state.beds);
    };

    const onReset = () => {
        setMinPrice("");
        setMaxPrice("");
        setBeds("");
    };

    const filtered = apts.filter((a) => {
        if (minPrice !== "" && a.price < Number(minPrice)) return false;
        if (maxPrice !== "" && a.price > Number(maxPrice)) return false;

        if (beds !== "") {
            if (beds === 3) {
                if (a.beds < 3) return false;
            } else {
                if (a.beds !== Number(beds)) return false;
            }
        }
        return true;
    });

    const onEdit = (id: string) => {
        window.location.href = `/landlord/apartments/${id}/edit`;
    };

    const onView = (id: string) => {
        window.location.href = `/landlord/apartments/${id}`;
    };

    return (
        <section>
            <div className="space-y-6">
                <div className="space-y-3">
                    {/* Filters row */}
                    <Filters
                        minPrice={minPrice}
                        maxPrice={maxPrice}
                        beds={beds}
                        onChange={onFilterChange}
                        onReset={onReset}
                    />
                </div>

                {/* List */}
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {Array.from({ length: 9 }).map((_, i) => (
                            <ApartmentCardSkeleton key={i} />
                        ))}
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filtered.length ? (
                                filtered.map((apt) => (
                                    <ApartmentCard key={apt.id} apartment={apt} onEdit={onEdit} onView={onView} />
                                ))
                            ) : (
                                <div className="col-span-full text-center py-20 text-neutral-500">
                                    No apartments found. Try adjusting your filters.
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}
