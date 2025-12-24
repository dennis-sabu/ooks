"use client";

import Image from "next/image";
import Link from "next/link";
import { MoveUpRight } from "lucide-react";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Project } from "@/lib/data";

interface WorkCardProps {
    project: Project;
}

export default function WorkCard({ project }: WorkCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const cursorRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const card = cardRef.current;
        if (!card) return;

        // Mouse follow effect for the custom cursor/button
        const xTo = gsap.quickTo(cursorRef.current, "x", { duration: 0.3, ease: "power3" });
        const yTo = gsap.quickTo(cursorRef.current, "y", { duration: 0.3, ease: "power3" });

        const handleMouseMove = (e: MouseEvent) => {
            const rect = card.getBoundingClientRect();
            xTo(e.clientX - rect.left - 32); // Center offset
            yTo(e.clientY - rect.top - 32);
        };

        const handleMouseEnter = () => {
            gsap.to(cursorRef.current, { scale: 1, opacity: 1, duration: 0.3 });
        };

        const handleMouseLeave = () => {
            gsap.to(cursorRef.current, { scale: 0, opacity: 0, duration: 0.3 });
        };

        card.addEventListener("mousemove", handleMouseMove);
        card.addEventListener("mouseenter", handleMouseEnter);
        card.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            card.removeEventListener("mousemove", handleMouseMove);
            card.removeEventListener("mouseenter", handleMouseEnter);
            card.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, { scope: cardRef });

    return (
        <div ref={cardRef} className="group relative break-inside-avoid">
            <Link href={`/case-study/${project.slug}`} className="block">

                {/* Image Container - UNIFORM ASPECT RATIO */}
                {/* Always use a wide aspect ratio for consistency */}
                <div className="relative overflow-hidden rounded-2xl bg-zinc-900 border border-white/5 transition-transform duration-700 ease-out group-hover:scale-[0.98] aspect-[16/10] w-full">

                    <Image
                        src={project.image}
                        alt={project.project}
                        fill
                        className={`object-cover transition-transform duration-1000 ease-out group-hover:scale-110 ${project.imageFit || 'object-center'}`}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />

                    {/* Floating Cursor/Button (Visible on Hover) */}
                    <div ref={cursorRef} className="absolute top-0 left-0 w-16 h-16 bg-accent1 rounded-full flex items-center justify-center pointer-events-none opacity-0 scale-0 z-20 mix-blend-difference">
                        <MoveUpRight className="text-black w-6 h-6" />
                    </div>
                </div>

                {/* Meta Data (Magazine Look) */}
                <div className="mt-6 flex flex-col items-start px-2">
                    <div className="flex items-center gap-4 mb-2 w-full justify-between">
                        <h3 className="font-syne text-3xl md:text-4xl font-bold uppercase leading-none text-white group-hover:text-accent1 transition-colors duration-300">
                            {project.project}
                        </h3>
                        <span className="font-mono text-xs text-zinc-500">/{project.id}</span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                        {project.services.split(", ").slice(0, 3).map((tag, i) => (
                            <span key={i} className="px-2 py-1 text-[10px] font-mono border border-white/10 rounded-full text-zinc-400 uppercase tracking-widest bg-zinc-900/50">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <p className="font-mono text-sm text-zinc-500 line-clamp-2 max-w-[90%]">
                        {project.solution}
                    </p>
                </div>
            </Link>
        </div>
    );
}
