"use client";

import React from "react";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
    SheetFooter,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface ProjectFilterSheetProps {
    open: boolean;
    setOpen: (v: boolean) => void;
    search: string;
    setSearch: (v: string) => void;
    status: string;
    setStatus: (v: string) => void;
    applyFilters: () => void;
}

export default function ProjectFilterSheet({
    open,
    setOpen,
    search,
    setSearch,
    status,
    setStatus,
    applyFilters,
}: ProjectFilterSheetProps) {
    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetContent
                side="left"
                className="
                    w-[320px] sm:w-[380px]
                    flex flex-col
                    bg-white/60 backdrop-blur-xl 
                    border-r border-white/20
                    shadow-[4px_0_30px_rgba(0,0,0,0.1)]
                    animate-slide-in
                    p-0
                "
            >
                {/* HEADER */}
                <div className="p-6 border-b border-white/20">
                    <SheetHeader>
                        <SheetTitle className="text-lg font-semibold">
                            Filter Projects
                        </SheetTitle>
                        <SheetDescription className="text-sm text-neutral-500">
                            Apply filters to refine your results.
                        </SheetDescription>
                    </SheetHeader>
                </div>

                {/* CONTENT AREA */}
                <div
                    className="
                        flex-1 overflow-y-auto 
                        p-6 space-y-6
                    "
                >
                    {/* SEARCH */}
                    <div className="space-y-2 w-full">
                        <label className="text-sm font-medium text-neutral-700">
                            Search
                        </label>
                        <Input
                            className="
                                w-full bg-white/40 backdrop-blur-md 
                                border-white/30
                            "
                            placeholder="Search by project name..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    {/* STATUS */}
                    <div className="space-y-2 w-full">
                        <label className="text-sm font-medium text-neutral-700">
                            Status
                        </label>
                        <Select
                            value={status}
                            onValueChange={setStatus}
                        >
                            <SelectTrigger
                                className="
                                    w-full bg-white/40 backdrop-blur-md
                                    border-white/30
                                "
                            >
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

                {/* FIXED FOOTER BUTTONS */}
                <SheetFooter
                    className="
                        p-4
                        border-t border-white/20
                        bg-white/40 backdrop-blur-xl
                        mt-auto
                    "
                >
                    <div className="flex w-full gap-3">
                        <Button
                            className="w-full"
                            variant="outline"
                            onClick={() => setOpen(false)}
                        >
                            Cancel
                        </Button>

                        <Button
                            className="w-full"
                            onClick={applyFilters}
                        >
                            Apply Filters
                        </Button>
                    </div>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}
