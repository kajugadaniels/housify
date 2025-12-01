"use client";

import React, { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Bold, Italic, List, ListOrdered, Underline } from "lucide-react";
import { cn } from "@/lib/utils";

interface DescriptionEditorProps {
    value: string;
    onChange: (val: string) => void;
}

export default function DescriptionEditor({ value, onChange }: DescriptionEditorProps) {
    const editor = useEditor({
        extensions: [StarterKit],
        content: value || "",
        editorProps: {
            attributes: {
                class:
                    "prose prose-sm focus:outline-none min-h-[120px] w-full px-3 py-2 rounded-lg border border-neutral-300 bg-white",
            },
        },
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
    });

    if (!editor) return null;

    return (
        <div className="space-y-2 w-full">
            <label className="text-sm font-medium text-neutral-600">Description</label>

            {/* Toolbar */}
            <div
                className="
                    flex items-center gap-2 p-2 rounded-lg border border-neutral-300 bg-neutral-100
                "
            >
                <button
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    className={cn(
                        "p-2 rounded-md hover:bg-neutral-200 transition",
                        editor.isActive("bold") && "bg-neutral-300 font-bold"
                    )}
                >
                    <Bold size={16} />
                </button>

                <button
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    className={cn(
                        "p-2 rounded-md hover:bg-neutral-200 transition",
                        editor.isActive("italic") && "bg-neutral-300 font-bold"
                    )}
                >
                    <Italic size={16} />
                </button>

                <button
                    onClick={() => editor.chain().focus().toggleUnderline?.().run()}
                    className={cn(
                        "p-2 rounded-md hover:bg-neutral-200 transition",
                        editor.isActive("underline") && "bg-neutral-300 font-bold"
                    )}
                >
                    <Underline size={16} />
                </button>

                <button
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                    className={cn(
                        "p-2 rounded-md hover:bg-neutral-200 transition",
                        editor.isActive("bulletList") && "bg-neutral-300"
                    )}
                >
                    <List size={16} />
                </button>

                <button
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                    className={cn(
                        "p-2 rounded-md hover:bg-neutral-200 transition",
                        editor.isActive("orderedList") && "bg-neutral-300"
                    )}
                >
                    <ListOrdered size={16} />
                </button>
            </div>

            {/* Editor */}
            <EditorContent editor={editor} className="rounded-lg" />
        </div>
    );
}
