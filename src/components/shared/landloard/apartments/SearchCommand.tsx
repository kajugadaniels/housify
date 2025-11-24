"use client";

import React from "react";
import {
    Command,
    CommandInput,
    CommandList,
    CommandEmpty,
    CommandItem,
} from "@/components/ui/command";
import { APARTMENTS } from "@/constants/apartments";

export default function SearchCommand({
    onSelect,
}: {
    onSelect: (id: string) => void;
}) {
    const [query, setQuery] = React.useState("");

    const items = APARTMENTS.map((a) => ({
        id: a.id,
        label: a.title,
        subtitle: a.location,
    }));

    const filtered = query
        ? items.filter(
            (it) =>
                it.label.toLowerCase().includes(query.toLowerCase()) ||
                it.subtitle.toLowerCase().includes(query.toLowerCase())
        )
        : items;

    return (
        <div className="w-full max-w-2xl mx-auto">
            <Command className="rounded-xl border bg-white/50 backdrop-blur-sm border-neutral-200">
                <CommandInput
                    placeholder="Quick search — press / to jump here"
                    className="pl-3"
                    value={query}
                    onValueChange={(val) => setQuery(val)}
                />

                <CommandList>
                    <CommandEmpty>No results found.</CommandEmpty>

                    {filtered.map((item) => (
                        <CommandItem
                            key={item.id}
                            onSelect={() => {
                                setQuery("");
                                onSelect(item.id);
                            }}
                            className="flex flex-col items-start gap-0 py-2"
                        >
                            <span className="text-sm font-medium text-neutral-800">{item.label}</span>
                            <span className="text-xs text-neutral-500">{item.subtitle}</span>
                        </CommandItem>
                    ))}
                </CommandList>
            </Command>
        </div>
    );
}
