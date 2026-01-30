"use client"
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Github, SquareArrowOutUpRight } from "lucide-react";
import axiosInstance from "@/lib/axiosInstance";
import FixedButton from "@/components/ui/FixedButton";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";

export default function ArchivePage() {
    const [projects, setProjects] = useState([]);

    useEffect(() => {
        axiosInstance.get("/api/projects")
            .then(res => setProjects(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <>
            <main className="overflow-hidden">
                <FixedButton href="/projects">
                    <FontAwesomeIcon
                        icon={faChevronLeft}
                        className="text-[#101400] pr-10"
                    />
                </FixedButton>
                <div className="min-h-screen w-screen mt-10 md:mt-10  p-10 flex justify-center items-center flex-col mb-10">
                    <div className="flex justify-center items-center flex-col my-5 self-start ">
                        <motion.div
                            className="bg-gray-700 w-28 h-1 rounded-full mb-3 self-start"
                            initial={{
                                opacity: 0,
                                x: -250,
                            }}
                            animate={{
                                opacity: 1,
                                x: 50,
                            }}
                            transition={{
                                delay: 0.5,
                                duration: 1,
                                type: "spring",
                            }}>

                        </motion.div>
                        <motion.div
                            className="bg-gray-700 w-28 h-1 rounded-full"
                            initial={{
                                opacity: 0,
                                x: 200,
                            }}
                            animate={{
                                opacity: 1,
                                x: 0,
                            }}
                            transition={{
                                delay: 0.5,
                                duration: 1,
                                type: "spring",
                            }}>

                        </motion.div>
                        <motion.h1
                            className="text-3xl font-bold mt-3"
                            initial={{
                                opacity: 0,
                                x: -200,
                            }}
                            animate={{
                                opacity: 1,
                                x: 0,
                            }}
                            transition={{
                                delay: 0.7,
                                duration: 1,
                                type: "spring",
                            }}>
                            Archive
                        </motion.h1>
                    </div>

                    <div className="mx-auto container md:px-10 grid grid-cols-1 mb-">
                        {/* invisible table */}
                        <table className="space-y-3">
                            <thead>
                                <motion.tr
                                    initial={{
                                        opacity: 0,
                                        x: -200,
                                    }}
                                    whileInView={{
                                        opacity: 1,
                                        x: 0,
                                    }}
                                    transition={{
                                        type: "spring",

                                    }}
                                    className=" hover:shadow-md transition-shadow ease duration-500 border-b border-gray-400">
                                    <th className="text-start">Year</th>
                                    <th className="text-start">Title</th>
                                    <th className="text-start">Technology</th>
                                    <th className="text-center">Link</th>
                                </motion.tr>
                            </thead>
                            <tbody>
                                {projects
                                    .slice() // clone dulu biar data aslinya nggak berubah
                                    .sort((a, b) => {
                                        const dateA = new Date(a.year); // parsing string ke Date
                                        const dateB = new Date(b.year);
                                        return dateB - dateA; // urut dari terbaru ke terlama
                                    })
                                    .map((project, index) => (
                                        <motion.tr
                                            key={index}
                                            initial={{ opacity: 0, x: -200 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ type: "spring" }}
                                            className="hover:shadow-md transition-shadow ease duration-500 cursor-pointer"
                                        >
                                            <td> {new Date(project.year).getFullYear()}</td>
                                            <td>{project.title}</td>
                                            <td>{project.tech.map((t) => `${t}, `)}</td>
                                            <td>
                                                <div className="flex flex-row justify-center items-center">
                                                    {project.code && (
                                                        <a
                                                            href={project.code}
                                                            target="_blank"
                                                            title="Link to GitHub"
                                                        >
                                                            <Github className="text-xl mr-2" />
                                                        </a>
                                                    )}
                                                    {project.preview && (
                                                        <a
                                                            href={project.preview}
                                                            target="_blank"
                                                            title="Link to project preview"
                                                        >
                                                            <SquareArrowOutUpRight className="text-xl" />
                                                        </a>
                                                    )}
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </>
    )
}
