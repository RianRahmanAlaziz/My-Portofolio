"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ProjectCard({ project, categories = [], index = 0 }) {
    const {
        title,
        desc,
        thumbnail,
        gambar,
        tech,
        preview,
        code,
        year,
        category_id,
    } = project || {};

    // cari nama kategori dari categories
    const categoryName =
        categories.find((c) => String(c.id) === String(category_id))?.name || "Project";

    // URL gambar (sesuaikan dengan server kamu)
    // contoh: https://api.domain.com/storage/thumbnails/...
    const ASSET = process.env.NEXT_PUBLIC_ASSET_URL || "";

    const imgSrc =
        thumbnail
            ? `${ASSET}/${thumbnail}`
            : gambar?.[0]
                ? `${ASSET}/assets/images/project/${gambar[0]}`
                : "assets/images/project/img-1.png";

    const href = preview || code || "#";
    const toolsText = Array.isArray(tech) ? tech.join(", ") : "";

    return (
        <motion.div
            className="rounded-3xl p-px bg-gradient-to-br from-white/10 via-white/5 to-transparent">
            <div className="bg-[#141823] rounded-3xl p-6 md:p-10 flex flex-col lg:flex-row gap-10 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
                {/* IMAGE */}
                <div className="relative overflow-hidden rounded-2xl lg:w-1/2 group">
                    <img
                        src={imgSrc}
                        alt={title || "Project"}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/10 pointer-events-none" />
                    {href !== "#" && (
                        <Link href={href} target="_blank" className="absolute inset-0" aria-label="Open project" />
                    )}
                </div>

                {/* CONTENT */}
                <div className="lg:w-1/2 flex flex-col justify-between">
                    {/* HEADER */}
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <p className="inline-flex w-fit items-center rounded-full bg-purple-500/15 px-3 py-1 text-xs font-semibold text-purple-300 uppercase tracking-wider">
                                {categoryName}
                            </p>

                            <h3 className="text-2xl md:text-4xl font-semibold text-white mt-2 leading-tight tracking-tight">
                                {title}
                            </h3>

                            {year && (
                                <p className="mt-2 text-sm text-slate-400">{year}</p>
                            )}
                        </div>

                        {href !== "#" && (
                            <Link
                                href={href}
                                target="_blank"
                                className="hidden md:flex w-12 h-12 rounded-full items-center justify-center
                           border border-white/10 bg-white/5 text-white/90
                           hover:bg-white hover:text-black transition duration-300"
                                aria-label="Open project"
                            >
                                ↗
                            </Link>
                        )}
                    </div>

                    {/* DESCRIPTION */}
                    {desc && (
                        <p className="mt-6 text-[15px] md:text-base text-slate-300/80 leading-relaxed max-w-xl">
                            {desc}
                        </p>
                    )}

                    {/* META */}
                    <div className="mt-8 space-y-4 text-sm border-t border-white/10 pt-6">
                        <MetaRow label="Status" value={project?.status || "-"} />
                        {toolsText && <MetaRow label="Tech" value={toolsText} />}
                        <div className="flex gap-3 pt-2">
                            {preview && (
                                <Link
                                    href={preview}
                                    target="_blank"
                                    className="px-4 py-2 rounded-full bg-white text-black text-sm font-semibold hover:opacity-90 transition"
                                >
                                    Live Preview
                                </Link>
                            )}
                            {code && (
                                <Link
                                    href={code}
                                    target="_blank"
                                    className="px-4 py-2 rounded-full bg-white/5 text-white text-sm font-semibold border border-white/10 hover:bg-white/10 transition"
                                >
                                    Source Code
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

function MetaRow({ label, value }) {
    return (
        <div className="flex gap-6 items-start">
            <span className="w-36 md:w-40 text-[11px] uppercase tracking-widest text-slate-400">
                {label}
            </span>
            <span className="text-slate-200/80">{value}</span>
        </div>
    );
}
