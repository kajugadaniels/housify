"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

interface Props {
    images: string[];
    title?: string;
}

export default function ProjectGallery({ images, title }: Props) {
    const [index, setIndex] = useState(0);
    const [open, setOpen] = useState(false);

    const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
    const next = () => setIndex((i) => (i + 1) % images.length);

    return (
        <div className="space-y-3">
            <div className="rounded-2xl overflow-hidden border border-neutral-200 shadow-sm">
                <div className="relative w-full h-64 bg-neutral-100">
                    <Image src={images[index]} fill alt={`${title ?? "Project"} ${index + 1}`} className="object-cover" />
                </div>

                <div className="p-3 flex items-center gap-3 overflow-x-auto">
                    {images.map((img, i) => (
                        <button
                            key={i}
                            onClick={() => setIndex(i)}
                            className={`shrink-0 rounded-md overflow-hidden border ${i === index ? "ring-2 ring-primary" : "border-neutral-200"}`}
                            style={{ width: 88, height: 56 }}
                        >
                            <Image src={img} alt={`thumb-${i}`} fill className="object-cover" />
                        </button>
                    ))}
                </div>
            </div>

            {/* Fullscreen dialog */}
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="max-w-4xl p-0 bg-black/90">
                    <div className="relative w-full h-[70vh]">
                        <Image src={images[index]} fill alt={`fullscreen-${index}`} className="object-contain" />
                        <button onClick={() => setOpen(false)} className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white">
                            <X />
                        </button>

                        <div className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white cursor-pointer" onClick={prev}>
                            <ArrowLeft />
                        </div>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white cursor-pointer" onClick={next}>
                            <ArrowRight />
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            <div className="flex justify-end">
                <button onClick={() => setOpen(true)} className="text-sm text-primary">Open gallery</button>
            </div>
        </div>
    );
}
