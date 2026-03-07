"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Image from "next/image";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const ringsRef = useRef<HTMLDivElement>(null);
    const clockRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    const [time, setTime] = useState("");

    // Initial Time Update
    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            setTime(`${hours}:${minutes}:${seconds}`);
        };
        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        // Initial Entrance Animations
        const tl = gsap.timeline();

        // Subtle scale-down and brightness fade for the background image on page load
        tl.fromTo(bgRef.current,
            { scale: 1.1, filter: "brightness(0.3)", opacity: 0 },
            { scale: 1, filter: "brightness(1)", opacity: 1, duration: 1.5, ease: "power2.out" }
        )
            // Text reveal (slide up 20px, fade in, triggered 0.3s after image appearance starts)
            .fromTo(".hero-text-reveal",
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power2.out" },
                0.3 // Triggered 0.3s from the start of the timeline
            )
            // Radar Rings subtle fade
            .fromTo(ringsRef.current,
                { opacity: 0 },
                { opacity: 0.1, duration: 2, ease: "power2.out" },
                0.5
            )
            // Accents (Clock, EST, & Scroll) fade in
            .fromTo([clockRef.current, scrollRef.current, ".est-text"],
                { opacity: 0 },
                { opacity: 1, duration: 1, ease: "power2.out" },
                0.8
            );

        // Parallax Effect during scroll
        if (containerRef.current) {
            // Subtle upward shift for the background to mimic parallax without zooming out of bounds
            gsap.to(bgRef.current, {
                yPercent: 8,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1
                }
            });

            // Fast fade out and transform for main content on scroll down
            gsap.to(contentRef.current, {
                y: -50,
                opacity: 0,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "50% top",
                    scrub: 1
                }
            });

            // Accents disappear quickly on scroll
            gsap.to([ringsRef.current], {
                opacity: 0,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "20% top",
                    scrub: 1
                }
            });
        }
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black select-none">
            {/* Background Layer */}
            {/* Using object-top to ensure the entire head and glowing visor have breathing room */}
            <div className="absolute inset-0 w-full z-0 h-full overflow-hidden bg-black">
                <div ref={bgRef} className="w-full h-full relative opacity-0">
                    <Image
                        src="/hero/hero.webp"
                        alt="Hero Background"
                        fill
                        priority
                        loading="eager"
                        fetchPriority="high"
                        className="object-cover object-top opacity-90 pointer-events-none"
                        quality={80}
                        draggable={false}
                        onDragStart={(e) => e.preventDefault()}
                        onContextMenu={(e) => e.preventDefault()}
                    />
                </div>
                {/* Subtle Vignette Overlay */}
                <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/20 to-black/60 z-10 pointer-events-none" />
            </div>

            {/* Radar Grid Overlay */}
            <div ref={ringsRef} className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 opacity-0">
                <div className="absolute w-[30vh] h-[30vh] min-w-[250px] min-h-[250px] rounded-full border-[0.5px] border-white mix-blend-overlay"></div>
                <div className="absolute w-[50vh] h-[50vh] min-w-[400px] min-h-[400px] rounded-full border-[0.5px] border-white mix-blend-overlay"></div>
                <div className="absolute w-[70vh] h-[70vh] min-w-[550px] min-h-[550px] rounded-full border-[0.5px] border-white mix-blend-overlay"></div>
                <div className="absolute w-[90vh] h-[90vh] min-w-[700px] min-h-[700px] rounded-full border-[0.5px] border-white/50 mix-blend-overlay"></div>
                <div className="absolute w-[110vh] h-[110vh] min-w-[850px] min-h-[850px] rounded-full border-[0.5px] border-white/30 mix-blend-overlay"></div>
            </div>

            {/* Subtle Film Grain Noise - Static & Low Opacity */}
            <div className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.10] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.95\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>

            {/* Bottom Gradient Overlay (Smooth linear gradient from 60% down into solid black) */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent from-[60%] to-black z-0 pointer-events-none" />

            {/* Main Content Layer */}
            <div ref={contentRef} className="relative z-10 flex flex-col items-center justify-center px-4 w-full max-w-7xl mx-auto pt-24">
                <h1 className="font-sans text-[2.5rem] xs:text-[3.5rem] sm:text-5xl md:text-[5.5rem] lg:text-[6.5rem] font-medium text-white tracking-tighter leading-[1.05] text-center">
                    <div className="hero-text-reveal opacity-0">Imagine a space</div>
                    <div className="hero-text-reveal opacity-0">between <span className="text-[#D4FF00] italic pr-1 md:pr-4">vision</span> & impact.</div>
                </h1>

                <div className="hero-text-reveal opacity-0 mt-8 sm:mt-12 md:mt-16 px-6 py-2 hidden sm:block">
                    <p className="font-sans font-medium text-white/80 text-sm sm:text-base tracking-wide">
                        Crafting modern digital experiences with precision.
                    </p>
                </div>
                {/* Mobile version */}
                <p className="hero-text-reveal opacity-0 sm:hidden mt-8 font-sans font-medium text-white/80 text-sm tracking-wide text-center">
                    Crafting modern digital experiences with precision.
                </p>
            </div>

            {/* Bottom Left Corner: Clock Widget */}
            <div ref={clockRef} className="absolute bottom-6 md:bottom-10 left-6 md:left-12 z-20 font-mono text-[10px] md:text-xs text-white/50 tracking-widest flex items-center gap-3 opacity-0">

                {time ? `${time} LOCAL` : "LOADING..."}
            </div>

            {/* Bottom Right Corner: EST Text */}
            <div className="est-text absolute bottom-6 md:bottom-10 right-6 md:right-12 z-20 font-mono text-[10px] md:text-xs text-white/50 tracking-widest opacity-0">
                EST. IN 2026
            </div>

            {/* Bottom Center: Scroll indicator */}
            <div
                ref={scrollRef}
                className="absolute bottom-16 sm:bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center cursor-pointer group opacity-0"
                onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            >
                <span className="font-sans text-[13px] sm:text-[15px] font-medium text-white group-hover:text-[#D4FF00] transition-colors duration-300 flex items-center gap-2 tracking-wide">
                    Scroll to explore <span className="text-base sm:text-lg font-light leading-none group-hover:translate-y-1 transition-transform duration-300">&darr;</span>
                </span>
            </div>
        </section>
    );
}
