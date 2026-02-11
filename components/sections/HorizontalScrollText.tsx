"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const WORDS = [
    "Full-Stack Development",
    "AI Systems",
    "Web3 Experiments",
    "Scalable Products",
    "Real-World Impact"
];

const REPEATS = 1; // Ensure enough length

export default function HorizontalScrollText() {
    const containerRef = useRef<HTMLDivElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);

    // Manual SplitText specific logic
    const splitText = (text: string) => {
        return text.split("").map((char, index) => (
            <span key={index} className="char inline-block" style={{ paddingRight: char === " " ? "0.3em" : "0" }}>
                {char === " " ? "\u00A0" : char}
            </span>
        ));
    };

    useGSAP(() => {
        const container = containerRef.current;
        const wrapper = wrapperRef.current;
        if (!container || !wrapper) return;

        // We want to scroll until the end of the wrapper is visible on the right, 
        // OR fully off-screen if that's the desired effect.
        // Usually "Horizontal Transfer" means list scrolls until end.

        const updateScroll = () => {
            // Scroll until the end of the content aligns with the viewport edge
            const scrollAmount = wrapper.scrollWidth - window.innerWidth;
            return scrollAmount > 0 ? scrollAmount : 0;
        };

        const scrollAmount = updateScroll();

        // If no scroll needed, just return? 
        if (scrollAmount <= 0) return;

        // 1. Horizontal Scroll Tween
        const scrollTween = gsap.to(wrapper, {
            x: -scrollAmount,
            ease: "none",
            scrollTrigger: {
                trigger: container,
                pin: true,
                start: "top top",
                // Make the scroll length proportional to the content width for consistent speed
                // or fixed. User had 4000px.
                // If we want to ensure we see everything, the Tween duration is mapped to this scroll distance.
                // The tween moves 'x' by 'scrollAmount'.
                // If 'end' is reached, tween is at progress 1.
                // The issue "text not finish" implies the tween didn't reach grid end before unpinning?
                // No, scrollTrigger controls the scrubber.
                // If scrollTrigger unpins, it's done.
                // Maybe the 'scrollAmount' was calculated wrong?
                // Let's add some padding to the calculation.

                end: () => `+=${scrollAmount + window.innerHeight}`,
                scrub: 1,
                invalidateOnRefresh: true,
            }
        });

        // 2. Character Animations (Replicating user's SplitText logic manually)
        // Select all characters we created manually
        const chars = wrapper.querySelectorAll(".char");

        chars.forEach((char) => {
            gsap.from(char, {
                yPercent: gsap.utils.random(-200, 200),
                rotation: gsap.utils.random(-20, 20),
                opacity: 0, // Adding opacity for cleaner entrance, user didn't have it but it looks broken without
                scale: 0.5, // Maybe add scale? User code: yPercent, rotation, ease: back.out(1.2).
                // User code:
                // yPercent: "random(-200, 200)",
                // rotation: "random(-20, 20)",
                // ease: "back.out(1.2)",

                // Let's stick closer to user request strictly first, maybe add opacity if it looks bad.
                // Actually, if they come FROM random positions, they might overlap ugly or be visible initially.
                // GSAP 'from' usually handles the immediate set.
                // But wait, they are visible initially in the layout.
                // If we 'from' them, they will jump to random spot then animate to 0.
                // The scrollTrigger start is "left 100%".
                // This means when the char enters the viewport horizontally.

                ease: "back.out(1.2)",
                scrollTrigger: {
                    trigger: char,
                    containerAnimation: scrollTween,
                    start: "left 100%", // When char enters viewport from right
                    end: "left 30%",   // When char reaches 30% of viewport
                    scrub: 1
                }
            });
        });

    }, { scope: containerRef });

    return (
        <section
            ref={containerRef}
            className="Horizontal h-screen bg-black overflow-hidden flex items-center relative"
        >
            <div
                ref={wrapperRef}
                className="flex items-center gap-16 md:gap-32 pl-[100vw] pr-[20vw] whitespace-nowrap will-change-transform"
            >
                {/* Repeat content to fill space */}
                {Array.from({ length: REPEATS }).map((_, i) => (
                    <div key={i} className="flex items-center gap-16 md:gap-32">
                        {WORDS.map((word, j) => (
                            <div key={j} className="flex items-center gap-4">
                                <span className={cn(
                                    "text-[8vh] md:text-[12vh] font-bold tracking-tighter text-[#f2f2f2] uppercase leading-none",
                                    j % 2 !== 0 && "text-[#888888]" // Alternating color for visual rhythm
                                )}>
                                    {splitText(word)}
                                </span>
                                <span className="text-[4vh] text-[#333]">•</span>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </section>
    );
}
