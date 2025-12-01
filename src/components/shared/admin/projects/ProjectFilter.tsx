"use client";

import React, { useState } from "react";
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
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface ProjectFilterProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onApply: (filters: { search: string; status: string }) => void;
}

export default function ProjectFilter({ open, onOpenChange, onApply }: ProjectFilterProps) {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");

    const handleApply = () => {
        onApply({ search, status });
        onOpenChange(false);
    };

    const handleCancel = () => {
        setSearch("");
        setStatus("");
        onOpenChange(false);
    };

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent
                side="left"
                className="
                    w-[320px] sm:w-[380px] 
                    bg-white/60 backdrop-blur-xl border-r border-white/20 
                    shadow-[0_0_30px_rgba(0,0,0,0.10)]
                    flex flex-col justify-between p-0
                "
            >
                {/* HEADER */}
                <div className="p-6 border-b border-white/20">
                    <SheetHeader>
                        <SheetTitle className="text-lg font-semibold">Filter Projects</SheetTitle>
                        <SheetDescription className="text-sm text-neutral-600">
                            Refine your project list with filters
                        </SheetDescription>
                    </SheetHeader>
                </div>

                {/* BODY */}
                <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">

                    {/* SEARCH */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-neutral-700">
                            Search
                        </label>
                        <Input
                            placeholder="Search by project name..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="bg-white/40 backdrop-blur-md border-white/30"
                        />
                    </div>

                    {/* STATUS */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-neutral-700">
                            Status
                        </label>
                        <Select value={status} onValueChange={setStatus}>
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

                {/* FIXED FOOTER */}
                <SheetFooter className="border-t border-white/20 p-4 bg-white/50 backdrop-blur-xl">
                    <div className="flex items-center w-full gap-3">
                        <Button
                            variant="outline"
                            onClick={handleCancel}
                            className="w-1/2"
                        >
                            Cancel
                        </Button>

                        <Button
                            className="w-1/2"
                            onClick={handleApply}
                        >
                            Apply
                        </Button>
                    </div>
                </SheetFooter>

            </SheetContent>
        </Sheet>
    );
}
