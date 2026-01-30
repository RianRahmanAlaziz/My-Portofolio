"use client";

import AboutPage from "@/components/pages/About";
import ContactPage from "@/components/pages/Contact";
import HomePage from "@/components/pages/Home";
import ProjectPage from "@/components/pages/Project";
import ReactFullpage from "@fullpage/react-fullpage";


export default function FullpageClient({ data }) {
    const fullpageOptions = {
        anchors: ["home", "about", "projects", "contact"],
        scrollingSpeed: 1000,
        licenseKey: "gplv3-license",
        menu: "#sidebar",
        lockAnchors: false,

    };
    return (
        <>
            <ReactFullpage
                render={({ state, fullpageApi }) => (
                    <ReactFullpage.Wrapper>
                        <HomePage home={data.home} />
                        <AboutPage aboutme={data.aboutme} />
                        <ProjectPage myproject={data.myproject} />
                        <ContactPage contact={data.contact} />
                    </ReactFullpage.Wrapper>
                )}
                {...fullpageOptions}
            />
        </>
    );
}
