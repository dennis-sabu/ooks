"use client";

import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

export default function NotFound() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);
    const [glitchLines, setGlitchLines] = useState<{ id: number, left: string, duration: string, code: string }[]>([]);

    useEffect(() => {
        // Generate random data only on client side to avoid hydration mismatch
        const lines = Array.from({ length: 50 }).map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}vw`,
            duration: `${Math.random() * 5 + 2}s`,
            code: `0x${Math.random().toString(16).substr(2, 8).toUpperCase()} ERROR_SEGMENT_FAULT :: VOID_RETURN`
        }));
        setGlitchLines(lines);
    }, []);

    useGSAP(() => {
        const tl = gsap.timeline();

        // Glitch effect on entry
        tl.from(".glitch-text", {
            duration: 0.5,
            skewX: 20,
            opacity: 0,
            ease: "power4.out",
            stagger: 0.1
        })
            .to(".glitch-text", {
                duration: 0.1,
                skewX: -20,
                color: "#CCFF00"
            })
            .to(".glitch-text", {
                duration: 0.1,
                skewX: 0,
                color: "#FFFFFF"
            });
    }, { scope: containerRef });

    // Animate floating-code elements after they're added to the DOM
    useEffect(() => {
        if (glitchLines.length === 0) return;
        const targets = document.querySelectorAll(".floating-code");
        if (targets.length === 0) return;
        gsap.to(targets, {
            y: 20,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            stagger: 0.05
        });
    }, [glitchLines]);

    return (
        <main ref={containerRef} className="min-h-screen bg-black text-white flex flex-col items-center justify-center overflow-hidden relative selection:bg-accent1 selection:text-black">

            {/* Background Data Stream Effect */}
            <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden font-mono text-xs leading-tight text-green-900 select-none">
                {glitchLines.map((line) => (
                    <div key={line.id} className="whitespace-nowrap floating-code opacity-50" style={{ marginLeft: line.left, animationDuration: line.duration }}>
                        {line.code}
                    </div>
                ))}
            </div>

            <div className="z-10 text-center px-4">
                <div className="mb-4 font-mono text-accent1 text-sm tracking-[0.2em] uppercase glitch-text">
                    /// System Error
                </div>

                <h1 ref={textRef} className="font-syne text-[10rem] md:text-[15rem] font-bold leading-none tracking-tighter mix-blend-difference mb-4 glitch-text">
                    404
                </h1>

                <h2 className="font-syne text-2xl md:text-4xl font-bold mb-8 uppercase text-zinc-500">
                    Signal <span className="text-white">Lost</span> in the Deep.
                </h2>

                <p className="font-inter text-zinc-400 max-w-md mx-auto mb-12 leading-relaxed">
                    The requested coordinates do not exist in this sector. The link may have decayed or been moved to a different timeline.
                </p>

                <Link href="/" className="group relative px-8 py-4 bg-transparent border border-white/20 rounded-full overflow-hidden hover:border-accent1 transition-colors duration-300 inline-block">
                    <span className="relative z-10 font-mono text-sm group-hover:text-black transition-colors duration-300 uppercase tracking-widest font-bold">Return to Base</span>
                    <div className="absolute inset-0 bg-accent1 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                </Link>
            </div>
        </main>
    );
}
