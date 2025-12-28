"use client";

import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { cn } from "@/lib/utils";

const COMMANDS = {
    help: "Available commands: /stack, /about, /contact, /clear",
    about: "Dennis Sabu: Electronics & Computer Engineering Student. Developer. Designer. Artist.",
    contact: "Location: Idukki, Kerala, India | Email: dennissabu412@gmail.com",
    stack: "CORE: Next.js 14 | STYLE: Tailwind + GSAP | TYPE: TypeScript | DEPLOY: Cloudflare, AWS, Hostinger, Vercel"
};


const INITIAL_MESSAGE = "Welcome to Dennis Sabu's Neural Interface. Type '/help' for options.";
const DISCLAIMER = "# Visual terminal interface only — no commands are executed";

export default function AITerminal() {
    const [history, setHistory] = useState<string[]>([DISCLAIMER, INITIAL_MESSAGE]);
    const [input, setInput] = useState("");
    const [hasInteracted, setHasInteracted] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Initial scroll position - Instant
    useLayoutEffect(() => {
        if (sectionRef.current) {
            sectionRef.current.scrollIntoView({ behavior: "instant", block: "center" });
        }
    }, []);

    const handleTerminalClick = () => {
        setHasInteracted(true);
        // Only focus if on desktop to avoid accidental keyboard opening on mobile scroll
        if (typeof window !== "undefined" && window.innerWidth > 768 && inputRef.current) {
            inputRef.current.focus();
        }
    };

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [history]);

    const handleCommand = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const cleanInput = input.trim().toLowerCase();
        const cmd = cleanInput.startsWith("/") ? cleanInput.slice(1) : cleanInput;

        let response = `Command not found: ${cleanInput}`;

        // Command Logic
        if (cmd === "clear") {
            setHistory([DISCLAIMER, INITIAL_MESSAGE]);
            setInput("");
            return;
        }

        if (COMMANDS[cmd as keyof typeof COMMANDS]) {
            response = COMMANDS[cmd as keyof typeof COMMANDS];
        }

        setHistory(prev => [...prev, `> ${input}`, response]);
        setInput("");
    };

    return (
        <section id="terminal" ref={sectionRef} className="py-16 md:py-32 bg-black relative z-10 flex flex-col items-center justify-center">
            <div className="container mx-auto px-4 text-center mb-8 md:mb-10">
                <h2 className="font-syne text-3xl md:text-7xl font-bold mb-4 md:mb-6 text-white">
                    Automating the <span className="text-accent1">Impossible</span>.
                </h2>
                <p className="font-inter text-zinc-400 text-sm md:text-lg max-w-2xl mx-auto">
                    Interact with the system directly. The code listens.
                </p>
            </div>

            <div
                onClick={handleTerminalClick}
                className="w-full max-w-2xl bg-black border border-zinc-800 rounded-xl overflow-hidden shadow-2xl font-mono text-sm mx-4 cursor-text"
            >
                {/* Terminal Header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-zinc-900 border-b border-zinc-800">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="ml-2 text-zinc-500 text-xs truncate">user@dennis-sabu:~</span>
                </div>

                {/* Terminal Body */}
                <div
                    ref={scrollRef}
                    className="h-[50vh] md:h-[300px] overflow-y-auto p-4 text-zinc-300 space-y-2 no-scrollbar"
                >
                    {history.map((line, i) => (
                        <div key={i} className={cn(
                            "break-words whitespace-pre-wrap",
                            line.startsWith(">") ? "text-accent1" : (line.startsWith("#") ? "text-zinc-500 italic" : "text-zinc-300")
                        )}>
                            {line}
                        </div>
                    ))}
                </div>

                {/* Input Area */}
                <form onSubmit={handleCommand} className="flex items-center border-t border-zinc-800 bg-black p-2">
                    <span className="text-accent1 mr-2 pl-2">❯</span>
                    <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onFocus={() => setHasInteracted(true)}
                        className={cn(
                            "flex-1 bg-transparent border-none outline-none text-white placeholder-zinc-700",
                            !hasInteracted && "caret-transparent"
                        )}
                        placeholder={hasInteracted ? "Type a command..." : "Click to interact..."}
                    />
                </form>
            </div>
        </section>
    );
}
