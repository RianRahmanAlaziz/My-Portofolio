"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";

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
        thumbnail_url,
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
            className="rounded-3xl p-px bg-linear-to-br from-white/10 via-white/5 to-transparent">
            <div className="bg-[#2a2a31] rounded-3xl p-6 md:p-10 flex flex-col lg:flex-row gap-10 ">
                {/* IMAGE */}
                <div className="relative overflow-hidden rounded-2xl lg:w-1/2 ">
                    <Image
                        src={thumbnail_url}
                        alt={title || "Project"}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover "
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/35 via-black/0 to-black/10 pointer-events-none" />
                    {href !== "#" && (
                        <Link href={href} target="_blank" className="absolute inset-0" aria-label="Open project" />
                    )}
                </div>

                {/* CONTENT */}
                <div className="lg:w-1/2 flex flex-col justify-between">
                    {/* HEADER */}
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <p className="inline-flex w-fit items-center rounded-full border border-[#fdfcfb]  px-3 py-1 text-xs font-semibold text-[#fdfcfb] uppercase tracking-wider">
                                {categoryName}
                            </p>

                            <p className="mt-2 text-2xl md:text-4xl font-semibold leading-tight tracking-tight text-[#fdfcfb]">
                                {title}
                            </p>
                            {year && (
                                <p className="mt-2 text-sm text-[#fdfcfb]">{year}</p>
                            )}
                        </div>

                        {href !== "#" && (
                            <Link
                                href={href}
                                target="_blank"
                                className="hidden md:flex w-12 h-12 rounded-full items-center justify-center
                           border border-[#fdfcfb] bg-[#2a2a31] text-[#fdfcfb]
                           hover:bg-[#fdfcfb] hover:text-[#2a2a31] transition duration-300"
                                aria-label="Open project"
                            >
                                ↗
                            </Link>
                        )}
                    </div>

                    {/* DESCRIPTION */}
                    {desc && (
                        <p className="mt-6 text-[15px] md:text-base text-[#fdfcfb] leading-relaxed max-w-xl">
                            {desc}
                        </p>
                    )}

                    {/* META */}
                    <div className="mt-8 space-y-4 text-sm border-t border-[#fdfcfb] pt-6">
                        {toolsText && <MetaRow label="Tech" value={toolsText} />}
                        <div className="flex gap-3 pt-2">
                            {preview && (
                                <Link
                                    href={preview}
                                    target="_blank"
                                    className="px-4 py-2 rounded-full bg-[#fdfcfb] text-[#2a2a31] text-sm font-semibold hover:opacity-90 transition"
                                >
                                    Live Preview
                                </Link>
                            )}
                            {code && (
                                <Link
                                    href={code}
                                    target="_blank"
                                    className="px-4 py-2 rounded-full bg-[#2a2a31] text-[#fdfcfb] text-sm font-semibold border border-[#fdfcfb] hover:bg-white/10 transition"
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
            <span className="w-36 md:w-40 text-[11px] uppercase tracking-widest text-[#fdfcfb] ">
                {label}
            </span>
            <span className="text-[#fdfcfb] ">{value}</span>
        </div>
    );
}
