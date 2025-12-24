"use client";

import { BentoGrid, BentoCard } from "./BentoGrid";

export default function SkillsBento() {
    return (
        <section id="about" className="py-16 md:py-32 bg-black text-white relative z-10">
            <div className="container mx-auto px-4 mb-8 md:mb-16">
                <h2 className="font-syne text-4xl md:text-7xl font-bold mb-4 md:mb-6">
                    Engineering <span className="text-accent1">Art</span>.
                </h2>
                <p className="font-inter text-zinc-400 text-base md:text-lg max-w-2xl">
                    Currently pursuing B.Tech in Electronics & Computer Engineering.
                    I blend technical precision with artistic intuition to build immersive digital experiences.
                </p>
            </div>

            <BentoGrid>
                {/* The Web - List Style */}
                <BentoCard
                    title="Frontend"
                    subtitle="CORE STACK"
                    colSpan={2}
                    className="h-[300px] md:h-[400px] group"
                >
                    <div className="w-full h-full p-6 md:p-8 flex flex-col justify-end bg-zinc-900 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-20 font-syne text-6xl md:text-9xl font-bold text-white leading-none select-none">
                            WEB
                        </div>
                        <ul className="space-y-2 relative z-10 font-mono text-base md:text-xl text-zinc-400 group-hover:text-white transition-colors">
                            <li className="border-b border-white/10 pb-1 flex justify-between">
                                <span>React / Next.js</span>
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-accent1">01</span>
                            </li>
                            <li className="border-b border-white/10 pb-1 flex justify-between">
                                <span>TypeScript</span>
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-accent1 delay-75">02</span>
                            </li>
                            <li className="border-b border-white/10 pb-1 flex justify-between">
                                <span>Tailwind / GSAP</span>
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-accent1 delay-150">03</span>
                            </li>
                            <li className="border-b border-white/10 pb-1 flex justify-between">
                                <span>Three.js / R3F</span>
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-accent1 delay-200">04</span>
                            </li>
                        </ul>
                    </div>
                </BentoCard>

                {/* The App - Bold Typo */}
                <BentoCard
                    title="Mobile"
                    subtitle="CROSS PLATFORM"
                    colSpan={1}
                    className="h-[300px] md:h-[400px] group bg-accent2"
                >
                    <div className="w-full h-full flex items-center justify-center bg-accent2 text-black relative overflow-hidden p-4 md:p-6">
                        <div className="font-syne font-bold text-4xl md:text-6xl text-center leading-none tracking-tighter mix-blend-multiply group-hover:scale-110 transition-transform duration-500">
                            FLUTTER<br />DART<br />MOBILE
                        </div>
                        <div className="absolute bottom-4 right-4 animate-spin-slow">
                            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M20 0L24 16L40 20L24 24L20 40L16 24L0 20L16 16L20 0Z" fill="black" />
                            </svg>
                        </div>
                    </div>
                </BentoCard>

                {/* The Intelligence - Kinetic Typography */}
                <BentoCard
                    title="Backend & AI"
                    subtitle="SYSTEM ARCHITECTURE"
                    colSpan={3}
                    className="h-[300px] md:h-[350px] group"
                >
                    <div className="w-full h-full bg-black relative overflow-hidden flex flex-col justify-center">
                        {/* Marquee Effect */}
                        <div className="whitespace-nowrap flex gap-4 md:gap-8 animate-marquee font-syne font-bold text-4xl md:text-8xl text-zinc-800 group-hover:text-zinc-700 transition-colors">
                            <span>PYTHON</span>
                            <span className="text-accent1">NODE.JS</span>
                            <span>SQL</span>
                            <span>PYTORCH</span>
                            <span>DOCKER</span>
                            <span>AWS</span>
                        </div>
                        <div className="whitespace-nowrap flex gap-4 md:gap-8 animate-marquee-reverse font-syne font-bold text-4xl md:text-8xl text-zinc-800 group-hover:text-zinc-700 transition-colors mt-2 md:mt-4">
                            <span>TENSORFLOW</span>
                            <span>GRAPHQL</span>
                            <span className="text-white">API DESIGN</span>
                            <span>LINUX</span>
                        </div>

                        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black pointer-events-none" />
                    </div>
                </BentoCard>
            </BentoGrid>
        </section>
    );
}
