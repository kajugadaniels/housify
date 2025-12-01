"use client";

import { Button } from "@/components/ui/button";
import { UploadCloud } from "lucide-react";

export default function FilesTab({ project }: any) {
    return (
        <div className="mt-8 space-y-4">
            <Button className="gap-2">
                <UploadCloud size={16} /> Upload Files
            </Button>

            <p className="text-sm text-neutral-500">
                File system not connected yet.
            </p>
        </div>
    );
}
