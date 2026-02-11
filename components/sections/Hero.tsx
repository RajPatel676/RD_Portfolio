"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useIntro } from "@/context/IntroContext";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);
    const { introFinished } = useIntro();

    useGSAP(() => {
        if (!introFinished) return;

        const tl = gsap.timeline({ delay: 0.2 });

        // Animate the main headline lines
        tl.fromTo(".hero-line-inner",
            { yPercent: 100 },
            { yPercent: 0, duration: 1, stagger: 0.1, ease: "power3.out" }
        );

        // Animate the subtext and location
        tl.fromTo(".hero-meta",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.1 },
            "-=0.5"
        );

    }, { scope: containerRef, dependencies: [introFinished] });

    return (
        <section
            ref={containerRef}
            className="min-h-screen flex items-center px-4 md:px-12 lg:px-24 pt-20"
        >
            <div className="max-w-7xl w-full">
                <h1 ref={textRef} className="text-[12vw] leading-[0.9] font-medium tracking-tighter text-[#f2f2f2] flex flex-col">
                    <div className="overflow-hidden"><span className="hero-line-inner block">Creative</span></div>
                    <div className="overflow-hidden"><span className="hero-line-inner block text-[#888888]">Developer</span></div>
                    <div className="overflow-hidden"><span className="hero-line-inner block">& Designer</span></div>
                </h1>

                <div className="mt-12 md:mt-24 flex flex-col md:flex-row justify-between items-start md:items-end p-2 overflow-hidden">
                    <p className="hero-meta text-sm md:text-base text-[#888888] max-w-md">
                        Building digital experiences that feel inevitable.
                        Focusing on motion, interaction, and minimal design.
                    </p>
                    <span className="hero-meta text-xs uppercase tracking-widest text-[#f2f2f2] mt-8 md:mt-0">
                        Based in San Francisco
                    </span>
                </div>
            </div>
        </section>
    );
}
