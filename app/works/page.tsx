"use client";

import Navigation from "@/components/nav/Navigation";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import WorkCard from "@/components/work/WorkCard";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "@/lib/data";

export default function WorksPage() {
    gsap.registerPlugin(ScrollTrigger);
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Sticky/Parallax Title
        gsap.to(".big-text", {
            scrollTrigger: {
                trigger: ".header-section",
                start: "top top",
                end: "bottom top",
                scrub: 1,
            },
            y: 100,
            opacity: 0.5,
            scale: 0.95
        });

    }, { scope: containerRef });

    return (
        <main ref={containerRef} className="min-h-screen bg-black text-white selection:bg-accent1 selection:text-black overflow-x-hidden">
            <Navigation />

            {/* Grain Overlay */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100] mix-blend-overlay"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
            />

            <div className="container mx-auto px-4 md:px-8">

                {/* Header Section */}
                <header className="header-section pt-32 pb-20 md:pb-32 relative">
                    <div className="mb-8 font-mono text-accent1 text-sm tracking-widest uppercase animate-pulse">
                        /// Selected Works 2024-25
                    </div>

                    <h1 className="big-text font-syne text-[18vw] leading-[0.8] font-bold tracking-tighter uppercase text-white mix-blend-difference mb-12">
                        Works<span className="text-accent1">.</span>
                    </h1>

                    <div className="flex justify-between items-end border-b border-white/10 pb-8">
                        <div className="font-mono text-zinc-500 text-sm max-w-sm hidden md:block">
                            Digital explorations in web design, application development, and user experience.
                            Focused on cleaner, faster, and more emotive interfaces.
                        </div>
                        <ArrowDown className="animate-bounce text-accent1" size={32} />
                    </div>
                </header>

                {/* Grid Layout (Standardized) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
                    {PROJECTS.map((project) => (
                        <WorkCard key={project.id} project={project} />
                    ))}
                </div>

                <footer className="py-32 flex flex-col items-center justify-center text-center">
                    <h2 className="font-syne text-[8vw] font-bold text-zinc-900 uppercase">
                        Next Project?
                    </h2>
                    <Link href="/contact" className="mt-[-3vw] group relative px-8 py-3 md:px-10 md:py-4 bg-transparent border border-white/20 rounded-full overflow-hidden hover:border-accent1 transition-colors duration-300 inline-block text-xl">
                        <span className="relative z-10 font-mono group-hover:text-black transition-colors duration-300">Let's Talk</span>
                        <div className="absolute inset-0 bg-accent1 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                    </Link>
                </footer>

            </div>
        </main>
    );
}
