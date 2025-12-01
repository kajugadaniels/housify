"use client";

import React, { useState, useCallback } from "react";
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
import { useDropzone } from "react-dropzone";
import { X } from "lucide-react";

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
    const [title, setTitle] = useState(defaultValues?.title ?? "");
    const [status, setStatus] = useState(defaultValues?.status ?? "");
    const [description, setDescription] = useState(defaultValues?.description ?? "");
    const [images, setImages] = useState<string[]>(defaultValues?.images ?? []);
    const [loading, setLoading] = useState(false);

    // --- Drag & Drop Handler ---
    const onDrop = useCallback((acceptedFiles: File[]) => {
        const mapped = acceptedFiles.map((file) => URL.createObjectURL(file));
        setImages((prev) => [...prev, ...mapped]);
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { "image/*": [] },
        multiple: true,
    });

    // --- Remove Image ---
    const removeImage = (index: number) => {
        setImages(images.filter((_, i) => i !== index));
    };

    // --- Submit ---
    const handleSubmit = () => {
        if (loading) return;

        setLoading(true);

        setTimeout(() => {
            console.log("Project Saved:", {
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
                    w-[380px] sm:w-[450px]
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
                            Enter project details and upload images.
                        </SheetDescription>
                    </SheetHeader>
                </div>

                {/* BODY */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">

                    {/* DROPZONE */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Project Images</label>

                        <div
                            {...getRootProps()}
                            className={`
                                rounded-xl border-2 border-dashed p-6 cursor-pointer
                                transition-all duration-300
                                ${
                                    isDragActive
                                        ? "border-primary bg-primary/10"
                                        : "border-neutral-300 bg-white/40 backdrop-blur-sm"
                                }
                            `}
                        >
                            <input {...getInputProps()} />

                            <div className="text-center text-neutral-600 text-sm">
                                {isDragActive ? (
                                    <p>Drop images here...</p>
                                ) : (
                                    <p>
                                        Drag & drop images here or{" "}
                                        <span className="text-primary font-medium">browse</span>
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* IMAGE GALLERY */}
                        {images.length > 0 && (
                            <div className="grid grid-cols-3 gap-3 mt-3">
                                {images.map((img, index) => (
                                    <div
                                        key={index}
                                        className="relative w-full h-24 rounded-lg overflow-hidden border"
                                    >
                                        <Image
                                            src={img}
                                            alt="preview"
                                            fill
                                            className="object-cover"
                                        />

                                        {/* Remove Button */}
                                        <button
                                            className="
                                                absolute top-1 right-1
                                                bg-black/60 hover:bg-black/80
                                                text-white p-1 rounded-full
                                            "
                                            onClick={() => removeImage(index)}
                                        >
                                            <X size={12} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* TITLE */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Project Title</label>
                        <Input
                            placeholder="Enter project title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>

                    {/* STATUS */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Status</label>
                        <Select value={status} onValueChange={setStatus}>
                            <SelectTrigger>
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
                            placeholder="Describe the project..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="h-28 resize-none"
                        />
                    </div>
                </div>

                {/* FOOTER */}
                <SheetFooter
                    className="
                        p-4 border-t bg-white/50 backdrop-blur-xl
                        flex gap-3 w-full
                    "
                >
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
