"use client";

import React from "react";
import ApartmentCard from "./ApartmentCard";
import ApartmentCardSkeleton from "./skeleton/ApartmentCardSkeleton";
import SearchCommand from "./SearchCommand";
import Filters from "./Filters";
import { getApartmentsByIds } from "@/constants/apartments";
import { APARTMENTS } from "@/constants/apartments";

export default function ApartmentsList() {
    const [loading, setLoading] = React.useState(true);
    const [query, setQuery] = React.useState("");
    const [minPrice, setMinPrice] = React.useState<number | "">("");
    const [maxPrice, setMaxPrice] = React.useState<number | "">("");
    const [beds, setBeds] = React.useState<number | "">("");
    const [apts, setApts] = React.useState<any[]>([]);

    React.useEffect(() => {
        const stored = localStorage.getItem("housify_landlord");
        if (!stored) {
            setApts([]);
            setLoading(false);
            return;
        }
        const landlord = JSON.parse(stored);
        const fetched = getApartmentsByIds(landlord.apartments || []);
        // simulate load
        setTimeout(() => {
            setApts(fetched);
            setLoading(false);
        }, 600);
    }, []);

    // SearchCommand selection
    const onQuickSelect = (id: string) => {
        const a = APARTMENTS.find((x) => x.id === id);
        if (a) {
            window.location.href = `/landlord/apartments/${id}`;
        }
    };

    const onFilterChange = (state: { minPrice: number | ""; maxPrice: number | ""; beds: number | "" }) => {
        setMinPrice(state.minPrice);
        setMaxPrice(state.maxPrice);
        setBeds(state.beds);
    };

    const onReset = () => {
        setMinPrice("");
        setMaxPrice("");
        setBeds("");
        setQuery("");
    };

    const filtered = apts.filter((a) => {
        if (query) {
            const q = query.toLowerCase();
            if (!a.title.toLowerCase().includes(q) && !a.location.toLowerCase().includes(q)) return false;
        }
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
                    {/* Command palette search */}
                    <SearchCommand onSelect={onQuickSelect} />

                    {/* Small inline text input for query (keeps quick search plus inline) */}
                    <div className="max-w-2xl mx-auto">
                        <input
                            placeholder="Search title or location..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="mt-2 w-full rounded-xl border bg-white/50 backdrop-blur-sm border-neutral-200 px-3 py-2"
                        />
                    </div>

                    {/* Filters row */}
                    <Filters minPrice={minPrice} maxPrice={maxPrice} beds={beds} onChange={onFilterChange} onReset={onReset} />
                </div>

                {/* List */}
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {Array.from({ length: 6 }).map((_, i) => (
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
                                    No apartments found. Try adjusting your search or filters.
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}
