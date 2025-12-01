"use client";

export default function ProjectDetailsDescription({ html }: { html: string }) {
    return (
        <div className="p-6 rounded-xl border bg-white shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Description</h2>

            <div
                className="prose prose-neutral max-w-none"
                dangerouslySetInnerHTML={{ __html: html }}
            />
        </div>
    );
}
