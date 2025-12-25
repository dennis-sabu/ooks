"use client";

export const runtime = 'edge';

import Navigation from "@/components/nav/Navigation";
import { PROJECTS } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { useParams } from "next/navigation"; // Correct hook
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function CaseStudyPage() {
    const params = useParams(); // Unwrap params
    const slug = params?.slug as string;
    const project = PROJECTS.find((p) => p.slug === slug);
    const containerRef = useRef<HTMLDivElement>(null);
    const heroImageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Enforce scroll to top immediately
        if ('scrollRestoration' in history) {
            history.scrollRestoration = 'manual';
        }
        window.scrollTo(0, 0);

        // Safety timeout in case of layout shifts
        const timeout = setTimeout(() => {
            window.scrollTo(0, 0);
        }, 50);

        return () => clearTimeout(timeout);
    }, []);

    gsap.registerPlugin(ScrollTrigger);

    useGSAP(() => {
        if (!project) return;

        const timeline = gsap.timeline();

        // Reveal Hero Text
        timeline.from(".hero-text", {
            y: 100,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: "power3.out"
        })
            .from(".hero-image", {
                scale: 0.9,
                opacity: 0,
                duration: 1,
                ease: "circ.out"
            }, "-=0.5");

        // Parallax Effect on Hero Image
        gsap.to(heroImageRef.current, {
            scrollTrigger: {
                trigger: ".hero-section",
                start: "top top",
                end: "bottom top",
                scrub: true,
            },
            y: 150,
            scale: 1.05
        });

        // Content Reveal
        gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((section) => {
            gsap.from(section, {
                scrollTrigger: {
                    trigger: section,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                ease: "power2.out"
            });
        });

    }, { scope: containerRef, dependencies: [project] });

    if (!project) {
        return (
            <main className="min-h-screen bg-black flex items-center justify-center text-white">
                <h1 className="text-4xl font-syne">Project Not Found</h1>
            </main>
        );
    }

    const isApp = project.layout === "Tall" || project.category.includes("Mobile");

    return (
        <main ref={containerRef} className="min-h-screen bg-black text-white selection:bg-accent1 selection:text-black overflow-x-hidden">
            <Navigation />

            {/* Grain Overlay */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100] mix-blend-overlay"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
            />

            <article className="container mx-auto px-4 md:px-8 pt-32 pb-20">
                {/* Back Button */}
                <div className="mb-10">
                    <Link href="/works" className="inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-colors group font-mono text-sm uppercase tracking-widest">
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                        Back to Works
                    </Link>
                </div>

                {/* Hero Section */}
                <header className="hero-section mb-20 md:mb-32 relative">
                    <div className="hero-text mb-4 text-accent1 font-mono uppercase tracking-widest text-sm">
                        /{project.id} — {project.category}
                    </div>
                    <h1 className="hero-text font-syne text-[12vw] md:text-[8vw] leading-[0.9] font-bold tracking-tighter uppercase text-white mb-12">
                        {project.project}
                    </h1>

                    {/* Stats Grid */}
                    <div className="hero-text grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-b border-white/10 py-8 mb-16 font-mono text-sm">
                        <div>
                            <span className="block text-zinc-500 mb-2">CLIENT</span>
                            <span className="uppercase text-white">{project.client}</span>
                        </div>
                        <div>
                            <span className="block text-zinc-500 mb-2">YEAR</span>
                            <span className="uppercase text-white">{project.year}</span>
                        </div>
                        <div>
                            <span className="block text-zinc-500 mb-2">SERVICES</span>
                            <span className="uppercase text-white">{project.services}</span>
                        </div>
                        <div className="flex flex-col justify-between">
                            <div>
                                <span className="block text-zinc-500 mb-2">LINKS</span>
                                <div className="flex gap-4 mb-4">
                                    {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent1 transition-colors"><Github size={20} /></a>}
                                    {!project.liveUrl && !project.repoUrl && <span className="text-zinc-600">Private</span>}
                                </div>
                            </div>

                            {project.liveUrl && (
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-accent1 border border-accent1/20 bg-accent1/5 px-4 py-2 rounded-full hover:bg-accent1 hover:text-black transition-all duration-300 w-fit"
                                >
                                    <span className="uppercase tracking-widest text-xs font-bold">Visit Website</span>
                                    <ExternalLink size={14} />
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Hero Image - Hidden for KeepUp App as requested */}
                    {slug !== 'keepup-app' && (
                        <div className="hero-image relative w-full rounded-3xl overflow-hidden bg-zinc-900 border border-white/5">
                            <div
                                ref={heroImageRef}
                                className={`relative ${isApp ? 'py-12 md:py-20 flex items-center justify-center bg-zinc-900' : 'aspect-video'}`}
                            >
                                {/* For App: Show image contained/centered to look like a phone */}
                                {isApp ? (
                                    <div className="relative w-[60%] md:w-[28%] aspect-[9/19] rounded-[2.5rem] shadow-[0_0_50px_-12px_rgba(255,255,255,0.1)] border-[8px] border-zinc-800 overflow-hidden bg-black">
                                        <Image
                                            src={project.image}
                                            alt={project.project}
                                            fill
                                            className="object-cover"
                                            sizes="(max-width: 768px) 60vw, 30vw"
                                            priority
                                        />
                                        {/* Phone Notch/Bar simulated */}
                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-6 bg-black rounded-b-xl z-10" />
                                    </div>
                                ) : (
                                    <Image
                                        src={project.image}
                                        alt={project.project}
                                        fill
                                        className="object-cover hover:scale-105 transition-transform duration-[2s] ease-out"
                                        sizes="90vw"
                                        priority
                                    />
                                )}
                            </div>
                        </div>
                    )}
                </header>

                {/* Narrative Section */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-32">
                    <div className="md:col-span-4 reveal-section">
                        <h2 className="font-syne text-5xl font-bold uppercase mb-8 text-white">
                            The<br /><span className="text-zinc-600">Challenge</span>
                        </h2>
                    </div>
                    <div className="md:col-span-8 reveal-section">
                        <p className="font-mono text-lg md:text-xl text-zinc-300 leading-relaxed max-w-2xl">
                            {project.challenge}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-32">
                    <div className="md:col-span-4 order-last md:order-first reveal-section">
                        {/* Placeholder for tech stack or extra info */}
                        <div className="p-8 border border-white/10 rounded-2xl bg-zinc-900/30">
                            <h3 className="font-syne text-xl font-bold mb-4 uppercase">Tech Stack</h3>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1 bg-white/5 rounded-full text-xs font-mono">Next.js</span>
                                <span className="px-3 py-1 bg-white/5 rounded-full text-xs font-mono">Tailwind</span>
                                <span className="px-3 py-1 bg-white/5 rounded-full text-xs font-mono">GSAP</span>
                                <span className="px-3 py-1 bg-white/5 rounded-full text-xs font-mono">React</span>
                            </div>
                        </div>
                    </div>
                    <div className="md:col-span-8 reveal-section">
                        <h2 className="font-syne text-5xl font-bold uppercase mb-8 text-white">
                            The<br /><span className="text-accent1">Solution</span>
                        </h2>
                        <p className="font-mono text-lg md:text-xl text-zinc-300 leading-relaxed max-w-2xl">
                            {project.solution}
                        </p>
                    </div>
                </div>

                {/* Gallery (If exists) */}
                {project.gallery && project.gallery.length > 0 && (
                    <div className="space-y-16 mb-32 reveal-section">
                        <h2 className="font-syne text-8xl md:text-[10vw] font-bold uppercase opacity-10">Gallery</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {project.gallery.map((img, i) => (
                                <div key={i} className={`relative overflow-hidden rounded-3xl border border-white/5 ${isApp ? 'py-12 flex items-center justify-center bg-zinc-900' : 'aspect-video'}`}>
                                    {isApp ? (
                                        <div className="relative w-[85%] md:w-[60%] aspect-[9/19] shadow-2xl rounded-[2rem] overflow-hidden border-[6px] border-zinc-800 bg-black">
                                            <Image
                                                src={img}
                                                alt={`Gallery ${i}`}
                                                fill
                                                className="object-cover"
                                                sizes="(max-width: 768px) 80vw, 40vw"
                                            />
                                        </div>
                                    ) : (
                                        <Image src={img} alt={`Gallery ${i}`} fill className="object-cover hover:scale-105 transition-transform duration-700" sizes="(max-width: 768px) 100vw, 50vw" />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Navigation Footer */}
                <footer className="border-t border-white/10 pt-20 flex justify-between items-center group cursor-pointer reveal-section">
                    <Link href="/works" className="w-full">
                        <div className="font-mono text-sm text-zinc-500 mb-4 uppercase">Next Project</div>
                        <div className="flex justify-between items-center">
                            <h2 className="font-syne text-4xl md:text-6xl font-bold uppercase group-hover:text-accent1 transition-colors">
                                View All Works
                            </h2>
                            <ExternalLink size={40} className="opacity-0 group-hover:opacity-100 -translate-x-10 group-hover:translate-x-0 transition-all duration-300 transform" />
                        </div>
                    </Link>
                </footer>

            </article>
        </main>
    );
}
