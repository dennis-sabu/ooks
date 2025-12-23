"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const MENU_ITEMS = [
    { label: "HOME", href: "/", id: "01" },
    { label: "WORKS", href: "/works", id: "02" },
    { label: "ABOUT", href: "/about", id: "03" },
    { label: "CONTACT", href: "/contact", id: "04" }
];

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (isOpen) {
            gsap.to(menuRef.current, {
                clipPath: "circle(150% at calc(100% - 40px) 40px)",
                duration: 1,
                ease: "power2.inOut"
            });

            gsap.fromTo(".menu-item",
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, delay: 0.3, ease: "power3.out" }
            );
        } else {
            gsap.to(menuRef.current, {
                clipPath: "circle(0% at calc(100% - 40px) 40px)",
                duration: 0.8,
                ease: "power2.inOut"
            });
        }
    }, { scope: containerRef, dependencies: [isOpen] });

    return (
        <div ref={containerRef} className="fixed top-0 right-0 z-50 p-6 pointer-events-none">
            {/* Menu Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="pointer-events-auto relative z-[60] group flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white hover:text-black transition-colors duration-300"
            >
                <div className="flex flex-col gap-1.5 group-hover:gap-0 transition-all duration-300">
                    <span className={cn("w-6 h-0.5 bg-current transition-transform duration-300", isOpen ? "rotate-45 translate-y-2" : "")} />
                    <span className={cn("w-6 h-0.5 bg-current transition-opacity duration-300", isOpen ? "opacity-0" : "")} />
                    <span className={cn("w-6 h-0.5 bg-current transition-transform duration-300", isOpen ? "-rotate-45 -translate-y-2" : "")} />
                </div>
            </button>

            {/* Fullscreen Menu Overlay */}
            <div
                ref={menuRef}
                className="pointer-events-auto fixed inset-0 bg-black text-white flex flex-col justify-center px-10 md:px-32 clip-circle-0"
                style={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            >
                <nav className="flex flex-col gap-4 md:gap-6">
                    {MENU_ITEMS.map((item, index) => (
                        <Link
                            key={index}
                            href={item.href}
                            className="menu-item group flex items-start gap-4 md:gap-8 font-syne font-bold hover:text-accent1 transition-colors relative"
                            onClick={() => setIsOpen(false)}
                        >
                            <span className="text-sm md:text-xl font-mono text-zinc-500 mt-2 md:mt-4 group-hover:text-white transition-colors">({item.id})</span>
                            <span className="text-5xl md:text-8xl relative z-10">
                                {item.label}
                                <span className="block h-0.5 bg-accent1 w-0 group-hover:w-full transition-all duration-500 ease-out" />
                            </span>
                        </Link>
                    ))}
                </nav>

                <div className="menu-item mt-16 pt-8 border-t border-white/10 flex justify-between font-mono text-sm text-zinc-500 uppercase tracking-widest">
                    <span>Coordinates: 34.0522° N, 118.2437° W</span>
                    <span>Sys.Status: ONLINE</span>
                </div>
            </div>
        </div>
    );
}
