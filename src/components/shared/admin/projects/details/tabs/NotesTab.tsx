"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import DescriptionEditor from "../../DescriptionEditor";

export default function NotesTab({ project }: any) {
    const [notes, setNotes] = useState(project.notes ?? "");
    const [saving, setSaving] = useState(false);

    const saveNotes = () => {
        setSaving(true);
        setTimeout(() => {
            console.log("Notes saved:", notes);
            setSaving(false);
        }, 700);
    };

    return (
        <div className="mt-8 space-y-6">
            <DescriptionEditor value={notes} onChange={setNotes} />

            <Button disabled={saving} onClick={saveNotes}>
                {saving ? "Saving..." : "Save Notes"}
            </Button>
        </div>
    );
}
