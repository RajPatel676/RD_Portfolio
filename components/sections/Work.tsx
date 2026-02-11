"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

const projects = [
    {
        name: "Ethereal Canvas",
        category: "Web Design",
        year: "2025",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
    },
    {
        name: "Nebula Finance",
        category: "Fintech App",
        year: "2024",
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2832&auto=format&fit=crop",
    },
    {
        name: "Apex Architecture",
        category: "Portfolio",
        year: "2024",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop",
    },
    {
        name: "Lumina Interface",
        category: "Design System",
        year: "2023",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop",
    },
];

export default function Work() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const imageContainerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Animate images when activeIndex changes
        // This part is tricky with React state + GSAP. 
        // Best to separate visual ref handling if possible, but state is fine for simple visibility toggle.
        // Actually, let's use a ref for the image container and query the children.

        if (activeIndex !== null) {
            // Animate the specific image in?
            // CSS Transition might be smoother for simple opacity, but GSAP allows more control.
        }
    }, [activeIndex]);

    const handleMouseEnter = (index: number) => {
        setActiveIndex(index);
    };

    const handleMouseLeave = () => {
        setActiveIndex(null);
    };

    return (
        <section id="work" className="min-h-screen py-24 px-4 md:px-12 lg:px-24 flex flex-col md:flex-row" ref={containerRef}>

            {/* List container */}
            <div className="w-full md:w-1/2 flex flex-col justify-center gap-8 md:gap-0">
                <h2 className="text-sm uppercase tracking-widest text-[#888888] mb-12">Selected Work</h2>

                <ul className="flex flex-col">
                    {projects.map((project, index) => (
                        <li
                            key={index}
                            className="group relative border-b border-[#333] last:border-none py-8 md:py-12 cursor-pointer transition-colors hover:border-[#f2f2f2]"
                            onMouseEnter={() => handleMouseEnter(index)}
                            onMouseLeave={handleMouseLeave}
                        >
                            <div className="flex items-center justify-between">
                                <h3 className="text-3xl md:text-5xl font-medium group-hover:pl-4 transition-all duration-300 ease-out">{project.name}</h3>
                                <div className="flex flex-col text-right">
                                    <span className="text-xs text-[#888888] uppercase tracking-wider mb-1">{project.category}</span>
                                    <span className="text-xs text-[#555]">{project.year}</span>
                                </div>
                            </div>

                            {/* Mobile Image Reveal */}
                            <div className="md:hidden w-full aspect-video mt-6 relative overflow-hidden bg-[#111]">
                                <Image
                                    src={project.image}
                                    alt={project.name}
                                    fill
                                    className="object-cover opacity-80"
                                />
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Image Preview Container (Desktop) */}
            <div className="hidden md:flex w-1/2 justify-center items-center pl-12 h-screen sticky top-0">
                <div ref={imageContainerRef} className="relative w-full aspect-[4/3] max-w-lg overflow-hidden bg-[#111]">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className={cn(
                                "absolute inset-0 transition-opacity duration-500 ease-in-out",
                                activeIndex === index ? "opacity-100 z-10 scale-100" : "opacity-0 z-0 scale-105"
                            )}
                        >
                            <Image
                                src={project.image}
                                alt={project.name}
                                fill
                                className="object-cover"
                            />
                        </div>
                    ))}
                    {/* Default State? Maybe show nothing or a featured image? 
                User said "Only one visible at a time. Smooth reveal animation."
                If activeIndex is null, show nothing.
            */}
                    {activeIndex === null && (
                        <div className="absolute inset-0 flex items-center justify-center text-[#333]">
                            <span className="text-sm">Hover a project to preview</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Mobile Image (Inline) - Actually user said "Stacked layout. No hover dependency."
         For mobile, we should probably show the image underneath each item or just a grid.
         "Stacked layout" usually means items stacked.
         Let's keep the list for mobile, but maybe clicking reveals layout or images are just not the priority?
         "Interactive layout: Left side... Right side..."
         "Mobile: Stacked layout. No hover dependency."
         I will assume mobile just shows the list cleanly, maybe with small thumbnails or just text.
         Let's add a small image block for mobile inside the list item for clarity.
      */}
            <div className="md:hidden mt-8">
                {/* No preview images on mobile to keep it "Minimal" and "Technical"? 
             Or should we show them? 
             "No hover dependency" -> Images should probably be visible.
         */}
            </div>

        </section>
    );
}
