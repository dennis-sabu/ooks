"use client";

import Navigation from "@/components/nav/Navigation";
import SkillsBento from "@/components/bento/SkillsBento";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-black text-white">
            <Navigation />

            {/* Spacer for fixed nav */}
            <div className="h-20" />

            {/* Reusing Bento for now - effectively "About" content */}
            <SkillsBento />

            <section className="container mx-auto px-4 py-20 pb-40">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Image Placeholder */}
                    <div className="aspect-[3/4] rounded-3xl bg-zinc-900 border border-white/10 flex items-center justify-center overflow-hidden relative group">
                        <div className="absolute inset-0 bg-gradient-to-tr from-accent1/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <span className="font-mono text-zinc-500">[USER IMAGE SLOT]</span>
                    </div>

                    <div className="space-y-8">
                        <h2 className="font-syne text-5xl md:text-7xl font-bold leading-tight">
                            Beyond the <br /><span className="text-accent2">Code</span>.
                        </h2>
                        <div className="space-y-6 text-zinc-400 font-inter text-lg">
                            <p>
                                I'm Dennis Sabu, an engineer and artist from the lush landscapes of Idukki, Kerala.
                                My journey isn't just about syntax and algorithms; it's about crafting digital experiences that feel human, organic, and alive.
                            </p>
                            <p>
                                Currently pursuing my B.Tech in Electronics & Computer Engineering, I bridge the gap between hardware logic and software creativity.
                            </p>
                            <p>
                                When I'm not coding, I'm likely exploring digital art, refining UI interaction patterns, or debugging reality itself.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
