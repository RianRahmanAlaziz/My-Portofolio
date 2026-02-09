"use client";
import { useEffect, useState } from "react";

export default function useFixedPinY(ref, topOffset = 80, heightVh = 75) {
    const [y, setY] = useState(0);

    useEffect(() => {
        if (!ref.current) return;

        let raf = 0;

        const calc = () => {
            const el = ref.current;
            const rect = el.getBoundingClientRect();

            const viewportH = window.innerHeight;
            const pinH = (heightVh / 100) * viewportH;

            if (rect.top > topOffset) {
                setY(rect.top - topOffset);
                return;
            }

            const bottomLimitTop = rect.bottom - pinH;
            if (bottomLimitTop < topOffset) {
                setY(bottomLimitTop - topOffset);
                return;
            }

            setY(0);
        };

        const onScroll = () => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(calc);
        };

        calc();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [ref, topOffset, heightVh]);

    return y;
}
