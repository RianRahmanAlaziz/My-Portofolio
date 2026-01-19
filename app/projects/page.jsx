"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import FixedButton from "@/components/ui/FixedButton";
import { ChevronLeft } from "lucide-react";
import ProjectCard from "@/components/layouts/ProjectCard";
import Hr from "@/components/ui/Hr";
import axiosInstance from "@/lib/axiosInstance";

/** ✅ taruh hook DI LUAR component */
function usePin(ref, topOffset = 80) {
    const [state, setState] = useState({ pinned: false, atEnd: false });

    useEffect(() => {
        if (!ref.current) return;

        const onScroll = () => {
            const rect = ref.current.getBoundingClientRect();
            const pinned = rect.top <= topOffset && rect.bottom > window.innerHeight;
            const atEnd = rect.bottom <= window.innerHeight;
            setState({ pinned, atEnd });
        };

        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [ref, topOffset]);

    return state;
}

export default function ProjectsPage() {
    const [projects, setProjects] = useState([]);
    const [categories, setCategories] = useState([]);
    const [activeCategory, setActiveCategory] = useState("0");

    useEffect(() => {
        axiosInstance
            .get("/api/projects")
            .then((res) => setProjects(res.data || []))
            .catch((err) => console.error(err));
    }, []);

    useEffect(() => {
        axiosInstance
            .get("/api/category")
            .then((res) => setCategories(res.data || []))
            .catch((err) => console.error(err));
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

    // ===== PINNED STACK (GSAP-like) =====
    const wrapRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: wrapRef,
        offset: ["start start", "end start"],
    });

    // scrub feel
    const progress = useSpring(scrollYProgress, {
        stiffness: 200,
        damping: 40,
        mass: 0.6,
    });

    const total = filteredProjects.length;
    const wrapMinHeight = total <= 1 ? "120vh" : `${total * 100}vh`;

    const topOffset = 80; // kira-kira top-20
    const pin = usePin(wrapRef, topOffset);


    function StackCard({ project, index, total }) {
        const steps = Math.max(1, total - 1);

        // === NEXT masuk dari bawah: 100% -> 0% pada segmen (index-1) -> index
        const y =
            index === 0
                ? useTransform(progress, [0, 1], ["0%", "0%"])
                : useTransform(
                    progress,
                    [(index - 1) / steps, index / steps],
                    ["100%", "0%"],
                );

        // === CURRENT shrink+rotate pada segmen index -> index+1
        const scale =
            index < total - 1
                ? useTransform(progress, [index / steps, (index + 1) / steps], [1, 0.7])
                : useTransform(progress, [0, 1], [1, 1]);

        const rotate =
            index < total - 1
                ? useTransform(progress, [index / steps, (index + 1) / steps], [0, 5])
                : useTransform(progress, [0, 1], [0, 0]);

        // next selalu di atas current saat masuk
        const zIndex = 10 + index;

        return (
            <motion.div className="absolute inset-0" style={{ y, zIndex }}>
                <motion.div
                    className="h-full w-full"
                    style={{ scale, rotate, transformOrigin: "center" }}
                >
                    <ProjectCard project={project} categories={categories} index={index} />
                </motion.div>
            </motion.div>
        );
    }

    return (
        <main className="overflow-x-hidden">
            <FixedButton href="/#projects">
                <ChevronLeft className="text-black pr-10" />
            </FixedButton>

            <div className="mt-16 flex flex-col justify-start items-center w-full pl-10 md:pl-32">
                <div className="flex justify-center items-center flex-col my-5 self-start">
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
            </div>

            {/* choose category */}
            <motion.div
                initial={{ opacity: 0, x: 200 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="flex flex-row justify-center items-start flex-wrap gap-3 md:gap-5 my-5 px-6 md:px-20"
            >
                {categoryOptions.map((category) => (
                    <button
                        key={category.id}
                        className={`px-2 md:px-4 py-2 rounded-lg cursor-pointer transition-all ease duration-300 focus:bg-[#fdfcfb] focus:text-[#101400] focus:ring focus:ring-[#101400] ${activeCategory === String(category.id)
                            ? "bg-[#fdfcfb] border-2 border-[#101400] text-[#101400] hover:bg-[#101400] hover:text-[#fdfcfb]"
                            : "bg-[#101400] text-[#fdfcfb] hover:bg-[#fdfcfb] hover:text-[#101400] border-2 hover:border-[#101400]"
                            }`}
                        onClick={() => setActiveCategory(String(category.id))}
                    >
                        {category.name}
                    </button>
                ))}
            </motion.div>

            <div
                ref={wrapRef}
                className="relative px-6 md:px-20 mt-10"
                style={{ minHeight: wrapMinHeight }}
            >
                <div className="relative h-[75vh] md:h-[78vh]">
                    <div
                        className="overflow-hidden rounded-3xl bg-transparent"
                        style={{
                            position: pin.pinned ? "fixed" : "absolute",
                            top: pin.pinned ? topOffset : pin.atEnd ? "auto" : topOffset,
                            bottom: pin.atEnd ? 0 : "auto",
                            left: 0,
                            right: 0,
                            height: "75vh",
                            paddingLeft: "1.5rem",
                            paddingRight: "1.5rem",
                        }}
                    >
                        <div className="relative h-full w-full">
                            {filteredProjects.map((project, index) => (
                                <StackCard
                                    key={project.id}
                                    project={project}
                                    index={index}
                                    total={filteredProjects.length}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

        </main>
    );
}
