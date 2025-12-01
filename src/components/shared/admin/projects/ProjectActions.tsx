"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, SlidersHorizontal } from "lucide-react";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
    SheetFooter,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function ProjectActions() {
    const [open, setOpen] = useState(false);

    // Filters state
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");

    const applyFilters = () => {
        const filters = { search, status };
        console.log("Applied Filters:", filters);

        // 🔥 Later you'll use this to filter PROJECT_LIST or fetch from API.
        setOpen(false);
    };

    return (
        <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Manage Projects</h2>

            <div className="flex items-center gap-2">

                {/* FILTER BUTTON */}
                <Button
                    variant="outline"
                    className="gap-2"
                    onClick={() => setOpen(true)}
                >
                    <SlidersHorizontal size={16} />
                    Filter
                </Button>

                {/* ADD PROJECT BUTTON */}
                <Button
                    className="gap-2"
                    onClick={() => console.log("Open create project modal")}
                >
                    <Plus size={16} />
                    Add New Project
                </Button>
            </div>

            {/* RIGHT SIDEBAR FILTER SHEET */}
            <Sheet open={open} onOpenChange={setOpen}>
                <SheetContent
                    side="right"
                    className="
                        w-[320px] sm:w-[380px] 
                        bg-white/60 backdrop-blur-xl border-l border-white/20
                        shadow-[0_0_30px_rgba(0,0,0,0.12)]
                    "
                >
                    <SheetHeader>
                        <SheetTitle className="text-lg font-semibold">
                            Filter Projects
                        </SheetTitle>
                        <SheetDescription className="text-sm text-neutral-500">
                            Apply filters to refine your project results.
                        </SheetDescription>
                    </SheetHeader>

                    <div className="mt-6 space-y-6">

                        {/* SEARCH FILTER */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-neutral-700">
                                Search
                            </label>
                            <Input
                                placeholder="Search project by name..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="bg-white/40 backdrop-blur-md border-white/30"
                            />
                        </div>

                        {/* STATUS FILTER */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-neutral-700">
                                Status
                            </label>
                            <Select
                                value={status}
                                onValueChange={setStatus}
                            >
                                <SelectTrigger className="bg-white/40 backdrop-blur-md border-white/30">
                                    <SelectValue placeholder="Choose status" />
                                </SelectTrigger>

                                <SelectContent>
                                    <SelectItem value="all">All</SelectItem>
                                    <SelectItem value="pending">Pending</SelectItem>
                                    <SelectItem value="in-progress">In Progress</SelectItem>
                                    <SelectItem value="completed">Completed</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {/* APPLY BUTTON */}
                    <SheetFooter className="mt-8">
                        <Button
                            className="w-full"
                            onClick={applyFilters}
                        >
                            Apply Filters
                        </Button>
                    </SheetFooter>

                </SheetContent>
            </Sheet>
        </div>
    );
}
