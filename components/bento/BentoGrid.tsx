"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function BentoGrid({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-7xl mx-auto p-4 md:p-6", className)}>
            {children}
        </div>
    );
}

export function BentoCard({
    children,
    className,
    title,
    subtitle,
    colSpan = 1
}: {
    children: ReactNode;
    className?: string;
    title: string;
    subtitle: string;
    colSpan?: 1 | 2 | 3;
}) {
    return (
        <div className={cn(
            "group relative overflow-hidden rounded-2xl md:rounded-3xl bg-glass border border-white/10 p-4 md:p-6 flex flex-col justify-between min-h-[300px] md:h-[500px] transition-all duration-300 hover:border-accent1/50 hover:shadow-[0_0_30px_rgba(204,255,0,0.1)]",
            colSpan === 2 ? "md:col-span-2" : "md:col-span-1",
            colSpan === 3 ? "md:col-span-3" : "",
            className
        )}>
            <div className="absolute inset-0 z-0">
                {children}
            </div>

            <div className="relative z-10 mt-auto bg-black/50 backdrop-blur-md p-4 rounded-2xl border border-white/5 translate-y-2 opacity-90 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <h3 className="font-syne text-2xl font-bold text-white mb-1">{title}</h3>
                <p className="font-mono text-xs text-accent1">{subtitle}</p>
            </div>
        </div>
    );
}
