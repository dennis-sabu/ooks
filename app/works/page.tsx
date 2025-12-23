"use client";

import Navigation from "@/components/nav/Navigation";
import Link from "next/link";
import { MoveUpRight } from "lucide-react";

// Placeholder data - replace with real project data
const WORKS = [
    {
        id: "01",
        title: "Clinix AI",
        category: "Web Design / App Design",
        image: "/project1.jpg", // Needs real image
        slug: "clinix-ai",
        className: "md:col-span-2 md:row-span-2" // Large Featured
    },
    {
        id: "02",
        title: "Synergies4",
        category: "Web Design / Development",
        image: "/project2.jpg",
        slug: "synergies-4",
        className: "md:col-span-1 md:row-span-1"
    },
    {
        id: "03",
        title: "Curehire",
        category: "Web Design / Branding",
        image: "/project3.jpg",
        slug: "curehire",
        className: "md:col-span-1 md:row-span-1"
    },
    {
        id: "04",
        title: "OWASP",
        category: "Web Design / Development",
        image: "/project4.jpg",
        slug: "owasp",
        className: "md:col-span-2 md:row-span-1" // Wide
    },
    {
        id: "05",
        title: "Feature",
        category: "App Design / Dev",
        image: "/project2.jpg", // Reuse for now
        slug: "feature",
        className: "md:col-span-1 md:row-span-2" // Tall
    }
];

export default function WorksPage() {
    return (
        <main className="min-h-screen bg-black text-white selection:bg-accent1 selection:text-black">
            <Navigation />

            <div className="container mx-auto px-4 pt-32 pb-20">
                <header className="mb-20 flex justify-between items-end">
                    <h1 className="font-syne text-[15vw] leading-none font-bold tracking-tighter uppercase">
                        Work
                    </h1>
                    <div className="hidden md:block mb-4 font-mono text-zinc-500">
                // SELECTED PROJECTS <br />
                // 2023 - 2025
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]">
                    {WORKS.map((work) => (
                        <Link
                            key={work.id}
                            href={`/case-study/${work.slug}`}
                            className={`group relative rounded-3xl overflow-hidden bg-zinc-900 border border-white/5 ${work.className}`}
                        >
                            {/* Image Placeholder - Replace with Next/Image */}
                            <div className="absolute inset-0 bg-zinc-800 group-hover:scale-105 transition-transform duration-700 ease-out">
                                {/* Setup for user image later */}
                                <div className="w-full h-full flex items-center justify-center text-zinc-700 font-syne text-9xl font-bold opacity-20">
                                    {work.id}
                                </div>
                            </div>

                            {/* Content Overlay */}
                            <div className="absolute inset-0 p-6 flex flex-col justify-between bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="flex justify-between items-start">
                                    <span className="font-mono text-xs text-white/60">{work.id}</span>
                                    <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center -translate-y-4 translate-x-4 opacity-0 group-hover:translate-y-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                                        <MoveUpRight size={16} />
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-syne text-3xl font-bold mb-1">{work.title}</h3>
                                    <div className="flex flex-wrap gap-2 text-xs font-mono text-white/70 uppercase">
                                        {work.category.split(" / ").map((tag, i) => (
                                            <span key={i} className="px-2 py-1 border border-white/20 rounded-full bg-black/50 backdrop-blur-md">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}
