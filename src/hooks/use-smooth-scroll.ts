"use client";

import { useCallback } from "react";
import Lenis from "lenis";

export const useSmoothScroll = () => {
    const scrollTo = useCallback((targetId: string) => {
        const element = document.querySelector(targetId);
        if (!element) return;

        // Create a temporary lenis instance for this specific scroll
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });

        function raf(time: number) {
            lenis.raf(time);
            if (lenis.isScrolling) {
                requestAnimationFrame(raf);
            }
        }

        requestAnimationFrame(raf);

        lenis.scrollTo(element as HTMLElement, {
            offset: 0,
            immediate: false,
            onComplete: () => {
                lenis.destroy();
            }
        });
    }, []);

    return { scrollTo };
};
