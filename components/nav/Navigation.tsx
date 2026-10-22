"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import PillNav from "@/components/ui/PillNav";

gsap.registerPlugin();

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
    const tl = useRef<gsap.core.Timeline | null>(null);
    const pathname = usePathname();

    useGSAP(() => {
        // Set initial state
        gsap.set(menuRef.current, {
            clipPath: "circle(0% at calc(100% - 48px) 48px)"
        });

        // Build a reusable timeline
        tl.current = gsap.timeline({ paused: true })
            .to(menuRef.current, {
                clipPath: "circle(150% at calc(100% - 48px) 48px)",
                duration: 0.9,
                ease: "power2.inOut"
            })
            .fromTo(".nav-menu-item",
                { y: 60, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.08, duration: 0.7, ease: "power3.out" },
                "-=0.5"
            )
            .fromTo(".nav-menu-footer",
                { opacity: 0 },
                { opacity: 1, duration: 0.5 },
                "-=0.3"
            );
    }, { scope: containerRef });

    useEffect(() => {
        if (!tl.current) return;
        if (isOpen) {
            tl.current.play();
        } else {
            tl.current.reverse();
        }
    }, [isOpen]);

    return (
        <>
            {/* Fixed Top Bar for Laptop & Big Screens (Hidden on Mobile) */}
            <header className="fixed top-0 left-0 right-0 z-50 hidden md:flex items-center justify-between px-8 md:px-11 py-5 pointer-events-none box-border">
                {/* Logo on Left */}
                <Link
                    href="/"
                    className="pointer-events-auto text-xl md:text-2xl tracking-wider text-white hover:text-accent1 transition-colors"
                    style={{
                        fontFamily: '"Big Shoulders Display", "Arial Narrow", sans-serif',
                        fontWeight: 900,
                        letterSpacing: "0.08em",
                    }}
                >
                    DENNIS
                </Link>

                {/* PillNav Centered */}
                <div className="pointer-events-auto">
                    <PillNav
                        items={[
                            { label: "About", href: "/about" },
                            { label: "Projects", href: "/works" },
                            { label: "Stack", href: "/#about" },
                            { label: "Terminal", href: "/#terminal" },
                            { label: "Contact", href: "/contact" },
                        ]}
                        activeHref={pathname}
                        linkComponent={Link}
                        theme="dark"
                        itemStyle="pill"
                        hoverEffect="fill"
                        indicator="dot"
                        surface="glass"
                        size="md"
                        highlightColor="#CCFF00"
                        highlightTextColor="#000000"
                    />
                </div>

                {/* Spacer to balance layout and keep PillNav centered */}
                <div className="w-20 md:w-24 invisible flex-shrink-0" />
            </header>

            {/* Global Hamburger Menu Button & Fullscreen Overlay */}
            <div ref={containerRef} className="fixed top-0 right-0 z-50 p-5 md:p-6 pointer-events-none">
                {/* Menu Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    className="pointer-events-auto relative z-[60] group flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white hover:text-black transition-colors duration-300"
                >
                    <div className="flex flex-col gap-1.5 transition-all duration-300">
                        <span className={cn("w-6 h-0.5 bg-current transition-all duration-300 origin-center", isOpen ? "rotate-45 translate-y-2" : "")} />
                        <span className={cn("w-6 h-0.5 bg-current transition-all duration-300", isOpen ? "opacity-0 scale-x-0" : "")} />
                        <span className={cn("w-6 h-0.5 bg-current transition-all duration-300 origin-center", isOpen ? "-rotate-45 -translate-y-2" : "")} />
                    </div>
                </button>

                {/* Fullscreen Menu Overlay */}
                <div
                    ref={menuRef}
                    className="pointer-events-auto fixed inset-0 bg-black text-white flex flex-col justify-center px-10 md:px-32 z-[55]"
                    style={{ clipPath: "circle(0% at calc(100% - 48px) 48px)" }}
                >
                    <nav className="flex flex-col gap-3 md:gap-5">
                        {MENU_ITEMS.map((item, index) => (
                            <Link
                                key={index}
                                href={item.href}
                                className="nav-menu-item group flex items-start gap-4 md:gap-8 font-syne font-bold hover:text-accent1 transition-colors relative"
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

                    <div className="nav-menu-footer mt-16 pt-8 border-t border-white/10 flex justify-between font-mono text-sm text-zinc-500 uppercase tracking-widest">
                        <span>Coordinates: 10.8505° N, 76.2711° E</span>
                        <span>Sys.Status: ONLINE</span>
                    </div>
                </div>
            </div>
        </>
    );
}
