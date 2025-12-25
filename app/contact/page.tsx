"use client";

import Navigation from "@/components/nav/Navigation";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });
    const [result, setResult] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        if (result) setResult("");
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setResult("Sending...");

        const form = e.target as HTMLFormElement;
        const formDataToSend = new FormData();
        formDataToSend.append("name", formData.name);
        formDataToSend.append("email", formData.email);
        formDataToSend.append("message", formData.message);
        formDataToSend.append("access_key", "2e9eeb59-2cd8-4553-b163-aa42263274f2");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formDataToSend
            });

            const data = await response.json();

            if (data.success) {
                setResult("Message sent. I'll respond shortly.");
                setFormData({ name: "", email: "", message: "" });
            } else {
                setResult(data.message || "Error sending message.");
            }
        } catch (error) {
            setResult("Failed to send. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="min-h-screen bg-black text-white selection:bg-accent1 selection:text-black">
            <Navigation />

            <div className="container mx-auto px-4 pt-32 pb-20 max-w-6xl">
                <a href="/" className="inline-flex items-center gap-2 text-zinc-500 hover:text-white mb-10 font-mono text-sm transition-colors group">
                    <span className="group-hover:-translate-x-1 transition-transform">←</span> BACK
                </a>

                <header className="mb-12 md:mb-20">
                    <h1 className="font-syne text-[15vw] md:text-[8vw] leading-[0.8] font-bold tracking-tighter uppercase mb-8">
                        <span className="block md:inline">Let&apos;s</span>
                        <span className="block md:inline md:ml-6 text-zinc-800">Talk.</span>
                    </h1>
                    <p className="font-mono text-zinc-500 max-w-xl text-xs md:text-base">
                        HAVE A PROJECT IN MIND OR JUST WANT TO SAY HI? <br />
                        FILL OUT THE TERMINAL INPUT BELOW.
                    </p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-24">
                    {/* Contact Info Side */}
                    <div className="lg:col-span-2 space-y-12">
                        <div className="space-y-4">
                            <h3 className="font-mono text-xs text-accent1 mb-4 uppercase tracking-widest">[ COORDINATES ]</h3>
                            <a href="mailto:dennissabu412@gmail.com" className="block font-syne text-lg md:text-3xl font-bold hover:text-gray-400 transition-colors whitespace-nowrap">
                                dennissabu412@gmail.com
                            </a>
                            <p className="font-syne text-xl text-zinc-400">
                                +91 9074578332
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-mono text-xs text-accent1 mb-4 uppercase tracking-widest">[ SOCIALS ]</h3>
                            <div className="flex flex-col items-start gap-2 font-mono text-zinc-400 text-sm">
                                <a href="https://www.linkedin.com/in/dennis-sabu-0916a3326/" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:translate-x-2 transition-transform duration-300">LINKEDIN ↗</a>
                                <a href="https://github.com/dennis-sabu" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:translate-x-2 transition-transform duration-300">GITHUB ↗</a>
                                <a href="https://instagram.com/dennis_sabu" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:translate-x-2 transition-transform duration-300">INSTAGRAM ↗</a>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="lg:col-span-3">
                        <form onSubmit={handleSubmit} className="space-y-0">
                            <div className="group relative border-t border-white/20 transition-colors focus-within:border-accent1">
                                <label htmlFor="name" className="sr-only">NAME</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="YOUR NAME"
                                    className="w-full bg-transparent py-8 text-2xl md:text-4xl font-syne font-bold placeholder:text-zinc-800 focus:outline-none focus:placeholder:text-zinc-800/50 transition-all"
                                />
                                <span className="absolute right-0 top-8 font-mono text-xs text-zinc-600 group-focus-within:text-accent1">01</span>
                            </div>

                            <div className="group relative border-t border-white/20 transition-colors focus-within:border-accent1">
                                <label htmlFor="email" className="sr-only">EMAIL</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="YOUR EMAIL"
                                    className="w-full bg-transparent py-8 text-2xl md:text-4xl font-syne font-bold placeholder:text-zinc-800 focus:outline-none focus:placeholder:text-zinc-800/50 transition-all"
                                />
                                <span className="absolute right-0 top-8 font-mono text-xs text-zinc-600 group-focus-within:text-accent1">02</span>
                            </div>

                            <div className="group relative border-t border-b border-white/20 transition-colors focus-within:border-accent1">
                                <label htmlFor="message" className="sr-only">MESSAGE</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="YOUR MESSAGE"
                                    className="w-full bg-transparent py-8 text-2xl md:text-4xl font-syne font-bold placeholder:text-zinc-800 focus:outline-none focus:placeholder:text-zinc-800/50 transition-all resize-none"
                                />
                                <span className="absolute right-0 top-8 font-mono text-xs text-zinc-600 group-focus-within:text-accent1">03</span>
                            </div>

                            <div className="pt-12 flex items-center justify-between">
                                <p className="font-mono text-xs text-zinc-500 uppercase">
                                    {result || "Or press Enter to submit"}
                                </p>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="group relative px-8 py-4 bg-white text-black rounded-full font-bold font-syne overflow-hidden hover:bg-accent1 transition-colors disabled:opacity-50"
                                >
                                    <span className="relative z-10 flex items-center gap-2">
                                        {isSubmitting ? "TRANSMITTING..." : "SEND SIGNAL"}
                                        {!isSubmitting && <ArrowUpRight size={20} />}
                                    </span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </main>
    );
}
