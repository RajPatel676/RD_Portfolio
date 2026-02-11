"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useScrollLock } from "@/hooks/useScrollLock";
import { cn } from "@/lib/utils";

interface FullScreenMenuProps {
    isOpen: boolean;
    closeMenu: () => void;
}

const navLinks = [
    { href: "/", label: "Home" },
    { href: "#work", label: "Work" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
];

export default function FullScreenMenu({ isOpen, closeMenu }: FullScreenMenuProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);

    const tl = useRef<gsap.core.Timeline>(null);

    // Lock scroll when menu is open
    useScrollLock(isOpen);

    useGSAP(() => {
        // Create timeline once
        const t1 = gsap.timeline({ paused: true });

        if (containerRef.current) {
            // Initial Set
            gsap.set(containerRef.current, {
                clipPath: "circle(0% at 100% 100%)",
                autoAlpha: 0 // handles opacity + visibility
            });

            t1.to(containerRef.current, {
                clipPath: "circle(150% at 100% 100%)",
                autoAlpha: 1,
                duration: 0.8,
                ease: "power3.inOut",
            });

            t1.from(linksRef.current, {
                y: 100,
                autoAlpha: 0,
                stagger: 0.1,
                duration: 0.8,
                ease: "power3.out",
            }, "-=0.4");

            tl.current = t1;
        }

    }, { scope: containerRef });

    useEffect(() => {
        if (isOpen) {
            tl.current?.play();
        } else {
            tl.current?.reverse();
        }
    }, [isOpen]);

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black text-[#f2f2f2] opacity-0 invisible" // Initialize hidden for FOUC, GSAP takes over
            style={{ clipPath: "circle(0% at 100% 100%)" }}
        >
            <nav className="flex flex-col gap-6 text-center">
                {navLinks.map((link, index) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        onClick={closeMenu}
                        ref={(el) => { linksRef.current[index] = el }}
                        className="text-6xl md:text-8xl font-bold tracking-tighter hover:text-[#888888] transition-colors"
                    >
                        {link.label}
                    </Link>
                ))}
            </nav>
        </div>
    );
}
