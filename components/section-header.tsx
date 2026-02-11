"use client";

import { FadeIn } from "@/components/fade-in";

interface SectionHeaderProps {
    eyebrow?: string;
    title: string;
    description?: string;
    align?: "left" | "center";
    dark?: boolean;
}

export function SectionHeader({
    eyebrow,
    title,
    description,
    align = "center",
    dark = false,
}: SectionHeaderProps) {
    return (
        <FadeIn
            className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""} mb-12 md:mb-16`}
        >
            {eyebrow && (
                <span className="inline-block text-sm font-semibold text-gold-500 uppercase tracking-wider mb-3">
                    {eyebrow}
                </span>
            )}
            <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold font-[var(--font-outfit)] tracking-tight ${dark ? "text-white" : "text-navy-900"
                    }`}
            >
                {title}
            </h2>
            {description && (
                <p
                    className={`mt-4 text-lg leading-relaxed ${dark ? "text-white/60" : "text-slate-500"
                        }`}
                >
                    {description}
                </p>
            )}
        </FadeIn>
    );
}
