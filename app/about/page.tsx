"use client";

import Navigation from "@/components/nav/Navigation";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowDownRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
    { value: "3+", label: "Years building" },
    { value: "20+", label: "Projects shipped" },
    { value: "5", label: "Domains of craft" },
    { value: "∞", label: "Problems to solve" },
];

export default function AboutPage() {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Subtle fade-in animations
        gsap.from(".fade-in", {
            y: 40,
            opacity: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: "power3.out",
        });

        // Reveal on scroll
        gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
            gsap.from(el, {
                y: 60,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                },
            });
        });

        // Subtle parallax for accent elements
        gsap.to(".accent-line", {
            scaleX: 1,
            transformOrigin: "left",
            duration: 1.8,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".intro",
                start: "top 70%",
            },
        });
    }, { scope: containerRef });

    return (
        <main ref={containerRef} className="bg-black text-white selection:bg-accent1 selection:text-black overflow-x-hidden">
            <Navigation />

            {/* Grain Overlay */}
            <div
                className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100] mix-blend-overlay"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                }}
            />

            {/* HERO */}
            <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-20 pt-32 pb-20">
                <div className="max-w-[1400px] w-full mx-auto">
                    <div className="fade-in">
                        <p className="font-mono text-xs md:text-sm tracking-[0.3em] uppercase text-zinc-500 mb-8 md:mb-12">
                            [ about ]
                        </p>
                    </div>

                    <div className="fade-in">
                        <h1 className="font-syne font-bold text-[clamp(3rem,12vw,12rem)] leading-[0.85] tracking-tight">
                            DENNIS
                            <br />
                            <span className="relative inline-block">
                                SABU
                                <span className="absolute -top-[2%] -right-[4%] w-[8%] h-[8%] rounded-full bg-accent1" />
                            </span>
                        </h1>
                    </div>

                    <div className="mt-12 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
                        <div className="lg:col-span-5 fade-in">
                            <p className="font-mono text-xs md:text-sm text-zinc-600 tracking-wider">
                                WEB & APP DEVELOPER / UI-UX DESIGNER / ENGINEER
                            </p>
                        </div>
                        <div className="lg:col-span-7 fade-in">
                            <p className="font-inter text-lg md:text-xl lg:text-2xl leading-relaxed text-zinc-300 max-w-2xl">
                                I build digital spaces that feel considered. Less noise, more intent.
                                Precision in logic, care in motion.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-10 left-6 md:left-12 lg:left-20 fade-in">
                    <div className="flex items-center gap-3 text-zinc-600 font-mono text-xs tracking-wider">
                        <ArrowDownRight size={14} />
                        <span>SCROLL</span>
                    </div>
                </div>
            </section>

            {/* INTRO */}
            <section className="intro relative px-6 md:px-12 lg:px-20 py-20 md:py-32">
                <div className="max-w-[1400px] w-full mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
                        <div className="lg:col-span-4 reveal">
                            <div className="sticky top-32">
                                <p className="font-mono text-xs tracking-[0.3em] uppercase text-zinc-600 mb-6">
                                    [ 01 / approach ]
                                </p>
                                <h2 className="font-syne text-4xl md:text-5xl lg:text-6xl font-bold leading-[0.95]">
                                    Systems
                                    <br />
                                    over
                                    <br />
                                    <span className="text-accent1">spectacle</span>
                                </h2>
                                <div className="accent-line mt-10 h-[1px] w-full bg-gradient-to-r from-accent1 to-transparent scale-x-0" />
                            </div>
                        </div>

                        <div className="lg:col-span-8 space-y-12 md:space-y-16">
                            <div className="reveal">
                                <p className="font-inter text-xl md:text-2xl lg:text-3xl leading-relaxed text-white max-w-3xl border-l-2 border-accent1 pl-6">
                                    Everything is a system. From full-stack websites and software, to hardware,
                                    embedded systems, robotics and AI automations — the goal is always to solve
                                    real problems with the simplest working solution.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 reveal">
                                <div className="space-y-4">
                                    <p className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-600">
                                        [ philosophy ]
                                    </p>
                                    <p className="font-inter text-base md:text-lg leading-relaxed text-zinc-400">
                                        I build at the intersection of bits and volts. Function over fluff.
                                        Practical over performative. If a solution can be simpler, it should be.
                                    </p>
                                </div>
                                <div className="space-y-4">
                                    <p className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-600">
                                        [ practice ]
                                    </p>
                                    <p className="font-inter text-base md:text-lg leading-relaxed text-zinc-400">
                                        I move between code, circuits and CAD. Writing APIs and UIs, prototyping
                                        with microcontrollers, wiring up sensors, building robots, and wiring AI
                                        agents to automate tedious work. I learn by building, test by breaking.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* STATS */}
            <section className="px-6 md:px-12 lg:px-20 py-12 border-t border-b border-white/5">
                <div className="max-w-[1400px] w-full mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 reveal">
                        {STATS.map((stat) => (
                            <div key={stat.label} className="bg-black px-8 py-10 flex flex-col gap-2 group hover:bg-zinc-950/80 transition-colors duration-500">
                                <span className="font-syne text-4xl md:text-5xl font-bold text-accent1">{stat.value}</span>
                                <span className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-600">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CRAFT */}
            <section className="relative px-6 md:px-12 lg:px-20 py-20 md:py-32 border-t border-white/5">
                <div className="max-w-[1400px] w-full mx-auto">
                    <div className="mb-16 md:mb-24 reveal">
                        <p className="font-mono text-xs tracking-[0.3em] uppercase text-zinc-600 mb-6">
                            [ 02 / craft ]
                        </p>
                        <h2 className="font-syne text-4xl md:text-6xl lg:text-7xl font-bold leading-[0.95] max-w-4xl">
                            From code to
                            <br />
                            <span className="text-zinc-600">circuits</span>
                        </h2>
                    </div>

                    <div className="reveal">
                        {/* Featured row: Software + Web */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 mb-px">
                            <div className="bg-black p-8 md:p-12 space-y-6 group hover:bg-zinc-950/80 transition-colors duration-500">
                                <div className="flex items-baseline justify-between">
                                    <span className="font-mono text-xs text-zinc-700">01</span>
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent1 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </div>
                                <div>
                                    <h3 className="font-syne text-3xl md:text-4xl font-bold mb-3">Software</h3>
                                    <p className="font-mono text-xs leading-relaxed text-zinc-500">
                                        Full-Stack Apps • APIs • Dashboards
                                    </p>
                                </div>
                            </div>

                            <div className="bg-black p-8 md:p-12 space-y-6 group hover:bg-zinc-950/80 transition-colors duration-500">
                                <div className="flex items-baseline justify-between">
                                    <span className="font-mono text-xs text-zinc-700">02</span>
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent1 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </div>
                                <div>
                                    <h3 className="font-syne text-3xl md:text-4xl font-bold mb-3">Web</h3>
                                    <p className="font-mono text-xs leading-relaxed text-zinc-500">
                                        Next.js • React • TypeScript • Node.js
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Secondary row: Hardware, Robotics, AI */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
                            <div className="bg-black p-8 md:p-10 space-y-6 group hover:bg-zinc-950/80 transition-colors duration-500">
                                <div className="flex items-baseline justify-between">
                                    <span className="font-mono text-xs text-zinc-700">03</span>
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent1 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </div>
                                <div>
                                    <h3 className="font-syne text-2xl md:text-3xl font-bold mb-3">Hardware & Embedded</h3>
                                    <p className="font-mono text-xs leading-relaxed text-zinc-500">
                                        Arduino • ESP32 • IOT • PCB Prototyping
                                    </p>
                                </div>
                            </div>

                            <div className="bg-black p-8 md:p-10 space-y-6 group hover:bg-zinc-950/80 transition-colors duration-500">
                                <div className="flex items-baseline justify-between">
                                    <span className="font-mono text-xs text-zinc-700">04</span>
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent1 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </div>
                                <div>
                                    <h3 className="font-syne text-2xl md:text-3xl font-bold mb-3">Robotics</h3>
                                    <p className="font-mono text-xs leading-relaxed text-zinc-500">
                                        Automation • Sensors • Actuators • Control Systems
                                    </p>
                                </div>
                            </div>

                            <div className="bg-black p-8 md:p-10 space-y-6 group hover:bg-zinc-950/80 transition-colors duration-500">
                                <div className="flex items-baseline justify-between">
                                    <span className="font-mono text-xs text-zinc-700">05</span>
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent1 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </div>
                                <div>
                                    <h3 className="font-syne text-2xl md:text-3xl font-bold mb-3">AI Automations</h3>
                                    <p className="font-mono text-xs leading-relaxed text-zinc-500">
                                        Agents • Workflows • Integrations • Smart Systems
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ROOTS */}
            <section className="relative px-6 md:px-12 lg:px-20 py-20 md:py-32">
                <div className="max-w-[1400px] w-full mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
                        <div className="lg:col-span-5 reveal">
                            <p className="font-mono text-xs tracking-[0.3em] uppercase text-zinc-600 mb-6">
                                [ 03 / focus ]
                            </p>
                            <h2 className="font-syne text-4xl md:text-5xl lg:text-6xl font-bold leading-[0.95]">
                                Build to
                                <br />
                                solve.
                                <br />
                                <span className="text-accent1">Ship to last.</span>
                            </h2>
                        </div>

                        <div className="lg:col-span-7 space-y-8 md:space-y-10 reveal">
                            <p className="font-inter text-lg md:text-xl lg:text-2xl leading-relaxed text-zinc-300 max-w-3xl">
                                I care more about solving the right problem than showing off the most
                                complex stack. Practical systems that save time, cut friction, or just
                                make something work better.
                            </p>
                            <p className="font-inter text-base md:text-lg leading-relaxed text-zinc-400 max-w-2xl">
                                From software and full-stack websites to hardware, embedded systems,
                                robotics and AI automations — I build end to end. Idea to prototype,
                                prototype to working product.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="relative px-6 md:px-12 lg:px-20 py-24 md:py-40 border-t border-white/5">
                <div className="max-w-[1400px] w-full mx-auto">
                    <div className="reveal">
                        <p className="font-mono text-xs tracking-[0.3em] uppercase text-zinc-600 mb-8">
                            [ ready when you are ]
                        </p>
                        <h2 className="font-syne font-bold text-[clamp(3rem,14vw,14rem)] leading-[0.85] tracking-tight mb-16">
                            LET&apos;S
                            <br />
                            <span className="relative inline-block">
                                TALK
                                <span className="absolute -top-[2%] -right-[3%] w-[6%] h-[6%] rounded-full bg-accent1" />
                            </span>
                        </h2>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 sm:gap-16">
                            <Link
                                href="/contact"
                                className="group inline-flex items-center gap-4 font-mono text-sm md:text-base tracking-wider uppercase text-white hover:text-accent1 transition-colors duration-300"
                            >
                                <span className="relative">
                                    Start a conversation
                                    <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-white/30 group-hover:bg-accent1 transition-colors duration-300" />
                                </span>
                                <ArrowDownRight
                                    size={18}
                                    className="group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-300"
                                />
                            </Link>
                            <span className="font-mono text-xs text-zinc-700 tracking-wider">OR REACH OUT DIRECTLY</span>
                            <a
                                href="mailto:dennissabu412@gmail.com"
                                className="group font-mono text-xs tracking-wider text-zinc-500 hover:text-white transition-colors duration-300 relative"
                            >
                                <span className="relative">
                                    dennissabu412@gmail.com
                                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-300" />
                                </span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="px-6 md:px-12 lg:px-20 py-8 border-t border-white/5">
                <div className="max-w-[1400px] w-full mx-auto flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs text-zinc-700">
                    <span>DENNIS SABU</span>
                    <span>SYSTEM STATUS: ONLINE</span>
                    <span>{new Date().getFullYear()}</span>
                </div>
            </footer>
        </main>
    );
}
