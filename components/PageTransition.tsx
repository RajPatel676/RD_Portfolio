"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { usePathname } from "next/navigation";
// import { useScrollLock } from "@/hooks/useScrollLock"; 

export default function PageTransition({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const containerRef = useRef<HTMLDivElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                onComplete: () => {
                    // Animation complete
                }
            });

            // Lock scroll logic removed to avoid conflict with ClientLayout intro
            // document.body.style.overflow = 'hidden';

            // Simple curtain reveal
            tl.set(overlayRef.current, { yPercent: 0 })
                .to(overlayRef.current, {
                    yPercent: -100,
                    duration: 0.8,
                    ease: "power3.inOut",
                    delay: 0.1
                });

        }, containerRef);

        return () => ctx.revert();
    }, [pathname]);

    return (
        <div ref={containerRef}>
            <div
                ref={overlayRef}
                className="fixed inset-0 z-40 bg-black pointer-events-none"
                style={{ transform: "translateY(0%)" }}
            />
            {children}
        </div>
    );
}
