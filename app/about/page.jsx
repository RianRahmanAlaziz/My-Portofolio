"use client";
import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import FixedButton from "@/components/ui/FixedButton";
import Skills from '@/components/about/skill/Skills';
import Experience from '@/components/about/Experience';
import Education from '@/components/about/Education';
import axiosInstance from "@/lib/axiosInstance";
import GithubContributionUI from '@/components/about/GithubContributionUI';

export default function AboutPage() {
    const [about, setAbout] = useState([]);
    const [experience, setExperience] = useState([]);
    const [education, setEducation] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            axiosInstance.get("/api/about"),
            axiosInstance.get("/api/experience"),
            axiosInstance.get("/api/education")
        ])
            .then(([aboutRes, expRes, eduRes]) => {
                setAbout(aboutRes.data || []);
                setExperience(expRes.data || []);
                setEducation(eduRes.data || []);
            })
            .catch((err) => console.error(err))
            .finally(() => {
                setLoading(false); // ✅ baru matiin loading di sini
            });
    }, []);
    return (
        <>
            <main className="overflow-hidden">
                <FixedButton href="/#about">
                    <FontAwesomeIcon
                        icon={faChevronLeft}
                        className="text-[#2a2a31] pr-10"
                    />
                </FixedButton>


                {/* skills */}
                <Skills about={about} />
                {/* end skills */}
                <GithubContributionUI

                />
                {/* experience */}
                <Experience experience={experience} />
                {/* end experience */}

                {/* Education */}
                {/* <Education about={about} /> */}
                {/* end Education */}

            </main>
        </>
    )
}
