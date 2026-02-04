import AboutClient from "@/components/about/AboutClient";
import axiosInstance from "@/lib/axiosInstance";

export default async function AboutPage() {
    const [aboutRes, expRes, eduRes] = await Promise.all([
        axiosInstance.get("/api/about"),
        axiosInstance.get("/api/experience"),
        axiosInstance.get("/api/education"),
    ]);

    return (
        <AboutClient
            about={aboutRes.data || {}}
            experience={expRes.data || []}
            education={eduRes.data || []}
        />
    );
}
