"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);
    const cursorRef = useRef<HTMLDivElement>(null);
    const [showContent, setShowContent] = useState(false);

    // Split text for particle effect
    const name = "DENNIS SABU";

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom", // Starts when top of hero hits bottom of viewport (when scrolling up to it)
                end: "bottom top",
                toggleActions: "play none none reset", // Plays on enter, resets on leave (scrolling past it)
                onLeaveBack: () => setShowContent(false)
            }
        });

        // Ensure state is reset at start of animation
        tl.call(() => setShowContent(false));

        // Initial cursor pulse
        tl.to(cursorRef.current, {
            opacity: 1,
            repeat: 3,
            yoyo: true,
            duration: 0.5,
            ease: "power1.inOut",
        });

        // Cursor explodes - The Big Bang
        tl.to(cursorRef.current, {
            scale: 5,
            opacity: 0,
            duration: 0.4,
            ease: "expo.out",
            onComplete: () => setShowContent(true),
        });

    }, { scope: containerRef });

    useEffect(() => {
        if (showContent && textRef.current) {
            const chars = textRef.current.querySelectorAll('.char');

            // Set initial random positions for "Big Bang" feel - chaos to order
            gsap.set(chars, {
                x: () => (Math.random() - 0.5) * window.innerWidth,
                y: () => (Math.random() - 0.5) * window.innerHeight,
                rotation: () => Math.random() * 720,
                opacity: 0,
                scale: 0
            });

            // Animate to final position - Order from chaos
            gsap.to(chars, {
                x: 0,
                y: 0,
                rotation: 0,
                opacity: 1,
                scale: 1,
                duration: 2.5,
                ease: "expo.out",
                stagger: {
                    amount: 1,
                    from: "random"
                }
            });
        }
    }, [showContent]);

    return (
        <section id="hero" ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">

            {/* Intro Cursor */}
            {!showContent && (
                <div
                    ref={cursorRef}
                    className="absolute z-50 w-4 h-4 bg-[#CCFF00] rounded-full shadow-[0_0_20px_#CCFF00]"
                />
            )}

            {/* Main Content */}
            <div className={cn("text-center z-10")}>
                <div className={cn("mb-4 text-accent2 font-mono text-xs md:text-sm tracking-widest uppercase transition-opacity duration-700 delay-1000", showContent ? "opacity-100" : "opacity-0")}>
                    Web • App • UI/UX • Art
                </div>
                <h1 ref={textRef} className="font-syne text-4xl sm:text-7xl md:text-9xl font-bold leading-none tracking-tighter mix-blend-difference px-4">
                    {name.split("").map((char, i) => (
                        <span key={i} className="char inline-block opacity-0 will-change-transform will-change-opacity">{char === " " ? "\u00A0" : char}</span>
                    ))}
                </h1>
                <p className={cn("mt-6 md:mt-8 font-inter text-zinc-400 text-sm md:text-base max-w-xs md:max-w-xl mx-auto transition-all duration-1000 delay-1500 px-4", showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10")}>
                    Dennis Sabu - Web & App Developer, UI/UX Designer & Engineering Student from Idukki, Kerala.
                </p>

                <div className={cn("mt-8 md:mt-12 transition-all duration-1000 delay-[2000ms]", showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10")}>
                    <a href="#terminal" className="group relative px-6 py-3 md:px-8 md:py-4 bg-transparent border border-white/20 rounded-full overflow-hidden hover:border-accent1 transition-colors duration-300 inline-block">
                        <span className="relative z-10 font-mono text-xs md:text-sm group-hover:text-black transition-colors duration-300">ENTER SYSTEM</span>
                        <div className="absolute inset-0 bg-accent1 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                    </a>
                </div>
            </div>

            {/* Background Grid / Noise - Removed to prevent 404 */}
        </section>
    );
}
