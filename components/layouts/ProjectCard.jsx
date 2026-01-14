"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ project }) {
    return (
        <div className="bg-[#1f1f26] rounded-3xl p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

                {/* IMAGE */}
                <div className="rounded-2xl overflow-hidden">
                    <img
                        src={`${process.env.NEXT_PUBLIC_API_URL.replace(
                            "/api",
                            ""
                        )}/assets/images/project/${project.thumbnail}`}
                        alt={project.title}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* CONTENT */}
                <div className="relative">

                    {/* CATEGORY */}
                    <p className="text-indigo-400 text-sm mb-2 uppercase tracking-wide">
                        {project.category?.name || "UI/UX"}
                    </p>

                    {/* TITLE */}
                    <h3 className="text-2xl md:text-3xl font-semibold text-white mb-4">
                        {project.title}
                    </h3>

                    {/* DESCRIPTION */}
                    <p className="text-gray-400 leading-relaxed mb-8">
                        {project.description}
                    </p>

                    {/* META */}
                    <div className="space-y-4 border-t border-white/10 pt-6">
                        <MetaRow label="Client" value={project.client} />
                        <MetaRow label="Completion Time" value={project.duration} />
                        <MetaRow
                            label="Tools"
                            value={Array.isArray(project.tools)
                                ? project.tools.join(", ")
                                : project.tools}
                        />
                    </div>

                    {/* BUTTON */}
                    <Link
                        href={`/projects/${project.slug}`}
                        className="absolute top-0 right-0 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition"
                    >
                        <ArrowUpRight size={20} />
                    </Link>
                </div>
            </div>
        </div>
    );
}

function MetaRow({ label, value }) {
    return (
        <div className="grid grid-cols-3 gap-4 text-sm">
            <p className="text-gray-300 uppercase">{label}</p>
            <p className="col-span-2 text-gray-400">{value}</p>
        </div>
    );
}
