"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import FixedButton from "@/components/ui/FixedButton";
import Skills from "@/components/about/skill/Skills";
import Experience from "@/components/about/Experience";
import Education from "@/components/about/Education";
import GithubContributionUI from "@/components/about/GithubContributionUI";

export default function AboutClient({ about, experience, education }) {
    return (
        <main
            style={{
                backgroundImage: "url('/images/bg-papper.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
            }}
            className="overflow-hidden">
            <FixedButton href="/#about">
                <FontAwesomeIcon icon={faChevronLeft} className="text-[#2a2a31] pr-10" />
            </FixedButton>

            <Skills about={about} />
            <GithubContributionUI />
            <Experience experience={experience} />
            <Education education={education} />
        </main>
    );
}
