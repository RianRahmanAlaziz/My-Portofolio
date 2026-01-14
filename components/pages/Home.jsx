'use client'
import React from 'react'
import { motion } from "framer-motion";
import Image from 'next/image';

export default function HomePage() {
    return (
        <div className="section">
            <div className="mx-auto container grid grid-cols-1 md:grid-cols-3 gap-4 p-10 overflow-hidden md:px-20">
                {/* Left Column */}
                <motion.div
                    initial={{ x: -100, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{
                        type: "spring",
                    }}
                    className="col-span-2 flex flex-col justify-center items-center md:items-start text-center md:text-start" >
                    {/* Mobile Image */}
                    <div className="block md:hidden col-span-1 mx-auto my-10">
                        <div className="
bg-white/5
backdrop-blur-lg
rounded-full h-60 w-60
border border-white/20
shadow-[0_0_40px_rgba(59,130,246,0.3)]
">
                            <Image
                                loading="lazy"
                                alt="Portrait of Rian Rahman Al-Aziz"
                                className="rounded-full w-full h-full object-cover"
                                width={500}
                                height={500}
                                src={"/images/me.png"}
                            />
                        </div>
                    </div>

                    {/* Text Content */}
                    <motion.h3
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{
                            delay: 0.2,
                            type: "spring",
                        }}
                        className="uppercase text-xl font-normaltext-cyan-300/70 tracking-widest"
                    >
                        RIAN RAHMAN AL AZIZ, S.Kom
                    </motion.h3>
                    <motion.h1
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{
                            delay: 0.3,
                            type: "spring",
                        }}
                        className="capitalize text-white
  text-4xl md:text-6xl font-bold my-2 md:my-5 drop-shadow-[0_0_20px_rgba(56,189,248,0.35)]"
                    >Web Developer
                    </motion.h1>
                    <motion.p
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{
                            delay: 0.4,
                            type: "spring",
                        }}
                        className="capitalize title text-md  2xl:text-xl mt-4 tracking-wider text-slate-300 leading-[1.7rem]">
                        I am a Programmer with a strong interest in software development. I have a solid foundation in JavaScript and PHP, and hands-on experience using frameworks such as React, Next.js, and Laravel for both frontend and backend development. I am proficient in MySQL, Tailwind CSS, and Bootstrap, and accustomed to using Git for version control.
                    </motion.p>

                    {/* Buttons */}

                    <motion.div
                        className="buttons flex flex-row justify-center items-center space-x-4 mt-10" >
                        <motion.button
                            initial={{ y: 40, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{
                                y: { delay: 0.5 },
                                opacity: { delay: 0.6 },
                                type: "spring",
                            }}
                            className="
rounded-2xl px-8 py-2
bg-cyan-500/10
border border-cyan-400/40
text-cyan-200
backdrop-blur-md
shadow-[0_0_25px_rgba(34,211,238,0.35)]
hover:bg-cyan-400/20
hover:shadow-[0_0_40px_rgba(34,211,238,0.6)]
transition-all duration-300
"
                        >
                            <a target="_blank" rel="noopener noreferrer" download href={`#`}>
                                Download CV
                            </a>
                        </motion.button>
                        <motion.button
                            initial={{ y: 40, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{
                                y: { delay: 0.6 },
                                opacity: { delay: 0.7 },
                                type: "spring",
                            }}
                            className="
rounded-2xl px-8 py-2
border border-white/20
text-white/80
hover:text-cyan-300
hover:border-cyan-300
hover:shadow-[0_0_25px_rgba(34,211,238,0.4)]
transition-all duration-300
"

                        >
                            <a href="#contact">Contact Me</a>
                        </motion.button>

                    </motion.div>
                </motion.div>

                {/* Right Column Image */}
                <motion.div
                    initial={{ x: 100, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    whileHover={{
                        scale: 1.05,
                        y: -10,
                    }}
                    transition={{
                        scale: { duration: 0.2, ease: "easeOut" },
                        y: { duration: 0.2, ease: "easeOut" },
                        delay: 0.7,
                        type: "spring",
                    }}
                    className="hidden md:flex col-span-1 mx-auto my-10 justify-center items-center" >
                    <div className="
rounded-2xl
bg-white/5
backdrop-blur-lg
border border-white/20
shadow-[0_0_60px_rgba(59,130,246,0.4)]
">

                        <Image
                            loading="lazy"
                            alt="Portrait of Rian Rahman Al-Aziz"
                            className="rounded-lg w-full h-full object-cover"
                            width={500}
                            height={500}
                            src={"/images/me.png"}
                        />
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
