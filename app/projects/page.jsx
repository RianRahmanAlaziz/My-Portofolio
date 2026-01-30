"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import FixedButton from "@/components/ui/FixedButton";
import Button from "@/components/ui/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import ProjectCard from "@/components/layouts/ProjectCard";
import Hr from "@/components/ui/Hr";
import axiosInstance from "@/lib/axiosInstance";
import Link from "next/link";

function SkeletonCard() {
    return (
        <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0.4 }}
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
        >
            <div className="h-full w-full rounded-3xl bg-[#1c1f17] p-6">
                <div className="h-6 w-1/3 bg-[#2a2a31] rounded mb-4" />
                <div className="h-4 w-2/3 bg-[#2a2a31] rounded mb-3" />
                <div className="h-4 w-1/2 bg-[#2a2a31] rounded mb-6" />
                <div className="h-full w-full bg-[#2a2a31] rounded-xl" />
            </div>
        </motion.div>
    );
}


function useFixedPinY(ref, topOffset = 80, heightVh = 75) {
    const [y, setY] = useState(0);

    useEffect(() => {
        if (!ref.current) return;

        let raf = 0;

        const calc = () => {
            const el = ref.current;
            const rect = el.getBoundingClientRect();

            const viewportH = window.innerHeight;
            const pinH = (heightVh / 100) * viewportH;

            // 1) sebelum section nyentuh topOffset -> viewport ikut turun (natural)
            if (rect.top > topOffset) {
                setY(rect.top - topOffset);
                return;
            }

            // 2) setelah section habis -> viewport turun sampai "nempel" di bawah section
            // posisi top viewport maksimum = rect.bottom - pinH
            const bottomLimitTop = rect.bottom - pinH;

            if (bottomLimitTop < topOffset) {
                setY(bottomLimitTop - topOffset);
                return;
            }

            // 3) sedang di area pin -> y = 0 (bener-bener pinned)
            setY(0);
        };

        const onScroll = () => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(calc);
        };

        calc();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [ref, topOffset, heightVh]);

    return y;
}

export default function ProjectsPage() {
    const [projects, setProjects] = useState([]);
    const [categories, setCategories] = useState([]);
    const [activeCategory, setActiveCategory] = useState("0");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            axiosInstance.get("/api/projects"),
            axiosInstance.get("/api/category"),
        ])
            .then(([projRes, catRes]) => {
                setProjects(projRes.data || []);
                setCategories(catRes.data || []);
            })
            .catch((err) => console.error(err))
            .finally(() => {
                setLoading(false); // ✅ baru matiin loading di sini
            });
    }, []);



    const categoryOptions = useMemo(() => {
        return [{ id: "0", name: "All" }, ...(categories || []).map((c) => ({ ...c, id: String(c.id) }))];
    }, [categories]);

    const filteredProjects = useMemo(() => {
        if (activeCategory === "0") return projects;
        return projects.filter((p) => String(p.category_id) === String(activeCategory));
    }, [projects, activeCategory]);

    // ===== SCROLL PROGRESS untuk animasi stack =====
    const wrapRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: wrapRef,
        offset: ["start start", "end start"],
    });

    // scrub feel (halusin biar smooth)
    const progress = useSpring(scrollYProgress, {
        stiffness: 110,
        damping: 28,
        mass: 1.1,
    });

    const total = filteredProjects.length;
    const wrapMinHeight = total <= 1 ? "120vh" : `${total * 100}vh`;

    const topOffset = 150; // jarak dari atas (mis. navbar)
    const cardH = 75; // tinggi viewport card (vh)

    // ✅ ini yang bikin pin halus tanpa patah
    const pinY = useFixedPinY(wrapRef, topOffset, cardH);

    function StackCard({ project, index, total }) {
        const steps = Math.max(1, total - 1);

        // NEXT masuk dari bawah
        const y =
            index === 0
                ? useTransform(progress, [0, 1], ["0%", "0%"])
                : useTransform(progress, [(index - 1) / steps, index / steps], ["110%", "0%"]);

        // CURRENT shrink halus (jangan terlalu kecil biar nggak “kaget”)
        const scale =
            index < total - 1
                ? useTransform(progress, [index / steps, (index + 1) / steps], [1, 0.86])
                : useTransform(progress, [0, 1], [1, 1]);


        // tambahin opacity biar transisi lebih lembut
        const opacity =
            index < total - 1
                ? useTransform(progress, [index / steps, (index + 1) / steps], [1, 0.5])
                : 1;



        const zIndex = 10 + index;

        return (
            <motion.div className="absolute inset-0 will-change-transform" style={{ y, zIndex, opacity }}>
                <motion.div
                    className="h-full w-full will-change-transform"
                    style={{ scale, transformOrigin: "center bottom" }}
                >
                    <ProjectCard project={project} categories={categories} index={index} />
                </motion.div>
            </motion.div>
        );
    }

    return (
        <main className="overflow-x-hidden">
            <FixedButton href="/#projects">
                <FontAwesomeIcon
                    icon={faChevronLeft}
                    className="text-[#2a2a31] pr-10"
                />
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
                    transition={{
                        delay: 0.3,
                        type: "spring",
                    }}
                    className="mt-4 px-5 py-2">
                    <Link href="projects/archive">
                        <Button variation="primary">
                            View In Archive
                        </Button>
                    </Link>

                </motion.div>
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
                        className={`px-2 md:px-4 py-2 rounded-lg cursor-pointer transition-all ease duration-300 focus:bg-[#fdfcfb] focus:text-[#2a2a31] focus:ring focus:ring-[#2a2a31] ${activeCategory === String(category.id)
                            ? "bg-[#fdfcfb] border-2 border-[#2a2a31] text-[#2a2a31] hover:bg-[#2a2a31] hover:text-[#fdfcfb]"
                            : "bg-[#2a2a31] text-[#fdfcfb] hover:bg-[#fdfcfb] hover:text-[#2a2a31] border-2 hover:border-[#2a2a31]"
                            }`}
                        onClick={() => setActiveCategory(String(category.id))}
                    >
                        {category.name}
                    </button>
                ))}
            </motion.div>

            {/* ✅ SECTION SCROLL AREA (buat progress & ruang scroll) */}
            <div ref={wrapRef} className="relative px-6 mt-10" style={{ minHeight: wrapMinHeight }}>
                {/* spacer kecil supaya awal section nggak “kosong” ketika fixed viewport diposisikan */}
                <div style={{ height: `${cardH}vh` }} />
            </div>

            {/* ✅ VIEWPORT CARD SELALU FIXED (pin), tapi kita geser pakai pinY */}
            <motion.div
                className="fixed left-0 right-0 z-20"
                style={{
                    top: topOffset,
                    height: `${cardH}vh`,
                    y: pinY,
                }}
                initial={{ opacity: 0, x: 200 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, type: "spring" }}
            >
                {/* kamu sudah pakai px-6 di wrapper, jadi samakan padding di viewport */}
                <div className="h-full px-6">
                    <div className="h-full overflow-hidden rounded-3xl bg-transparent">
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
            </motion.div>
        </main>
    );
}
