"use client";

import { useParams } from "next/navigation";
import Navigation from "@/components/nav/Navigation";

export const runtime = 'edge';
import Link from "next/link";

export default function CaseStudyPage() {
    const params = useParams();
    const slug = params?.slug as string;

    return (
        <main className="min-h-screen bg-black text-white">
            <Navigation />

            <div className="container mx-auto px-4 pt-40 pb-20">
                <Link href="/works" className="inline-flex items-center gap-2 text-zinc-500 hover:text-white mb-10 font-mono text-sm transition-colors">
                    ← BACK TO WORKS
                </Link>

                <h1 className="font-syne text-6xl md:text-9xl font-bold uppercase mb-8">
                    {slug?.replace("-", " ")}
                </h1>

                <div className="w-full h-[60vh] bg-zinc-900 rounded-3xl border border-white/10 mb-20 flex items-center justify-center">
                    <span className="font-mono text-zinc-500">[PROJECT HERO IMAGE]</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="space-y-8">
                        <div>
                            <h3 className="font-mono text-zinc-500 text-sm mb-2">CLIENT</h3>
                            <p className="font-syne text-xl">Confidential</p>
                        </div>
                        <div>
                            <h3 className="font-mono text-zinc-500 text-sm mb-2">SERVICES</h3>
                            <p className="font-syne text-xl">Web Design, Development</p>
                        </div>
                        <div>
                            <h3 className="font-mono text-zinc-500 text-sm mb-2">YEAR</h3>
                            <p className="font-syne text-xl">2024</p>
                        </div>
                    </div>

                    <div className="md:col-span-2 text-zinc-400 text-lg md:text-xl leading-relaxed space-y-6">
                        <p>
                            This is a placeholder for the case study content. Here you would describe the project challenge,
                            the solution you architected, and the impact it had.
                        </p>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}
