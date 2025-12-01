"use client";

import React from "react";
import { X } from "lucide-react";
import { useProjectFilterStore } from "@/store/projectFilterStore";
import { Button } from "@/components/ui/button";

export default function FilterChips() {
    const { search, status, setSearch, setStatus, resetFilters, hasActiveFilters } =
        useProjectFilterStore();

    if (!hasActiveFilters()) return null;

    return (
        <div className="flex flex-wrap items-center gap-2 mb-4 animate-fade-in">
            {search && (
                <div
                    className="
                        px-3 py-1 bg-primary/10 text-primary rounded-full 
                        flex items-center gap-2 text-sm
                    "
                >
                    <span>Search: {search}</span>
                    <button
                        onClick={() => setSearch("")}
                        className="hover:text-primary/70 transition"
                    >
                        <X size={14} />
                    </button>
                </div>
            )}

            {status !== "all" && (
                <div
                    className="
                        px-3 py-1 bg-primary/10 text-primary rounded-full 
                        flex items-center gap-2 text-sm
                    "
                >
                    <span>Status: {status}</span>
                    <button
                        onClick={() => setStatus("all")}
                        className="hover:text-primary/70 transition"
                    >
                        <X size={14} />
                    </button>
                </div>
            )}

            {/* Reset All Filters Button */}
            <Button
                variant="ghost"
                size="sm"
                onClick={resetFilters}
                className="text-neutral-600 hover:text-neutral-900"
            >
                Reset Filters
            </Button>
        </div>
    );
}
