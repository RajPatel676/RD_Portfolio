"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const cursor = cursorRef.current;
        if (!cursor) return;

        // Use quickTo for performant follow
        const xTo = gsap.quickTo(cursor, "x", { duration: 0.4, ease: "power3.out" });
        const yTo = gsap.quickTo(cursor, "y", { duration: 0.4, ease: "power3.out" });

        // Center the cursor
        gsap.set(cursor, {
            xPercent: -50,
            yPercent: -50,
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
        });

        const moveCursor = (e: MouseEvent) => {
            xTo(e.clientX);
            yTo(e.clientY);
        };

        // Optional: Interactive feedback
        const hoverStart = () => {
            gsap.to(cursor, {
                scale: 1.5,
                rotation: "+=360", // Rotate 360 degrees
                duration: 0.6,
                ease: "power3.out"
            });
        };
        const hoverEnd = () => {
            gsap.to(cursor, {
                scale: 1,
                duration: 0.4,
                ease: "power3.out"
            });
        };

        window.addEventListener("mousemove", moveCursor);

        // Add listeners for clickable elements
        const clickable = document.querySelectorAll("a, button, input, textarea, .cursor-pointer");
        clickable.forEach(el => {
            el.addEventListener("mouseenter", hoverStart);
            el.addEventListener("mouseleave", hoverEnd);
        });

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            clickable.forEach(el => {
                el.removeEventListener("mouseenter", hoverStart);
                el.removeEventListener("mouseleave", hoverEnd);
            });
        };
    }, { scope: cursorRef });

    return (
        <div
            ref={cursorRef}
            className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[9999] flex items-center justify-center"
        >
            {/* User Provided SVG - Green */}
            <svg
                viewBox="0 0 254000 254000"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
            >
                <g>
                    <path
                        d="m49106 114116h155788c3730 0 6773 3043 6773 6773v12222c0 3730-3043 6773-6773 6773h-155788c-3730 0-6773-3043-6773-6773v-12222c0-3730 3043-6773 6773-6773z"
                        fill="#48b02c"
                    />
                    <path
                        d="m114116 204894v-155788c0-3730 3043-6773 6773-6773h12222c3730 0 6773 3043 6773 6773v155788c0 3730-3043 6773-6773 6773h-12222c-3730 0-6773-3043-6773-6773z"
                        fill="#48b02c"
                    />
                </g>
            </svg>
        </div>
    );
}
