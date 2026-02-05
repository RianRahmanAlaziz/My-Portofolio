'use client'

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from 'next/image';
import Lanyard from "../ui/Lanyard";

export default function HomePage({ home }) {
    const title = home?.title || "Web Developer";
    const description = home?.description || "";
    const gambarUrl = home?.gambar_url || "/images/me.png";
    const cvUrl = home?.cv_url || "";

    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    const [isHomeActive, setIsHomeActive] = useState(false);
    const [lanyardKey, setLanyardKey] = useState(0);

    useEffect(() => {
        const sync = () => {
            const hash = window.location.hash;

            // fullpage: home biasanya "#home", tapi saat pertama load bisa kosong
            const home = hash === "#home" || hash === "" || hash === "#";

            setIsHomeActive(home);

            // kalau masuk home -> remount lanyard (reset)
            if (home) setLanyardKey(k => k + 1);
        };

        sync(); // saat load pertama
        window.addEventListener("hashchange", sync);
        return () => window.removeEventListener("hashchange", sync);
    }, []);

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
                        <div className="bg-slate-500 rounded-full h-60 w-60  transition-all ease duration-300">

                            <Image
                                loading="lazy"
                                alt="Portrait of Rian Rahman Al-Aziz"
                                className="rounded-full w-full h-full object-cover"
                                width={500}
                                height={500}
                                src={gambarUrl}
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
                        className="uppercase text-xl font-normal text-gray-500 tracking-widest ">
                        RIAN RAHMAN AL AZIZ, S.Kom
                    </motion.h3>
                    <motion.h1
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{
                            delay: 0.3,
                            type: "spring",
                        }}
                        className="capitalize text-[#2a2a31] text-4xl md:text-6xl lg:text-6xl 2xl:text-5xl font-bold my-2 md:my-5">
                        {title}
                    </motion.h1>
                    <motion.p
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{
                            delay: 0.4,
                            type: "spring",
                        }}
                        className="capitalize title text-md  2xl:text-xl mt-4 tracking-wider text-gray-500 leading-[1.7rem]"
                        dangerouslySetInnerHTML={{ __html: mounted ? description : "" }}
                        suppressHydrationWarning
                    >
                    </motion.p>

                    {/* Buttons */}
                    <div
                        className="buttons flex flex-row justify-center items-center space-x-4 mt-10" >
                        <motion.button
                            initial={{ y: 40, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{
                                y: { delay: 0.5 },
                                opacity: { delay: 0.6 },
                                type: "spring",
                            }}
                            className="title mr-3 rounded-2xl px-8 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.4)] ease-in-out bg-[#2a2a31]  hover:bg-transparent border-transparent hover:border-[#2a2a31] border-2 text-[#fcfdfe] hover:text-[#2a2a31]  box-border transition-all duration-300 text-base sm:text-lg md:text-base cursor-pointer"
                            disabled={!cvUrl}
                        >
                            <a target="_blank" rel="noopener noreferrer" download href={cvUrl || "#"} >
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
                            className="title mr-3 rounded-2xl px-8 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.4)] ease-in-out transparent border-2 border-[#2a2a31] text-[#2a2a31] hover:bg-[#2a2a31] hover:text-[#fcfdfe] box-border transition-all duration-300 text-base sm:text-lg md:text-base cursor-pointer"
                        >
                            <a href="#contact">Contact Me</a>
                        </motion.button>

                    </div>
                </motion.div>

                {/* Right Column Image */}
                <div className="hidden md:flex col-span-1 mx-auto my-10 justify-center items-center">
                    {/* ukuran fix / responsif */}
                    <div className="relative w-[320px] h-[420px] lg:w-[360px] lg:h-[480px] 2xl:w-[420px] 2xl:h-[520px]">
                        <div className="absolute inset-0 -translate-y-12">
                            {isHomeActive && (
                                <Lanyard
                                    key={lanyardKey}          // ✅ reset tiap masuk home
                                    position={[0, 0, 10]}
                                    gravity={[0, -40, 0]}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}
