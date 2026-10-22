"use client";

import { useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "@/lib/data";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectStack() {
    const sectionRef = useRef<HTMLElement>(null);
    // Select top 4 projects
    const selectedProjects = PROJECTS.slice(0, 4);

    useGSAP(() => {
        gsap.fromTo(".projects-heading",
            { y: 40, opacity: 0 },
            {
                y: 0, opacity: 1, duration: 1, ease: "power3.out",
                scrollTrigger: {
                    trigger: ".projects-heading",
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            }
        );
    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} id="projects" className="bg-black text-white py-16 md:py-32 relative z-10">
            <div className="container mx-auto px-4 mb-12 md:mb-20 projects-heading">
                <h2 className="font-syne text-3xl md:text-7xl font-bold mb-4 md:mb-6 leading-tight">
                    Selected <span className="text-accent2">Works</span>.
                </h2>
                <p className="font-inter text-zinc-400 text-sm md:text-lg max-w-xl">
                    A curation of digital ecosystems. Each project is a new universe of logic and design.
                </p>
            </div>

            <div className="container mx-auto px-4 flex flex-col gap-16 md:gap-40 pb-16 md:pb-32">
                {selectedProjects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                ))}
            </div>
        </section>
    );
}

function ProjectCard({ project, index }: { project: any, index: number }) {
    const cardRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.fromTo(cardRef.current,
            { y: 60, opacity: 0 },
            {
                y: 0, opacity: 1, duration: 1, ease: "power3.out",
                scrollTrigger: {
                    trigger: cardRef.current,
                    start: "top 88%",
                    toggleActions: "play none none none"
                }
            }
        );
    }, { scope: cardRef });

    return (
        <div
            ref={cardRef}
            className="sticky top-16 md:top-20 min-h-[70vh] md:min-h-[600px] w-full bg-zinc-900 border border-white/10 rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl transition-transform duration-500 origin-top group"
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 h-full">

                {/* Content Side */}
                <div className="p-6 md:p-16 flex flex-col justify-between h-full bg-zinc-900/50 backdrop-blur-sm order-2 lg:order-1">
                    <div>
                        <div className="flex flex-wrap gap-2 md:gap-4 mb-6 md:mb-8">
                            {project.services.split(", ").slice(0, 3).map((t: string) => (
                                <span key={t} className="px-2 py-1 md:px-3 rounded-full border border-white/20 text-[10px] md:text-xs font-mono text-zinc-300 uppercase">
                                    {t}
                                </span>
                            ))}
                        </div>
                        <h3 className="font-syne text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 text-white leading-tight">
                            {project.project}
                        </h3>
                        <p className="font-inter text-zinc-400 text-sm md:text-lg leading-relaxed line-clamp-4">
                            {project.solution}
                        </p>
                    </div>

                    <div className="mt-8 md:mt-12 flex items-center gap-4">
                        <Link href={`/case-study/${project.slug}`}>
                            <button className="group/btn relative px-6 py-2 md:px-8 md:py-3 rounded-full bg-transparent border border-white/20 overflow-hidden hover:border-accent1 transition-colors duration-300">
                                <span className="relative z-10 font-mono text-xs md:text-sm font-bold uppercase tracking-wider group-hover/btn:text-black transition-colors duration-300">View Case Study</span>
                                <div className="absolute inset-0 bg-accent1 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out" />
                            </button>
                        </Link>
                        <Link href={`/case-study/${project.slug}`} className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:bg-white hover:text-black transition-all">
                            <ArrowUpRight size={20} />
                        </Link>
                    </div>
                </div>

                {/* Visual Side */}
                <div className="relative h-[300px] lg:h-full min-h-[300px] bg-zinc-800 order-1 lg:order-2 overflow-hidden transition-opacity">
                    <Image
                        src={project.image}
                        alt={project.project}
                        fill
                        className={`object-cover transition-transform duration-700 group-hover:scale-105 ${project.imageFit || "object-center"}`}
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent opacity-60 lg:opacity-30" />

                    {/* Number Overlay */}
                    <div className="absolute top-4 right-4 lg:bottom-8 lg:right-8 lg:top-auto font-syne font-bold text-6xl md:text-8xl text-white/10 select-none z-10">
                        0{index + 1}
                    </div>
                </div>
            </div>
        </div>
    );
}
