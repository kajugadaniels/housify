"use client";

import Image from "next/image";
import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

export default function ProjectDetailsGallery({ images }: { images: string[] }) {
    const [preview, setPreview] = useState<string | null>(null);

    if (!images || images.length === 0)
        return (
            <div className="p-6 text-neutral-500 text-sm italic">
                No gallery images provided.
            </div>
        );

    return (
        <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {images.map((img, i) => (
                    <div
                        key={i}
                        className="relative h-40 rounded-xl overflow-hidden cursor-pointer group"
                        onClick={() => setPreview(img)}
                    >
                        <Image
                            src={img}
                            alt="Project Image"
                            fill
                            className="object-cover group-hover:scale-105 transition-all duration-300"
                        />
                    </div>
                ))}
            </div>

            <Dialog open={!!preview} onOpenChange={() => setPreview(null)}>
                <DialogContent className="max-w-3xl">
                    {preview && (
                        <div className="relative w-full h-[70vh]">
                            <Image src={preview} alt="Preview" fill className="object-contain" />
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
}
