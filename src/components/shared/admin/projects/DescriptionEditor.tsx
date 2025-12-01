"use client";

import React from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

import {
    Bold,
    Italic,
    Underline,
    Strikethrough,
    Quote,
    Code,
    List,
    ListOrdered,
    Redo,
    Undo,
    Heading1,
    Heading2,
    Heading3,
    Heading4,
    AlignLeft,
    AlignCenter,
    AlignRight,
    Minus,
} from "lucide-react";

import { cn } from "@/lib/utils";

// ---- Toolbar Button Component ----
function ToolbarButton({ onClick, isActive, children }: any) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "p-2 rounded-md transition flex items-center justify-center",
                "hover:bg-neutral-200",
                isActive && "bg-neutral-300 shadow-inner"
            )}
        >
            {children}
        </button>
    );
}

// ---- MAIN EDITOR ----
interface DescriptionEditorProps {
    value: string;
    onChange: (val: string) => void;
}

export default function DescriptionEditor({ value, onChange }: DescriptionEditorProps) {
    const editor = useEditor({
        extensions: [StarterKit],
        content: value || "",
        immediatelyRender: false, // REQUIRED FOR NEXT.JS
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
        editorProps: {
            attributes: {
                class:
                    "prose prose-sm max-w-none min-h-[140px] px-4 py-3 rounded-lg border border-neutral-300 bg-white focus:outline-none",
            },
        },
    });

    if (!editor) return null;

    return (
        <div className="space-y-3 w-full">
            <label className="text-sm font-medium text-neutral-700">Project Description</label>

            {/* -------------------- TOOLBAR -------------------- */}
            <div
                className="
                    flex flex-wrap items-center gap-2 p-3 rounded-lg 
                    border border-neutral-300 bg-neutral-100
                "
            >
                {/* SECTION: TEXT STYLES */}
                <div className="flex items-center gap-1 pr-3 border-r border-neutral-300">
                    <ToolbarButton
                        onClick={() => editor.chain().focus().toggleBold().run()}
                        isActive={editor.isActive("bold")}
                    >
                        <Bold size={16} />
                    </ToolbarButton>

                    <ToolbarButton
                        onClick={() => editor.chain().focus().toggleItalic().run()}
                        isActive={editor.isActive("italic")}
                    >
                        <Italic size={16} />
                    </ToolbarButton>

                    <ToolbarButton
                        onClick={() => editor.chain().focus().toggleUnderline?.().run()}
                        isActive={editor.isActive("underline")}
                    >
                        <Underline size={16} />
                    </ToolbarButton>

                    <ToolbarButton
                        onClick={() => editor.chain().focus().toggleStrike().run()}
                        isActive={editor.isActive("strike")}
                    >
                        <Strikethrough size={16} />
                    </ToolbarButton>
                </div>

                {/* SECTION: HEADINGS */}
                <div className="flex items-center gap-1 pr-3 border-r border-neutral-300">
                    <ToolbarButton
                        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                        isActive={editor.isActive("heading", { level: 1 })}
                    >
                        <Heading1 size={16} />
                    </ToolbarButton>
                    <ToolbarButton
                        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                        isActive={editor.isActive("heading", { level: 2 })}
                    >
                        <Heading2 size={16} />
                    </ToolbarButton>
                    <ToolbarButton
                        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                        isActive={editor.isActive("heading", { level: 3 })}
                    >
                        <Heading3 size={16} />
                    </ToolbarButton>
                    <ToolbarButton
                        onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()}
                        isActive={editor.isActive("heading", { level: 4 })}
                    >
                        <Heading4 size={16} />
                    </ToolbarButton>
                </div>

                {/* SECTION: LISTS + BLOCKS */}
                <div className="flex items-center gap-1 pr-3 border-r border-neutral-300">
                    <ToolbarButton
                        onClick={() => editor.chain().focus().toggleBulletList().run()}
                        isActive={editor.isActive("bulletList")}
                    >
                        <List size={16} />
                    </ToolbarButton>

                    <ToolbarButton
                        onClick={() => editor.chain().focus().toggleOrderedList().run()}
                        isActive={editor.isActive("orderedList")}
                    >
                        <ListOrdered size={16} />
                    </ToolbarButton>

                    <ToolbarButton
                        onClick={() => editor.chain().focus().toggleBlockquote().run()}
                        isActive={editor.isActive("blockquote")}
                    >
                        <Quote size={16} />
                    </ToolbarButton>

                    <ToolbarButton
                        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
                        isActive={editor.isActive("codeBlock")}
                    >
                        <Code size={16} />
                    </ToolbarButton>

                    <ToolbarButton
                        onClick={() => editor.chain().focus().setHorizontalRule().run()}
                        isActive={false}
                    >
                        <Minus size={16} />
                    </ToolbarButton>
                </div>

                {/* SECTION: ALIGNMENTS */}
                <div className="flex items-center gap-1 pr-3 border-r border-neutral-300">
                    <ToolbarButton
                        onClick={() => editor.chain().focus().setTextAlign("left").run()}
                        isActive={editor.isActive({ textAlign: "left" })}
                    >
                        <AlignLeft size={16} />
                    </ToolbarButton>

                    <ToolbarButton
                        onClick={() => editor.chain().focus().setTextAlign("center").run()}
                        isActive={editor.isActive({ textAlign: "center" })}
                    >
                        <AlignCenter size={16} />
                    </ToolbarButton>

                    <ToolbarButton
                        onClick={() => editor.chain().focus().setTextAlign("right").run()}
                        isActive={editor.isActive({ textAlign: "right" })}
                    >
                        <AlignRight size={16} />
                    </ToolbarButton>
                </div>

                {/* SECTION: UNDO/REDO */}
                <div className="flex items-center gap-1">
                    <ToolbarButton onClick={() => editor.chain().focus().undo().run()} isActive={false}>
                        <Undo size={16} />
                    </ToolbarButton>
                    <ToolbarButton onClick={() => editor.chain().focus().redo().run()} isActive={false}>
                        <Redo size={16} />
                    </ToolbarButton>
                </div>
            </div>

            {/* -------------------- EDITOR AREA -------------------- */}
            <EditorContent editor={editor} className="rounded-lg" />
        </div>
    );
}
