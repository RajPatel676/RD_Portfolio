"use client";

import { useEffect, useState } from "react";
import IntroAnimation from "./IntroAnimation";
import Navigation from "./navigation/Navigation";
import { useScrollLock } from "@/hooks/useScrollLock";
import IntroContext from "@/context/IntroContext";

import CustomCursor from "@/components/ui/CustomCursor";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    const [introFinished, setIntroFinished] = useState(false);

    // Lock scroll while intro is playing (introFinished is false)
    useScrollLock(!introFinished);

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            touchMultiplier: 2,
        });

        lenis.on('scroll', ScrollTrigger.update);

        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });

        gsap.ticker.lagSmoothing(0);

        return () => {
            lenis.destroy();
            gsap.ticker.remove((time) => lenis.raf(time * 1000));
        };
    }, []);

    return (
        <IntroContext.Provider value={{ introFinished, setIntroFinished }}>
            <CustomCursor />
            {!introFinished && (
                <IntroAnimation onComplete={() => setIntroFinished(true)} />
            )}
            <Navigation />
            {children}
        </IntroContext.Provider>
    );
}
