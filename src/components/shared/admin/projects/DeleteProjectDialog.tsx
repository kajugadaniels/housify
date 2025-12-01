"use client";

import { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";

interface DeleteProjectDialogProps {
    open: boolean;
    setOpen: (v: boolean) => void;
    projectTitle: string;
    onConfirm: () => Promise<void>;
}

export default function DeleteProjectDialog({
    open,
    setOpen,
    projectTitle,
    onConfirm,
}: DeleteProjectDialogProps) {
    const [reasonType, setReasonType] = useState("");
    const [customReason, setCustomReason] = useState("");
    const [confirmation, setConfirmation] = useState("");
    const [loading, setLoading] = useState(false);

    const valid =
        (reasonType && reasonType !== "other") ||
        (reasonType === "other" && customReason.trim().length > 3);

    const isConfirmed = confirmation.trim() === projectTitle;

    const allowDelete = valid && isConfirmed;

    const handleDelete = async () => {
        if (!allowDelete) return;

        setLoading(true);
        await onConfirm();
        setLoading(false);
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="max-w-md rounded-xl">
                <DialogHeader>
                    <DialogTitle className="text-lg font-semibold text-red-600">
                        Confirm Project Deletion
                    </DialogTitle>
                    <DialogDescription>
                        You are about to delete <b>{projectTitle}</b>.  
                        This action is permanent and cannot be undone.
                    </DialogDescription>
                </DialogHeader>

                {/* REASON SELECTION */}
                <div className="space-y-3 mt-4">
                    <p className="text-sm font-medium">Why are you deleting this project?</p>

                    <RadioGroup value={reasonType} onValueChange={setReasonType} className="space-y-2">
                        <div className="flex items-center gap-2">
                            <RadioGroupItem value="duplicate" />
                            <label>Duplicate entry</label>
                        </div>

                        <div className="flex items-center gap-2">
                            <RadioGroupItem value="client-request" />
                            <label>Client requested removal</label>
                        </div>

                        <div className="flex items-center gap-2">
                            <RadioGroupItem value="outdated" />
                            <label>Project is no longer relevant</label>
                        </div>

                        <div className="flex items-center gap-2">
                            <RadioGroupItem value="other" />
                            <label>Other reason</label>
                        </div>
                    </RadioGroup>

                    {reasonType === "other" && (
                        <Textarea
                            placeholder="Type your reason..."
                            className="h-24"
                            value={customReason}
                            onChange={(e) => setCustomReason(e.target.value)}
                        />
                    )}
                </div>

                {/* CONFIRMATION TEXT */}
                <div className="mt-6">
                    <p className="text-sm mb-2">
                        To confirm, type the project name below:
                    </p>

                    <Input
                        placeholder={projectTitle}
                        value={confirmation}
                        onChange={(e) => setConfirmation(e.target.value)}
                    />

                    {!isConfirmed && confirmation.length > 0 && (
                        <p className="text-xs text-red-500 mt-1">
                            Project name does not match.
                        </p>
                    )}
                </div>

                <DialogFooter className="mt-6 flex gap-3">
                    <Button
                        variant="outline"
                        className="w-1/2"
                        onClick={() => setOpen(false)}
                        disabled={loading}
                    >
                        Cancel
                    </Button>

                    <Button
                        className="w-1/2 bg-red-600 hover:bg-red-700"
                        disabled={!allowDelete || loading}
                        onClick={handleDelete}
                    >
                        {loading ? "Deleting..." : "Delete"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
