"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import FixedButton from "@/components/ui/FixedButton";
import Button from "@/components/ui/Button";
import Hr from "@/components/ui/Hr";
import axiosInstance from "@/lib/axiosInstance";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";

import useFixedPinY from "./useFixedPinY";
import StackCard from "./StackCard";

export default function ProjectsView() {
    const [projects, setProjects] = useState([]);
    const [categories, setCategories] = useState([]);
    const [activeCategory, setActiveCategory] = useState("0");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let alive = true;

        Promise.all([
            axiosInstance.get("/api/projects"),
            axiosInstance.get("/api/category"),
        ])
            .then(([projRes, catRes]) => {
                if (!alive) return;
                setProjects(projRes.data || []);
                setCategories(catRes.data || []);
            })
            .catch(console.error)
            .finally(() => alive && setLoading(false));

        return () => {
            alive = false;
        };
    }, []);

    const categoryOptions = useMemo(() => {
        return [
            { id: "0", name: "All" },
            ...(categories || []).map((c) => ({ ...c, id: String(c.id) })),
        ];
    }, [categories]);

    const filteredProjects = useMemo(() => {
        if (activeCategory === "0") return projects;
        return projects.filter((p) => String(p.category_id) === String(activeCategory));
    }, [projects, activeCategory]);

    const wrapRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: wrapRef,
        offset: ["start start", "end start"],
    });

    const progress = useSpring(scrollYProgress, {
        stiffness: 110,
        damping: 28,
        mass: 1.1,
    });

    const topOffset = 150;
    const cardH = 75;

    const total = filteredProjects.length;
    const wrapMinHeight =
        total <= 0 ? `calc(${cardH}vh + 40vh)` : total === 1 ? "120vh" : `${total * 100}vh`;

    const pinY = useFixedPinY(wrapRef, topOffset, cardH);

    return (
        <main
            style={{
                backgroundImage: "url('/images/bg-papper.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
            }}
            className="overflow-x-hidden"
        >
            <FixedButton href="/#projects">
                <FontAwesomeIcon icon={faChevronLeft} className="text-[#2a2a31] pr-10" />
            </FixedButton>

            <div className="mt-16 flex justify-between items-center w-full pl-10 md:pl-32 pr-10">
                <div className="flex flex-col my-5">
                    <Hr variant="long" />
                    <motion.h1
                        className="text-3xl font-bold mt-3"
                        initial={{ opacity: 0, x: -200 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7, type: "spring" }}
                    >
                        Other Note Worthy Projects
                    </motion.h1>
                </div>

                <motion.div
                    initial={{ y: 40, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, type: "spring" }}
                    className="mt-4 px-5 py-2"
                >
                    {/* ✅ penting pakai "/" */}
                    <Link href="/projects/archive">
                        <Button variation="primary">View In Archive</Button>
                    </Link>
                </motion.div>
            </div>

            {/* category */}
            <motion.div
                initial={{ opacity: 0, x: 200 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="flex flex-row justify-center items-start flex-wrap gap-3 md:gap-5 my-5 px-6 md:px-20"
            >
                {categoryOptions.map((category) => (
                    <button
                        key={category.id}
                        className={`px-2 md:px-4 py-2 rounded-lg cursor-pointer transition-all ease duration-300
              ${activeCategory === String(category.id)
                                ? "bg-[#fdfcfb] border-2 border-[#2a2a31] text-[#2a2a31] hover:bg-[#2a2a31] hover:text-[#fdfcfb]"
                                : "bg-[#2a2a31] text-[#fdfcfb] hover:bg-[#fdfcfb] hover:text-[#2a2a31] border-2 hover:border-[#2a2a31]"
                            }`}
                        onClick={() => setActiveCategory(String(category.id))}
                    >
                        {category.name}
                    </button>
                ))}
            </motion.div>

            {/* scroll area */}
            <div ref={wrapRef} className="relative px-6 mt-10" style={{ minHeight: wrapMinHeight }}>
                <div style={{ height: `${cardH}vh` }} />
            </div>

            {/* fixed viewport stack */}
            {!loading && total > 0 && (
                <motion.div
                    className="fixed left-0 right-0 z-20 pointer-events-none"
                    style={{ top: topOffset, height: `${cardH}vh`, y: pinY }}
                    initial={{ opacity: 0, x: 80 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ type: "spring", stiffness: 120, damping: 18 }}
                >
                    <div className="h-full px-6 pointer-events-auto">
                        <div className="relative h-full overflow-hidden rounded-3xl bg-transparent">
                            <div className="relative h-full w-full">
                                {filteredProjects.map((project, index) => (
                                    <StackCard
                                        key={project.id ?? `${project.title}-${index}`}
                                        project={project}
                                        index={index}
                                        total={total}
                                        progress={progress}
                                        categories={categories}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}

            {!loading && total === 0 && (
                <div className="px-6 md:px-20 py-16 text-center text-[#2a2a31]">
                    Tidak ada project untuk kategori ini.
                </div>
            )}
        </main>
    );
}
