"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import FixedButton from "@/components/ui/FixedButton";
import { ChevronLeft } from "lucide-react";
import ProjectCard from "@/components/layouts/ProjectCard";
import Hr from "@/components/ui/Hr";
import Button from "@/components/ui/Button";
import axiosInstance from "@/lib/axiosInstance";

export default function ProjectsPage() {
    const [projects, setProjects] = useState([]);
    const [categories, setCategories] = useState([]);
    const [activeCategory, setActiveCategory] = useState(0);

    useEffect(() => {
        axiosInstance.get("/api/projects")
            .then(res => setProjects(res.data))
            .catch(err => console.error(err));
    }, []);

    useEffect(() => {
        axiosInstance.get("/api/category")
            .then(res => setCategories(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <main className="overflow-hidden">
            <FixedButton href="/#projects">
                <ChevronLeft className="text-black pr-10" />
            </FixedButton>

            <div className="mt-16 flex flex-col justify-start items-center w-full pl-10 md:pl-32">
                <div className="flex justify-center items-center flex-col my-5 self-start">
                    <Hr variant="long"></Hr>
                    <motion.h1
                        className="text-3xl font-bold mt-3"
                        initial={{
                            opacity: 0,
                            x: -200,
                        }}
                        whileInView={{
                            opacity: 1,
                            x: 0,
                        }}
                        transition={{
                            delay: 0.7,
                            type: "spring",
                        }}>
                        Other Note Worthy Projects
                    </motion.h1>
                </div>
            </div>

            <div className="space-y-16 px-6 md:px-20 mt-10">

                <div className="bg-[#2a2a33] rounded-3xl p-6 md:p-10 flex flex-col lg:flex-row gap-10">

                    {/* IMAGE */}
                    <div className="relative overflow-hidden rounded-2xl lg:w-1/2 group">
                        <img
                            src="assets/imgs/work/img-1.png"
                            alt="Project"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <Link href="#" className="absolute inset-0" />
                    </div>

                    {/* CONTENT */}
                    <div className="lg:w-1/2 flex flex-col justify-between">

                        {/* HEADER */}
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <p className="text-sm text-purple-400 font-semibold uppercase tracking-wide">
                                    UI / UX
                                </p>
                                <h3 className="text-2xl md:text-3xl font-semibold text-white mt-2">
                                    E-commerce Website Redesign
                                </h3>
                            </div>

                            <Link
                                href="#"
                                className="hidden md:flex w-12 h-12 border border-white/20 rounded-full items-center justify-center text-white hover:bg-white hover:text-black transition"
                            >
                                ↗
                            </Link>
                        </div>

                        {/* DESCRIPTION */}
                        <p className="mt-6 text-gray-400 leading-relaxed max-w-xl">
                            Designed an interactive and engaging educational platform aimed at improving online
                            learning experiences, including intuitive navigation and interactive materials.
                        </p>

                        {/* META */}
                        <div className="mt-8 space-y-4 text-sm border-t border-white/10 pt-6">
                            <MetaRow label="Client" value="Conceptual JSC" />
                            <MetaRow label="Completion" value="6 months" />
                            <MetaRow label="Tools" value="Figma, Sketch, Photoshop" />
                        </div>

                    </div>
                </div>
            </div>

        </main>
    )
}

function MetaRow({ label, value }) {
    return (
        <div className="flex gap-6">
            <span className="w-40 text-xs uppercase text-gray-300">
                {label}
            </span>
            <span className="text-gray-400">
                {value}
            </span>
        </div>
    );
}

