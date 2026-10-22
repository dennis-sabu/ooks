"use client";

import { useScroll, useTransform, motion, MotionValue } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

interface WordProps {
    children: React.ReactNode;
    progress: MotionValue<number>;
    range: [number, number];
}

function Word({ children, progress, range }: WordProps) {
    const opacity = useTransform(progress, range, [0.15, 1]);

    return (
        <motion.span style={{ opacity }} className="inline-block text-white transition-opacity duration-100">
            {children}
        </motion.span>
    );
}

export default function ScrollRevealSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);
    const { scrollYProgress } = useScroll({
        target: textRef,
        offset: ["start 0.8", "end 0.5"]
    });

    const calculateRange = (index: number, total: number) => {
        const step = 1 / total;
        const start = index * step;
        const end = start + step;
        return [start, end];
    };

    const textElements = [
        { type: "text", content: "I" },
        { type: "text", content: "build" },
        { type: "avatar", src: "/asthra-robot.webp" },
        { type: "text", content: "modern" },
        { type: "break" },
        { type: "text", content: "web" },
        { type: "text", content: "interfaces" },
        { type: "avatar", src: "/olam.webp" },
        { type: "text", content: "and" },
        { type: "break" },
        { type: "text", content: "connected" },
        { type: "avatar", src: "/campusnet.webp" },
        { type: "text", content: "hardware" },
        { type: "text", content: "that" },
        { type: "text", content: "actually" },
        { type: "text", content: "works." }
    ];

    const totalAnimatableItems = textElements.filter(t => t.type !== "break").length;

    let currentIndex = 0;

    return (
        <section
            ref={containerRef}
            className="relative min-h-[80vh] md:min-h-[120vh] w-full flex flex-col items-center justify-center bg-black pt-20 md:pt-64 pb-16 md:pb-32 overflow-hidden"
        >
            {/* Subtle dot-grid background */}
            <div
                className="absolute inset-0 z-0 opacity-40 pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px)',
                    backgroundSize: '32px 32px'
                }}
            />
            {/* Gradient mask to gracefully fade out the grid top and bottom */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-0 pointer-events-none" />

            {/* Content Container */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col items-center">

                <h2 ref={textRef} className="text-[2.2rem] sm:text-[3.5rem] md:text-[4.5rem] lg:text-[6rem] font-sans font-medium text-center flex flex-wrap justify-center items-center gap-x-2 sm:gap-x-4 md:gap-x-5 gap-y-2 sm:gap-y-4 tracking-tighter leading-[1.05]">
                    {textElements.map((el, i) => {
                        if (el.type === "break") {
                            return <div key={i} className="basis-full h-0 hidden sm:block" />;
                        }

                        const range = calculateRange(currentIndex, totalAnimatableItems);
                        currentIndex++;

                        return (
                            <Word
                                key={i}
                                progress={scrollYProgress}
                                range={range as [number, number]}
                            >
                                {el.type === "text" ? (
                                    el.content
                                ) : (
                                    <div className="inline-block relative w-[2.5rem] h-[1.8rem] sm:w-[4rem] sm:h-[2.8rem] md:w-[5.5rem] md:h-[3.8rem] lg:w-[6.5rem] lg:h-[4.2rem] rounded-full overflow-hidden mx-1 md:mx-2 align-middle border border-white/20 shadow-2xl">
                                        <Image
                                            src={el.src!}
                                            alt="avatar"
                                            fill
                                            sizes="(max-width: 640px) 40px, (max-width: 768px) 64px, 104px"
                                            className="object-cover"
                                        />
                                    </div>
                                )}
                            </Word>
                        );
                    })}
                </h2>

                {/* Call To Action Button with Glassmorphism */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="mt-8 md:mt-24"
                >
                    <a href="/contact" className="group relative px-6 py-3 sm:px-8 sm:py-4 bg-transparent border border-white/20 rounded-full overflow-hidden hover:border-accent1 transition-colors duration-300 inline-block">
                        <span className="relative z-10 font-mono text-sm sm:text-base font-bold group-hover:text-black transition-colors duration-300 flex items-center gap-2 sm:gap-4 text-white">
                            LET'S BUILD TOGETHER <span className="text-lg sm:text-xl">&rarr;</span>
                        </span>
                        <div className="absolute inset-0 bg-accent1 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                    </a>
                </motion.div>

            </div>
        </section>
    );
}
