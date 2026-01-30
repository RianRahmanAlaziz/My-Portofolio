"use client";
import { motion } from "framer-motion";

export default function Loading() {
    return (
        <>
            (
            <div className="fixed top-0 left-0 flex justify-center items-center h-screen w-screen bg-gray-300 z-999">
                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ repeat: Infinity, duration: 1, repeatType: "reverse" }}
                    className="text-4xl text-gray-900">
                    Loading...
                </motion.h1>
            </div>
            )
        </>
    );
}
