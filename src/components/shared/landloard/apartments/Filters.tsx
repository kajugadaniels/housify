// src/components/shared/landlord/apartments/Filters.tsx
"use client";

import React from "react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Filters({
    minPrice,
    maxPrice,
    beds,
    onChange,
    onReset,
}: {
    minPrice: number | "";
    maxPrice: number | "";
    beds: number | "";
    onChange: (state: { minPrice: number | ""; maxPrice: number | ""; beds: number | "" }) => void;
    onReset: () => void;
}) {
    return (
        <div className="w-full max-w-2xl mx-auto flex flex-wrap items-center gap-3 justify-between">
            <div className="flex gap-2 items-center">
                <Input
                    placeholder="Min price"
                    type="number"
                    value={minPrice as any}
                    onChange={(e) => onChange({ minPrice: Number(e.target.value) || "", maxPrice, beds })}
                    className="w-28"
                />
                <Input
                    placeholder="Max price"
                    type="number"
                    value={maxPrice as any}
                    onChange={(e) => onChange({ minPrice, maxPrice: Number(e.target.value) || "", beds })}
                    className="w-28"
                />
            </div>

            <div className="flex items-center gap-2">
                <Select
                    value={beds === "" ? "any" : String(beds)}
                    onValueChange={(val) =>
                        onChange({
                            minPrice,
                            maxPrice,
                            beds: val === "any" ? "" : (Number(val) as any),
                        })
                    }
                >
                    <SelectTrigger className="w-36">
                        <SelectValue placeholder="Any beds" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="any">Any beds</SelectItem>
                        <SelectItem value="0">Studio</SelectItem>
                        <SelectItem value="1">1 bed</SelectItem>
                        <SelectItem value="2">2 beds</SelectItem>
                        <SelectItem value="3">3+ beds</SelectItem>
                    </SelectContent>
                </Select>

                <Button variant="outline" onClick={onReset}>
                    Reset
                </Button>
            </div>
        </div>
    );
}
