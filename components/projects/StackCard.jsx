"use client";
import { motion, useTransform } from "framer-motion";
import ProjectCard from "@/components/projects/ProjectCard";

export default function StackCard({ project, index, total, progress, categories }) {
    const steps = Math.max(1, total - 1);

    const y =
        index === 0
            ? useTransform(progress, [0, 1], ["0%", "0%"])
            : useTransform(progress, [(index - 1) / steps, index / steps], ["110%", "0%"]);

    const scale =
        index < total - 1
            ? useTransform(progress, [index / steps, (index + 1) / steps], [1, 0.86])
            : useTransform(progress, [0, 1], [1, 1]);

    const opacity =
        index < total - 1
            ? useTransform(progress, [index / steps, (index + 1) / steps], [1, 0.5])
            : 1;

    const zIndex = 10 + index;

    return (
        <motion.div className="absolute inset-0 will-change-transform" style={{ y, zIndex, opacity }}>
            <motion.div className="h-full w-full will-change-transform" style={{ scale, transformOrigin: "center bottom" }}>
                <ProjectCard project={project} categories={categories} index={index} />
            </motion.div>
        </motion.div>
    );
}
