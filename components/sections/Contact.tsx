"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
    const containerRef = useRef<HTMLElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 70%",
                toggleActions: "play none none reverse"
            }
        });

        // Animate title
        tl.from(".contact-animate-title", {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

        // Animate form elements staggered
        tl.from(".contact-form-item", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out"
        }, "-=0.5");

        // Animate right info staggered
        tl.from(".contact-info-item", {
            x: 30,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: "power3.out"
        }, "-=0.8");

    }, { scope: containerRef });

    return (
        <section ref={containerRef} id="contact" className="min-h-screen py-24 px-4 md:px-12 lg:px-24 flex flex-col md:flex-row gap-12 md:gap-24">
            {/* Left Column: Form */}
            <div className="w-full md:w-1/2 flex flex-col">
                <h2 className="contact-animate-title text-4xl md:text-6xl font-medium tracking-tighter text-[#f2f2f2] mb-12">
                    Let's Start <br /> A Project
                </h2>

                <form className="flex flex-col gap-12 mt-8">
                    <div className="contact-form-item group relative">
                        <input
                            type="text"
                            id="name"
                            placeholder=" "
                            className="w-full bg-transparent border-b border-[#333] py-4 text-xl text-[#f2f2f2] focus:outline-none focus:border-[#f2f2f2] transition-colors peer"
                        />
                        <label
                            htmlFor="name"
                            className="absolute left-0 top-4 text-[#888888] text-xl transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:text-[#888888] peer-not-placeholder-shown:-top-6 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-[#888888]"
                        >
                            What's your name?
                        </label>
                    </div>

                    <div className="contact-form-item group relative">
                        <input
                            type="email"
                            id="email"
                            placeholder=" "
                            className="w-full bg-transparent border-b border-[#333] py-4 text-xl text-[#f2f2f2] focus:outline-none focus:border-[#f2f2f2] transition-colors peer"
                        />
                        <label
                            htmlFor="email"
                            className="absolute left-0 top-4 text-[#888888] text-xl transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:text-[#888888] peer-not-placeholder-shown:-top-6 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-[#888888]"
                        >
                            What's your email?
                        </label>
                    </div>

                    <div className="contact-form-item group relative">
                        <textarea
                            id="message"
                            rows={4}
                            placeholder=" "
                            className="w-full bg-transparent border-b border-[#333] py-4 text-xl text-[#f2f2f2] focus:outline-none focus:border-[#f2f2f2] transition-colors resize-none peer"
                        ></textarea>
                        <label
                            htmlFor="message"
                            className="absolute left-0 top-4 text-[#888888] text-xl transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:text-[#888888] peer-not-placeholder-shown:-top-6 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-[#888888]"
                        >
                            Tell me about your project
                        </label>
                    </div>

                    <button
                        type="submit"
                        className="contact-form-item mt-8 self-start text-[#f2f2f2] text-xl font-medium border-b border-[#f2f2f2] pb-1 hover:text-[#888888] hover:border-[#888888] transition-colors"
                    >
                        Send Message
                    </button>
                </form>
            </div>

            {/* Right Column: Info */}
            <div className="w-full md:w-1/2 flex flex-col justify-between mt-12 md:mt-0">
                <div className="flex flex-col gap-8">
                    <div className="contact-info-item w-24 h-24 bg-[#222] rounded-full overflow-hidden">
                        {/* Placeholder for Profile Image */}
                        <div className="w-full h-full bg-[#333]"></div>
                    </div>

                    <div className="contact-info-item flex flex-col gap-2">
                        <h3 className="text-sm uppercase tracking-widest text-[#888888]">Contact Details</h3>
                        <a href="mailto:hello@example.com" className="text-xl text-[#f2f2f2] hover:text-[#888888] transition-colors">hello@example.com</a>
                        <p className="text-xl text-[#f2f2f2]">+1 (555) 123-4567</p>
                    </div>

                    <div className="contact-info-item flex flex-col gap-2">
                        <h3 className="text-sm uppercase tracking-widest text-[#888888]">Socials</h3>
                        <div className="flex gap-4">
                            <a href="#" className="text-[#f2f2f2] hover:text-[#888888] transition-colors">LinkedIn</a>
                            <a href="#" className="text-[#f2f2f2] hover:text-[#888888] transition-colors">GitHub</a>
                            <a href="#" className="text-[#f2f2f2] hover:text-[#888888] transition-colors">Twitter</a>
                        </div>
                    </div>
                </div>

                <div className="contact-info-item mt-24 md:mt-0">
                    <p className="text-xs text-[#555]">
                        © {new Date().getFullYear()} RD_Portfolio. All Rights Reserved.
                    </p>
                </div>
            </div>
        </section>
    );
}
