"use client";

import Navigation from "@/components/nav/Navigation";
import Image from "next/image";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowRight, Globe, Code, Cpu } from "lucide-react";

// Note: Metadata export not available in client components
// SEO handled by og-image and layout metadata

export default function AboutPage() {
    gsap.registerPlugin(ScrollTrigger);
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline();

        // 1. HERO ANIMATION
        // Initial Reveal
        tl.from(".hero-text-left", { x: -100, opacity: 0, duration: 1.5, ease: "power4.out" })
            .from(".hero-text-right", { x: 100, opacity: 0, duration: 1.5, ease: "power4.out" }, "<")
            .from(".hero-image", { scale: 0.8, duration: 1.5, ease: "expo.out" }, "-=1");

        // Scroll Action: Split Text & Zoom Image
        gsap.to(".hero-text-left", {
            x: -200,
            scrollTrigger: {
                trigger: ".hero-section",
                start: "top top",
                end: "bottom top",
                scrub: 1
            }
        });
        gsap.to(".hero-text-right", {
            x: 200,

            scrollTrigger: {
                trigger: ".hero-section",
                start: "top top",
                end: "bottom top",
                scrub: 1
            }
        });
        gsap.to(".hero-image", {
            scale: 1.5,
            y: 100,
            scrollTrigger: {
                trigger: ".hero-section",
                start: "top top",
                end: "bottom top",
                scrub: 1
            }
        });

        // 2. HORIZONTAL SCROLL SECTION
        const scrollSections = gsap.utils.toArray(".h-item");
        gsap.to(scrollSections, {
            xPercent: -100 * (scrollSections.length - 1),
            ease: "none",
            scrollTrigger: {
                trigger: scrollContainerRef.current,
                pin: true,
                scrub: 1,
                end: "+=3000", // Drag out the scroll distance
            }
        });

        // 3. ROTATING BADGE
        gsap.to(".rotating-badge", {
            rotation: 360,
            duration: 10,
            repeat: -1,
            ease: "linear"
        });

    }, { scope: containerRef });

    return (
        <main ref={containerRef} className="bg-black text-white selection:bg-accent1 selection:text-black overflow-x-hidden">
            <Navigation />

            {/* Grain Overlay */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.04] z-[100] mix-blend-overlay"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
            />

            {/* HERO SECTION */}
            <section className="hero-section h-screen relative flex items-center justify-center overflow-hidden pt-20">
                <div className="relative z-30 font-syne font-bold text-[12vw] md:text-[15vw] leading-none text-white mix-blend-difference flex w-full justify-center items-center gap-4 md:gap-[20px] pointer-events-none">
                    <span className="hero-text-left inline-block">DENNIS</span>
                    <span className="hero-text-right inline-block">SABU</span>
                </div>

                <div className="hero-image absolute top-1/2 left-[54%] -translate-x-1/2 -translate-y-1/2 w-[280px] md:w-[380px] aspect-[3/4] z-10 block">
                    <Image
                        src="/me.webp"
                        alt="Dennis Sabu - Web & App Developer and UI/UX Designer from Idukki, Kerala"
                        fill
                        className="object-cover"
                        priority
                        sizes="(max-width: 768px) 80vw, 380px"
                    />
                    {/* Gradient Fade at bottom to blend with black bg */}
                    <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent" />
                </div>

                <div className="absolute bottom-10 left-10 font-mono text-xs md:text-sm text-zinc-500 max-w-xs">
                    SCROLL TO EXPLORE THE SYSTEM
                    <div className="w-full h-[1px] bg-zinc-800 mt-2" />
                </div>

                {/* Rotating Badge */}
                <div className="rotating-badge absolute top-32 right-10 md:right-20 pointer-events-none mix-blend-difference">
                    <svg viewBox="0 0 100 100" width="100" height="100" className="fill-white">
                        <path id="textPath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
                        <text fontSize="12" fontFamily="monospace" fontWeight="bold">
                            <textPath href="#textPath">
                                ENGINEER • ARTIST • DESIGNER •
                            </textPath>
                        </text>
                    </svg>
                </div>
            </section>

            {/* HORIZONTAL SCROLL CONTAINER */}
            <section ref={scrollContainerRef} className="h-screen w-full flex items-center overflow-hidden">

                {/* Panel 1: Intro Text */}
                <div className="h-item w-screen h-full flex-shrink-0 flex items-center justify-center bg-black border-r border-white/10 px-8">
                    <div className="max-w-4xl">
                        <h2 className="font-syne text-6xl md:text-9xl font-bold leading-[0.9] text-white">
                            UNDEFINED <br />
                            <span className="text-accent1 italic">BY MEDIUM.</span>
                        </h2>
                        <p className="mt-8 font-inter text-xl md:text-2xl text-zinc-400 max-w-xl">
                            I don't just write code. I engineer experiences. From the logic of backend systems to the physics of UI interactions.
                        </p>
                    </div>
                </div>

                {/* Panel 2: The Stack (Visual) */}
                <div className="h-item w-screen h-full flex-shrink-0 flex items-center justify-center bg-zinc-950 border-r border-white/10 relative overflow-hidden">
                    <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-10 left-10 w-96 h-96 bg-accent1 blur-[150px] rounded-full mix-blend-screen animate-pulse" />
                    </div>
                    {/* Updated Grid for Mobile: 1 col on mobile, 2 cols on md, adjusted spacing */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-20 z-10 w-full max-w-5xl px-8 h-full md:h-auto overflow-y-auto md:overflow-visible content-center py-20 md:py-0">
                        <div className="space-y-4 group">
                            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10 group-hover:bg-accent1 group-hover:text-black transition-colors duration-300">
                                <Code size={32} />
                            </div>
                            <h3 className="font-syne text-3xl md:text-4xl font-bold">Development</h3>
                            <p className="font-mono text-zinc-500 text-sm">Next.js, React, Node, Python, Flutter, Java, C,TypeScript, JavaScript</p>
                        </div>
                        <div className="space-y-4 group md:mt-20">
                            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10 group-hover:bg-accent1 group-hover:text-black transition-colors duration-300">
                                <Globe size={32} />
                            </div>
                            <h3 className="font-syne text-3xl md:text-4xl font-bold">Digital Art</h3>
                            <p className="font-mono text-zinc-500 text-sm">Figma, WebGL, Shader Programming</p>
                        </div>
                        <div className="space-y-4 group">
                            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10 group-hover:bg-accent1 group-hover:text-black transition-colors duration-300">
                                <Cpu size={32} />
                            </div>
                            <h3 className="font-syne text-3xl md:text-4xl font-bold">Engineering</h3>
                            <p className="font-mono text-zinc-500 text-sm">System Architecture, Database Design</p>
                        </div>
                    </div>
                </div>

                {/* Panel 3: Biography */}
                <div className="h-item w-screen h-full flex-shrink-0 flex items-center justify-center bg-black border-r border-white/10 px-8">
                    <div className="flex flex-col md:flex-row gap-12 max-w-6xl items-center">
                        <div className="w-full md:w-1/2">
                            <h2 className="font-syne text-5xl md:text-8xl font-bold uppercase leading-none">
                                From <br /><span className="text-zinc-700">Kerala</span><br />to the <br /><span className="text-accent1">Web</span>
                            </h2>
                        </div>
                        <div className="w-full md:w-1/2 font-inter text-lg md:text-xl text-zinc-400 space-y-6">
                            <p>
                                Born in the high ranges of Idukki, I learned early that everything connects. Nature is a system. Code is just another way to describe that system.
                            </p>
                            <p>
                                Currently pursuing my B.Tech, but my real education happens in the terminal and the browser console. I break things to see how they work, then build them back better.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Panel 4: CTA */}
                <div className="h-item w-screen h-full flex-shrink-0 flex items-center justify-center bg-accent1 text-black">
                    <div className="text-center">
                        <h2 className="font-syne text-[10vw] font-bold uppercase leading-[0.8] mb-8">
                            Start <br />Now.
                        </h2>
                        <Link href="/contact" className="inline-flex items-center gap-4 text-2xl md:text-4xl font-mono border-b-2 border-black pb-2 hover:gap-8 transition-all duration-300">
                            Start a Project <ArrowRight size={40} />
                        </Link>
                    </div>
                </div>

            </section>

            <footer className="py-8 text-center font-mono text-xs text-zinc-800">
                SYSTEM STATUS: ONLINE • 2025
            </footer>

        </main>
    );
}
