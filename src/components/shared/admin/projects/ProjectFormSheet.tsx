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
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "@/components/ui/select";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProjectFormSheetProps {
    open: boolean;
    setOpen: (val: boolean) => void;
    mode?: "create" | "edit";
    defaultValues?: {
        id?: number;
        title?: string;
        status?: string;
        description?: string;
        thumbnail?: string;
    };
}

export default function ProjectFormSheet({
    open,
    setOpen,
    mode = "create",
    defaultValues,
}: ProjectFormSheetProps) {
    const [title, setTitle] = useState(defaultValues?.title ?? "");
    const [status, setStatus] = useState(defaultValues?.status ?? "");
    const [description, setDescription] = useState(defaultValues?.description ?? "");
    const [thumbnail, setThumbnail] = useState(defaultValues?.thumbnail ?? "");
    const [preview, setPreview] = useState(defaultValues?.thumbnail ?? "");
    const [loading, setLoading] = useState(false);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const url = URL.createObjectURL(file);
        setPreview(url);
        setThumbnail(url);
    };

    const handleSubmit = () => {
        setLoading(true);

        setTimeout(() => {
            console.log("Submitted project:", {
                title,
                status,
                description,
                thumbnail,
            });

            setLoading(false);
            setOpen(false);
        }, 1000);
    };

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetContent
                side="right"
                className="
                    w-[380px] sm:w-[420px]
                    bg-white/70 backdrop-blur-xl
                    border-l border-white/20 shadow-xl
                    flex flex-col p-0
                "
            >
                {/* HEADER */}
                <div className="p-6 border-b border-white/30">
                    <SheetHeader>
                        <SheetTitle className="text-xl font-semibold">
                            {mode === "create" ? "Add New Project" : "Edit Project"}
                        </SheetTitle>
                        <SheetDescription>
                            Fill out the form below to save the project.
                        </SheetDescription>
                    </SheetHeader>
                </div>

                {/* FORM BODY */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">

                    {/* IMAGE UPLOAD */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Project Thumbnail</label>

                        {preview ? (
                            <div className="relative w-full h-40 rounded-xl overflow-hidden border border-neutral-300">
                                <Image
                                    src={preview}
                                    alt="Preview"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        ) : (
                            <div
                                className="
                                    w-full h-40 rounded-xl bg-neutral-200/50 border border-neutral-300
                                    flex items-center justify-center text-neutral-500
                                "
                            >
                                No image selected
                            </div>
                        )}

                        <Input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="cursor-pointer"
                        />
                    </div>

                    {/* TITLE */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Project Title</label>
                        <Input
                            placeholder="Enter project title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full"
                        />
                    </div>

                    {/* STATUS */}
                    <div className="space-y-2">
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

                    {/* DESCRIPTION */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Description</label>
                        <Textarea
                            placeholder="Describe the project in a few sentences..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="resize-none h-28"
                        />
                    </div>
                </div>

                {/* FOOTER */}
                <SheetFooter
                    className="
                        p-4 border-t bg-white/50 backdrop-blur-xl
                        flex gap-3
                    "
                >
                    <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => setOpen(false)}
                    >
                        Cancel
                    </Button>

                    <Button
                        className="w-full"
                        disabled={loading}
                        onClick={handleSubmit}
                    >
                        {loading ? "Saving..." : "Save Project"}
                    </Button>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}
