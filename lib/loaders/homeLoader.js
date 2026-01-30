import axiosInstance from "@/lib/axiosInstance";

export const HomeLoader = async () => {
    try {
        const [homeRes, aboutmeRes, projectRes, contactRes] = await Promise.all([
            axiosInstance.get("/api/home"),
            axiosInstance.get("/api/aboutme"),
            axiosInstance.get("/api/project"),
            axiosInstance.get("/api/contact"),
        ]);

        return {
            home: homeRes.data,
            aboutme: aboutmeRes.data,
            myproject: projectRes.data,
            contact: contactRes.data,
        };
    } catch (error) {
        console.error("HomeLoaderAxios error:", error);
        throw error;
    }
};
