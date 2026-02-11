"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
    const containerRef = useRef<HTMLElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });

        tl.from(".about-text", {
            y: 30,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: "power3.out"
        });

    }, { scope: containerRef });

    return (
        <section ref={containerRef} id="about" className="min-h-[50vh] py-24 px-4 md:px-12 lg:px-24 flex flex-col md:flex-row gap-12">
            <div className="w-full md:w-1/3">
                <h2 className="about-text text-sm uppercase tracking-widest text-[#888888]">About</h2>
            </div>
            <div className="w-full md:w-2/3 flex flex-col gap-8">
                <p className="about-text text-2xl md:text-3xl lg:text-4xl leading-relaxed text-[#f2f2f2]">
                    I engineer digital products that value clarity over complexity.
                    With a background in both design and development, I bridge the gap between
                    visual intention and technical execution.
                </p>
                <p className="about-text text-lg text-[#888888] max-w-xl">
                    Currently focused on React, Next.js, and high-performance animations.
                    Always seeking the intersection of precision and play.
                </p>
            </div>
        </section>
    );
}
