"use client";

import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, X } from "lucide-react";
import Image from "next/image";

interface DropzoneProps {
    images: string[];
    setImages: (imgs: string[]) => void;
}

export default function Dropzone({ images, setImages }: DropzoneProps) {
    const onDrop = useCallback(
        (acceptedFiles: File[]) => {
            const newImages = acceptedFiles.map((file) =>
                URL.createObjectURL(file)
            );
            setImages([...images, ...newImages]);
        },
        [images, setImages]
    );

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { "image/*": [] },
        multiple: true,
    });

    return (
        <div className="space-y-3">
            {/* Dropzone */}
            <div
                {...getRootProps()}
                className={`
                    border-2 border-dashed rounded-xl px-4 py-10 cursor-pointer transition
                    flex flex-col items-center justify-center text-center
                    ${
                        isDragActive
                            ? "border-primary bg-primary/10"
                            : "border-neutral-300 bg-neutral-100/50"
                    }
                    hover:bg-neutral-200/50
                `}
            >
                <input {...getInputProps()} />

                <UploadCloud size={32} className="text-neutral-500 mb-2" />

                {isDragActive ? (
                    <p className="text-sm font-medium text-neutral-700">
                        Drop files to upload
                    </p>
                ) : (
                    <div>
                        <p className="text-sm font-medium text-neutral-700">
                            Drag & drop images here
                        </p>
                        <p className="text-xs text-neutral-500">
                            Or click to select files
                        </p>
                    </div>
                )}
            </div>

            {/* Image Gallery */}
            {images.length > 0 && (
                <div className="grid grid-cols-3 gap-3">
                    {images.map((img, index) => (
                        <div
                            key={index}
                            className="relative h-28 rounded-lg overflow-hidden border"
                        >
                            <Image
                                src={img}
                                alt="Preview"
                                fill
                                className="object-cover"
                            />

                            {/* Remove Button */}
                            <button
                                className="
                                    absolute top-2 right-2 p-1 rounded-full
                                    bg-black/60 text-white hover:bg-black/80
                                    transition
                                "
                                onClick={() => {
                                    const updated = images.filter((_, i) => i !== index);
                                    setImages(updated);
                                }}
                            >
                                <X size={12} />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
