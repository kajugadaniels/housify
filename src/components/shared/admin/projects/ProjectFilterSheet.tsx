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
import { useProjectFilterStore } from "@/store/projectFilterStore";

interface ProjectFilterSheetProps {
    open: boolean;
    setOpen: (v: boolean) => void;
}

export default function ProjectFilterSheet({ open, setOpen }: ProjectFilterSheetProps) {
    const { search, status, setSearch, setStatus } = useProjectFilterStore();

    const applyFilters = () => {
        console.log("Filters applied:", { search, status });
        setOpen(false);
    };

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
                    p-0
                "
            >
                {/* Header */}
                <div className="p-6 border-b border-white/20">
                    <SheetHeader>
                        <SheetTitle className="text-lg font-semibold">Filter Projects</SheetTitle>
                        <SheetDescription className="text-sm text-neutral-500">
                            Refine project results with custom filters.
                        </SheetDescription>
                    </SheetHeader>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">

                    {/* Search */}
                    <div className="space-y-2 w-full">
                        <label className="text-sm font-medium text-neutral-700">Search</label>
                        <Input
                            placeholder="Search by project name..."
                            className="w-full bg-white/40 backdrop-blur-md border-white/30"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    {/* Status Filter */}
                    <div className="space-y-2 w-full">
                        <label className="text-sm font-medium text-neutral-700">Status</label>
                        <Select value={status} onValueChange={setStatus}>
                            <SelectTrigger className="w-full bg-white/40 backdrop-blur-md border-white/30">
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

                {/* Footer */}
                <SheetFooter className="p-4 border-t border-white/20 bg-white/40 backdrop-blur-xl mt-auto">
                    <div className="flex w-full gap-3">
                        <Button
                            variant="outline"
                            className="w-1/2"
                            onClick={() => setOpen(false)}
                        >
                            Cancel
                        </Button>

                        <Button className="w-1/2" onClick={applyFilters}>
                            Apply Filters
                        </Button>
                    </div>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}
