"use client";

import { useRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Footer() {
    return (
        <footer id="contact" className="relative bg-black text-white py-16 md:py-32 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute bottom-0 left-0 w-full h-[300px] md:h-[500px] bg-gradient-to-t from-accent2/20 to-transparent pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10 text-center">
                <h2 className="font-syne text-4xl md:text-9xl font-bold mb-8 md:mb-12 tracking-tighter">
                    <span className="block text-zinc-800">WHAT&apos;S</span>
                    <span className="block text-white">NEXT?</span>
                </h2>

                <p className="font-inter text-zinc-400 text-lg md:text-xl max-w-xl mx-auto mb-16">
                    Always excited about high-impact engineering projects, system architecture, and new opportunities. Let&apos;s build something remarkable.
                </p>

                <Link href="/contact" className="group relative px-8 py-4 bg-transparent border border-white/20 rounded-full overflow-hidden hover:border-accent1 transition-colors duration-300 inline-block">
                    <span className="relative z-10 font-mono font-bold group-hover:text-black transition-colors duration-300 flex items-center gap-4">
                        LET&apos;S CONNECT <span className="text-xl">→</span>
                    </span>
                    <div className="absolute inset-0 bg-accent1 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                </Link>

                <div className="mt-32 flex flex-col md:flex-row justify-between items-center text-zinc-600 font-mono text-xs uppercase tracking-widest gap-4">
                    <div>
                        © {new Date().getFullYear()} Dennis Sabu.
                    </div>
                    <div className="flex gap-8">
                        <a href="https://github.com/dennis-sabu" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
                        <a href="https://instagram.com/dennis_sabu" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
                        <a href="https://www.linkedin.com/in/dennis-sabu-0916a3326/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
