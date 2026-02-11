"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

interface FloatingButtonProps {
    isOpen: boolean;
    toggleMenu: () => void;
}

export default function FloatingButton({ isOpen, toggleMenu }: FloatingButtonProps) {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    // Show button only after scrolling past a certain point (e.g., 100vh or hero height)
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > window.innerHeight * 0.5) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // GSAP Magnetic Effect
    useGSAP(() => {
        const button = buttonRef.current;
        if (!button) return;

        const xTo = gsap.quickTo(button, "x", { duration: 0.5, ease: "power3.out" });
        const yTo = gsap.quickTo(button, "y", { duration: 0.5, ease: "power3.out" });

        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            const { left, top, width, height } = button.getBoundingClientRect();
            const x = clientX - (left + width / 2);
            const y = clientY - (top + height / 2);

            xTo(x * 0.2); // Magnetic strength
            yTo(y * 0.2);
        };

        const handleMouseLeave = () => {
            xTo(0);
            yTo(0);
        };

        button.addEventListener("mousemove", handleMouseMove);
        button.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            button.removeEventListener("mousemove", handleMouseMove);
            button.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, []);

    // Animation for appearance
    useGSAP(() => {
        if (isVisible && !isOpen) {
            gsap.to(buttonRef.current, {
                scale: 1,
                opacity: 1,
                duration: 0.4,
                ease: "back.out(1.7)",
            });
        } else if (!isVisible && !isOpen) {
            gsap.to(buttonRef.current, {
                scale: 0,
                opacity: 0,
                duration: 0.3,
            });
        }
    }, [isVisible, isOpen]);


    // Clean up visibility logic - if menu is open, button should probably stay visible or transform?
    // "Never show both navbar and floating menu simultaneously" -> The floating menu IS the trigger.
    // When menu is open, the button morphs to close (X).
    // So it should remain visible when isOpen is true, even if scrolled up?
    // "Appears only after scrolling past hero" -> This implies it replaces the main nav?
    // But the main nav (if any) isn't described other than "Large vertical navigation links" in the menu.
    // Wait, "Never show both navbar and floating menu simultaneously" implies there might be a standard navbar at the top for the hero?
    // The user request doesn't explicitly ask for a Top Navbar, only "Floating Menu Button" and "Full-Screen Menu".
    // Hmmm. "Hero Section" has "Large left-aligned headline".
    // Maybe the "Navbar" refers to a standard header that might exist?
    // Or maybe "Navbar" means the Full Screen Menu overlay?
    // Re-reading: "Never show both navbar and floating menu simultaneously."
    // Usually this means if there is a top header, hide the FAB. If scrolled down (top header hidden), show FAB.
    // Note: I haven't implemented a Top Navbar yet. I'll stick to just the FAB for now as requested, but respect the scroll rule.
    // If the Menu is Open, the button must be visible to close it.

    const showButton = isVisible || isOpen;

    return (
        <button
            ref={buttonRef}
            onClick={toggleMenu}
            className={cn(
                "fixed bottom-8 right-8 z-[60] flex h-16 w-16 items-center justify-center rounded-full bg-[#f2f2f2] text-black shadow-none transition-transform will-change-transform",
                showButton ? "pointer-events-auto" : "pointer-events-none opacity-0 scale-0"
            )}
            aria-label="Toggle Menu"
        >
            <div className="relative h-6 w-6">
                <span className={cn("absolute inset-0 flex items-center justify-center transition-all duration-300", isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100")}>
                    <Menu size={24} />
                </span>
                <span className={cn("absolute inset-0 flex items-center justify-center transition-all duration-300", isOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0")}>
                    <X size={24} />
                </span>
            </div>
        </button>
    );
}
