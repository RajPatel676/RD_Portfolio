"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

interface IntroAnimationProps {
    onComplete: () => void;
}

export default function IntroAnimation({ onComplete }: IntroAnimationProps) {
    const comp = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(true);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const t1 = gsap.timeline({
                onComplete: () => {
                    setIsVisible(false);
                    onComplete();
                },
            });

            // Simple, elegant reveal
            t1.from("#intro-text", {
                yPercent: 100,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out",
                delay: 0.2,
            })
                .to("#intro-text", {
                    yPercent: -100,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.in",
                    delay: 0.5,
                })
                .to("#intro-overlay", {
                    yPercent: -100,
                    duration: 1.2,
                    ease: "expo.inOut",
                }, "-=0.5");

        }, comp);

        return () => ctx.revert();
    }, [onComplete]);

    if (!isVisible) return null;

    return (
        <div
            ref={comp}
            id="intro-overlay"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black"
        >
            <div className="overflow-hidden">
                <h1
                    id="intro-text"
                    className="text-4xl md:text-6xl font-medium tracking-tighter text-[#f2f2f2]"
                >
                    RD_Portfolio
                </h1>
            </div>
        </div>
    );
}
