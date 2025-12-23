"use client";

import { useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: "Neon Nexus",
        description: "A cyberpunk-inspired e-commerce platform with 3D product previews and real-time inventory tracking.",
        tech: ["Next.js", "Three.js", "Shopify API"],
        color: "#CCFF00",
        image: "/project1.jpg" // Placeholder
    },
    {
        title: "Aether Lens",
        description: "AI-powered creative assistant that generates UI layouts from natural language descriptions.",
        tech: ["React", "OpenAI", "Tailwind"],
        color: "#8B5CF6",
        image: "/project2.jpg" // Placeholder
    },
    {
        title: "Orbital Flow",
        description: "Project management dashboard with gravitational physics-based task organization.",
        tech: ["Vue", "Matter.js", "Firebase"],
        color: "#FF5F56",
        image: "/project3.jpg" // Placeholder
    },
    {
        title: "Echo Vault",
        description: "Decentralized data storage solution with quantum-resistant encryption protocols.",
        tech: ["Rust", "WASM", "Solidity"],
        color: "#27C93F",
        image: "/project4.jpg" // Placeholder
    }
];

export default function ProjectStack() {
    return (
        <section id="projects" className="bg-black text-white py-16 md:py-32 relative z-10">
            <div className="container mx-auto px-4 mb-12 md:mb-20">
                <h2 className="font-syne text-3xl md:text-7xl font-bold mb-4 md:mb-6 leading-tight">
                    Selected <span className="text-accent2">Works</span>.
                </h2>
                <p className="font-inter text-zinc-400 text-sm md:text-lg max-w-xl">
                    A curation of digital ecosystems. Each project is a new universe of logic and design.
                </p>
            </div>

            <div className="container mx-auto px-4 flex flex-col gap-16 md:gap-40 pb-16 md:pb-32">
                {projects.map((project, index) => (
                    <ProjectCard key={index} project={project} index={index} />
                ))}
            </div>
        </section>
    );
}

function ProjectCard({ project, index }: { project: any, index: number }) {
    return (
        <div className="sticky top-16 md:top-20 min-h-[70vh] md:min-h-[600px] w-full bg-zinc-900 border border-white/10 rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl transition-transform duration-500 hover:scale-[1.01] md:hover:scale-[1.02] origin-top">
            <div className="grid grid-cols-1 lg:grid-cols-2 h-full">

                {/* Content Side */}
                <div className="p-6 md:p-16 flex flex-col justify-between h-full bg-zinc-900/50 backdrop-blur-sm">
                    <div>
                        <div className="flex flex-wrap gap-2 md:gap-4 mb-6 md:mb-8">
                            {project.tech.map((t: string) => (
                                <span key={t} className="px-2 py-1 md:px-3 rounded-full border border-white/20 text-[10px] md:text-xs font-mono text-zinc-300 uppercase">
                                    {t}
                                </span>
                            ))}
                        </div>
                        <h3 className="font-syne text-2xl md:text-6xl font-bold mb-4 md:mb-6 text-white leading-tight">
                            {project.title}
                        </h3>
                        <p className="font-inter text-zinc-400 text-sm md:text-xl leading-relaxed line-clamp-4 md:line-clamp-none">
                            {project.description}
                        </p>
                    </div>

                    <div className="mt-8 md:mt-12 flex items-center gap-4">
                        <button className="px-6 py-2 md:px-8 md:py-3 rounded-full bg-white text-black font-bold font-mono text-xs md:text-sm hover:bg-accent1 transition-colors">
                            VIEW CASE STUDY
                        </button>
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 flex items-center justify-center text-white/50 group-hover:bg-white group-hover:text-black transition-all">
                            →
                        </div>
                    </div>
                </div>

                {/* Visual Side (Gradient/Image Placeholder) */}
                <div
                    className="relative h-[200px] md:h-full min-h-[200px] bg-cover bg-center"
                    style={{ backgroundColor: project.color, backgroundImage: `linear-gradient(135deg, ${project.color}20 0%, #000 100%)` }}
                >
                    <div className="absolute inset-0 flex items-center justify-center opacity-30 font-syne font-bold text-6xl md:text-9xl text-black">
                        {index + 1}
                    </div>
                </div>
            </div>
        </div>
    )
}
