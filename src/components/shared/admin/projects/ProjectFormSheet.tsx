"use client";

import React, { useEffect, useState } from "react";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
    SheetFooter,
} from "@/components/ui/sheet";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "@/components/ui/select";

import Dropzone from "./Dropzone";
import DescriptionEditor from "./DescriptionEditor";

interface ProjectFormSheetProps {
    open: boolean;
    setOpen: (val: boolean) => void;
    mode?: "create" | "edit";
    defaultValues?: {
        id?: number;
        title?: string;
        status?: string;
        description?: string;
        images?: string[];
    };
}

export default function ProjectFormSheet({
    open,
    setOpen,
    mode = "create",
    defaultValues,
}: ProjectFormSheetProps) {
    const [title, setTitle] = useState("");
    const [status, setStatus] = useState("");
    const [description, setDescription] = useState("");
    const [images, setImages] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    /**
     * 🔥 SYNC FORM VALUES WHEN:
     * - Sheet opens in EDIT mode
     * - User selects a new project
     */
    useEffect(() => {
        if (open && mode === "edit" && defaultValues) {
            setTitle(defaultValues.title ?? "");
            setStatus(defaultValues.status ?? "");
            setDescription(defaultValues.description ?? "");
            setImages(defaultValues.images ?? []);
        }

        if (open && mode === "create") {
            setTitle("");
            setStatus("");
            setDescription("");
            setImages([]);
        }
    }, [open, mode, defaultValues]);

    /**
     * Cleanup object URLs (only if uploaded via Dropzone)
     */
    useEffect(() => {
        return () => {
            images.forEach((img) => {
                if (img.startsWith("blob:")) {
                    try {
                        URL.revokeObjectURL(img);
                    } catch {}
                }
            });
        };
    }, [images]);

    const handleSubmit = () => {
        if (loading) return;

        setLoading(true);

        setTimeout(() => {
            console.log("Submitted Project:", {
                id: defaultValues?.id,
                mode,
                title,
                status,
                description,
                images,
            });

            setLoading(false);
            setOpen(false);
        }, 1200);
    };

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetContent
                side="right"
                className="
                    w-[520px] sm:w-[500px]
                    bg-white backdrop-blur-xl
                    border-l border-neutral-200 shadow-xl
                    flex flex-col p-0
                "
            >
                {/* HEADER */}
                <div className="p-6 border-b border-neutral-200">
                    <SheetHeader>
                        <SheetTitle className="text-xl font-semibold">
                            {mode === "create" ? "Add New Project" : "Edit Project"}
                        </SheetTitle>
                        <SheetDescription className="text-sm">
                            Fill out the form below to save the project.
                        </SheetDescription>
                    </SheetHeader>
                </div>

                {/* FORM CONTENT */}
                <div className="flex-1 overflow-y-auto p-6 space-y-7">

                    {/* IMAGE UPLOAD */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Project Images</label>
                        <Dropzone images={images} setImages={setImages} />
                    </div>

                    {/* PROJECT TITLE */}
                    <div className="space-y-2 w-full">
                        <label className="text-sm font-medium">Project Title</label>
                        <Input
                            placeholder="Enter project title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full"
                        />
                    </div>

                    {/* STATUS */}
                    <div className="space-y-2 w-full">
                        <label className="text-sm font-medium">Status</label>
                        <Select value={status} onValueChange={setStatus}>
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Choose status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="in progress">In Progress</SelectItem>
                                <SelectItem value="completed">Completed</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* DESCRIPTION (RICH TEXT) */}
                    <div className="space-y-2 w-full">
                        <label className="text-sm font-medium">Description</label>
                        <DescriptionEditor value={description} onChange={setDescription} />
                    </div>
                </div>

                {/* FOOTER */}
                <SheetFooter
                    className="
                        p-4 border-t border-neutral-200 bg-white
                    "
                >
                    <div className="flex gap-3 w-full">
                        <Button
                            variant="outline"
                            className="w-1/2"
                            onClick={() => setOpen(false)}
                            disabled={loading}
                        >
                            Cancel
                        </Button>

                        <Button
                            className="w-1/2"
                            onClick={handleSubmit}
                            disabled={loading}
                        >
                            {loading ? "Saving..." : "Save Project"}
                        </Button>
                    </div>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}
