"use client";

import React from "react";
import {
    Command,
    CommandInput,
    CommandList,
    CommandEmpty,
    CommandItem,
} from "@/components/ui/command";
import { useRouter } from "next/navigation";
import { APARTMENTS } from "@/constants/apartments";

export default function SearchCommand({
    onSelect,
}: {
    onSelect: (id: string) => void;
}) {
    const [open, setOpen] = React.useState(false);
    const router = useRouter();

    // flatten searchable items
    const items = APARTMENTS.map((a) => ({
        id: a.id,
        label: a.title,
        subtitle: a.location,
    }));

    return (
        <div className="w-full max-w-2xl mx-auto">
            <Command
                className="rounded-xl border bg-white/50 backdrop-blur-sm border-neutral-200"
                onQueryChange={() => { }}
            >
                <CommandInput
                    placeholder="Quick search — press / to jump here"
                    className="pl-3"
                />
                <CommandList>
                    <CommandEmpty>No results found.</CommandEmpty>

                    {items.map((item) => (
                        <CommandItem
                            key={item.id}
                            onSelect={() => {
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
