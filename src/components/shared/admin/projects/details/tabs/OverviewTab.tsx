"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";
import DescriptionEditor from "../../DescriptionEditor";

const statusColors = {
    completed: "bg-green-600 text-white",
    "in progress": "bg-blue-600 text-white",
    pending: "bg-amber-500 text-white",
};

export default function OverviewTab({ project }: any) {
    const [editMode, setEditMode] = useState(false);
    const [title, setTitle] = useState(project.title);
    const [description, setDescription] = useState(project.description);
    const [status, setStatus] = useState<"completed" | "in progress" | "pending">(project.status.toLowerCase());
    const [saving, setSaving] = useState(false);

    const saveChanges = () => {
        setSaving(true);
        setTimeout(() => {
            console.log("Updated project:", { title, description, status });
            setSaving(false);
            setEditMode(false);
        }, 800);
    };

    return (
        <div className="space-y-6 mt-8">

            {/* INLINE TITLE EDIT */}
            <div className="flex items-center justify-between">
                {editMode ? (
                    <Input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="text-xl font-semibold"
                    />
                ) : (
                    <h2 className="text-2xl font-semibold">{title}</h2>
                )}

                <Badge className={cn("px-3 py-1 capitalize", statusColors[status])}>
                    {status}
                </Badge>
            </div>

            {/* INLINE DESCRIPTION EDIT */}
            <div>
                <h3 className="text-lg font-medium mb-2">Description</h3>

                {editMode ? (
                    <DescriptionEditor value={description} onChange={setDescription} />
                ) : (
                    <div
                        className="prose prose-neutral max-w-none"
                        dangerouslySetInnerHTML={{ __html: description }}
                    />
                )}
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex gap-3">
                {editMode ? (
                    <>
                        <Button onClick={() => setEditMode(false)} variant="outline">
                            Cancel
                        </Button>
                        <Button disabled={saving} onClick={saveChanges}>
                            {saving ? "Saving..." : "Save Changes"}
                        </Button>
                    </>
                ) : (
                    <Button onClick={() => setEditMode(true)}>Edit</Button>
                )}
            </div>
        </div>
    );
}
