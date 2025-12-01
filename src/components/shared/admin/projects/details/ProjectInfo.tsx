import React from "react";
import Image from "next/image";
import { Progress } from "@/components/ui/progress";
import { Calendar, Users, FileText } from "lucide-react";

interface Props {
    title: string;
    client: string;
    budget: string;
    startDate: string;
    endDate?: string | null;
    progress: number;
    stats: { label: string; value: number }[];
    milestones: { id: number; title: string; date: string; completed: boolean }[];
    team: { id: number; name: string; role: string; avatar?: string }[];
    documents: { id: number; name: string; href: string }[];
}

export default function ProjectInfo({
    title,
    client,
    budget,
    startDate,
    endDate,
    progress,
    stats,
    milestones,
    team,
    documents,
}: Props) {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold">{title}</h1>
                    <p className="text-sm text-neutral-500 mt-1">Client: <span className="font-medium">{client}</span></p>
                </div>

                <div className="text-right">
                    <p className="text-sm text-neutral-500">Budget</p>
                    <p className="font-semibold">{budget}</p>
                </div>
            </div>

            <div className="rounded-xl p-4 bg-white border border-neutral-200 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <p className="text-sm text-neutral-500">Timeline</p>
                        <p className="font-medium">{new Date(startDate).toLocaleDateString()} {endDate ? `— ${new Date(endDate).toLocaleDateString()}` : "— ongoing"}</p>
                    </div>

                    <div className="w-1/2">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-sm text-neutral-500">Progress</p>
                            <p className="text-sm font-medium">{progress}%</p>
                        </div>
                        <Progress value={progress} />
                    </div>
                </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {stats.map((s) => (
                    <div key={s.label} className="rounded-lg p-3 bg-white border border-neutral-200 shadow-sm">
                        <p className="text-xs text-neutral-500">{s.label}</p>
                        <p className="text-lg font-semibold mt-1">{s.value}</p>
                    </div>
                ))}
            </div>

            {/* Milestones */}
            <div className="rounded-xl p-4 bg-white border border-neutral-200 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <h3 className="text-sm font-semibold">Milestones</h3>
                    </div>
                </div>

                <ul className="space-y-3">
                    {milestones.map((m) => (
                        <li key={m.id} className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">{m.title}</p>
                                <p className="text-xs text-neutral-500">{new Date(m.date).toLocaleDateString()}</p>
                            </div>
                            <div className={`text-sm font-medium ${m.completed ? "text-green-600" : "text-neutral-500"}`}>
                                {m.completed ? "Done" : "Pending"}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Team & Documents */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl p-4 bg-white border border-neutral-200 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <Users size={16} />
                            <h3 className="text-sm font-semibold">Team</h3>
                        </div>
                    </div>

                    <ul className="space-y-3">
                        {team.map((t) => (
                            <li key={t.id} className="flex items-center gap-3">
                                {t.avatar ? (
                                    <div className="relative w-10 h-10 rounded-full overflow-hidden">
                                        <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                                    </div>
                                ) : (
                                    <div className="w-10 h-10 rounded-full bg-neutral-200" />
                                )}
                                <div>
                                    <p className="font-medium">{t.name}</p>
                                    <p className="text-xs text-neutral-500">{t.role}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="rounded-xl p-4 bg-white border border-neutral-200 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <FileText size={16} />
                            <h3 className="text-sm font-semibold">Documents</h3>
                        </div>
                    </div>

                    <ul className="space-y-2">
                        {documents.map((d) => (
                            <li key={d.id}>
                                <a className="text-sm text-primary underline" href={d.href} target="_blank" rel="noreferrer">
                                    {d.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
