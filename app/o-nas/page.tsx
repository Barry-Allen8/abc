"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    Users,
    Zap,
    Monitor,
    Search,
    Settings,
    Handshake,
    ArrowRight,
} from "lucide-react";
import { AnimatedCounter } from "@/components/animated-counter";
import { SectionHeader } from "@/components/section-header";
import { FadeIn } from "@/components/fade-in";

const pillars = [
    {
        icon: Users,
        title: "Obsługujemy małe i średnie firmy",
        description:
            "Nasz zespół posiada wieloletnie doświadczenie w zawodzie. Dodatkowo nieprzerwanie podnosimy i aktualizujemy nasze kwalifikacje. Pracujemy na nowoczesnym oprogramowaniu dostępnym na rynku, wdrożyliśmy wiele autorskich rozwiązań optymalizując naszą współpracę i poprawiając jej jakość.",
    },
    {
        icon: Zap,
        title: "Wyróżniamy się elastycznością",
        description:
            "Elastycznie reagujemy na potrzeby i rozwój naszych klientów. Oferujemy pełen zakres usług księgowych i kadrowo-płacowych. Długoletnie doświadczenie na rynku pozwala nam budować oprogramowanie szyte na miarę. Opracowaliśmy aplikacje webowe z możliwością doboru parametrów wspomagające rozliczenia z klientami.",
    },
    {
        icon: Monitor,
        title: "Pracujemy nowocześnie",
        description:
            "Mamy w ofercie oprogramowanie webowe wspomagające klientów przy naliczaniu wynagrodzeń w postaci elektronicznych kart pracy. Korzystamy z zabezpieczonej platformy do wymiany i przechowywania dokumentów, dostępnej 24h. Spełniamy wymogi RODO. Wszelkie umowy z klientami zawieramy z zachowaniem poufności.",
    },
];

const steps = [
    {
        icon: Search,
        title: "Zapoznajemy się z potrzebami klienta",
        description:
            "Wieloletnie doświadczenie pozwala nam z powodzeniem zapoznać się z potrzebami klienta w celu kompleksowego dopasowania rozwiązań.",
    },
    {
        icon: Settings,
        title: "Dopasowanie rozwiązań",
        description:
            "Zespół fachowców o wysokich kwalifikacjach i dużej wiedzy popartej doświadczeniem tworzy dopasowaną, indywidualną ofertę.",
    },
    {
        icon: Handshake,
        title: "Przenoszenie danych i rozpoczęcie współpracy",
        description:
            "Samo zawarcie umowy to dopiero początek współpracy. Zdajemy sobie sprawę jak ważny jest spokój i płynność funkcjonowania Twojego przedsiębiorstwa, dlatego współpraca z nami to miłe doświadczenie.",
    },
];

export default function ONasPage() {
    return (
        <>
            {/* Hero */}
            <section className="relative bg-navy-950 bg-grid overflow-hidden">
                <Image
                    src="/img/pexels-artempodrez-6779716.jpg"
                    alt=""
                    fill
                    priority
                    className="object-cover opacity-25"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-navy-950/75" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-[120px] orb-drift" />
                <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
                    <div className="flex items-center gap-2 text-sm text-white/40 mb-6">
                        <Link href="/" className="hover:text-gold-400 transition-colors">
                            Home
                        </Link>
                        <span>/</span>
                        <span className="text-gold-400">O nas</span>
                    </div>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-[var(--font-outfit)] tracking-tight"
                    >
                        O naszej <span className="text-gradient">Firmie</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="mt-6 text-lg text-white/50 max-w-2xl"
                    >
                        Tworzymy zespół fachowców z dużym doświadczeniem, o wysokich
                        kwalifikacjach, który oferuje naszym klientom pełen zakres usług
                        księgowych i kadrowo-płacowych.
                    </motion.p>
                </div>
            </section>

            {/* Stats */}
            <section className="py-16 bg-white border-b border-slate-100">
                <div className="max-w-4xl mx-auto px-6">
                    <div className="grid grid-cols-3 gap-8">
                        <AnimatedCounter end={100} suffix="%" label="Satysfakcji" />
                        <AnimatedCounter end={17} suffix="+" label="Lat na rynku" />
                        <AnimatedCounter end={500} suffix="+" label="Klientów" />
                    </div>
                </div>
            </section>

            {/* Pillars */}
            <section className="py-20 md:py-28 bg-slate-50 bg-grid-light">
                <div className="max-w-7xl mx-auto px-6">
                    <SectionHeader
                        eyebrow="Co nas wyróżnia"
                        title="Nasze wartości"
                        description="Wieloletnie doświadczenie na rynku to niezaprzeczalne atuty biura."
                    />

                    <div className="grid md:grid-cols-3 gap-8">
                        {pillars.map((pillar, i) => (
                            <FadeIn key={pillar.title} delay={i * 0.1}>
                                <div className="glass-card-light rounded-2xl p-8 h-full interactive-lift">
                                    <div className="w-14 h-14 bg-navy-900 rounded-xl flex items-center justify-center mb-6">
                                        <pillar.icon size={24} className="text-gold-400" />
                                    </div>
                                    <h3 className="text-lg font-bold text-navy-900 mb-4 font-[var(--font-outfit)]">
                                        {pillar.title}
                                    </h3>
                                    <p className="text-slate-500 leading-relaxed text-sm">
                                        {pillar.description}
                                    </p>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* How we work */}
            <section className="py-20 md:py-28">
                <div className="max-w-5xl mx-auto px-6">
                    <SectionHeader
                        eyebrow="Proces"
                        title="Jak pracujemy?"
                        description="Trzy proste kroki do bezstresowej współpracy."
                    />

                    <div className="space-y-8">
                        {steps.map((step, i) => (
                            <FadeIn key={step.title} delay={i * 0.15}>
                                <div className="flex items-start gap-6 md:gap-8 interactive-lift rounded-2xl p-4 md:p-5">
                                    <div className="flex flex-col items-center flex-shrink-0">
                                        <div className="w-14 h-14 bg-gold-500 rounded-xl flex items-center justify-center text-navy-950 font-bold text-lg font-[var(--font-outfit)]">
                                            {i + 1}
                                        </div>
                                        {i < steps.length - 1 && (
                                            <div className="w-0.5 h-16 bg-slate-200 mt-4" />
                                        )}
                                    </div>
                                    <div className="pt-2">
                                        <h3 className="text-xl font-bold text-navy-900 mb-2 font-[var(--font-outfit)]">
                                            {step.title}
                                        </h3>
                                        <p className="text-slate-500 leading-relaxed">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-navy-950 bg-grid">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <FadeIn>
                        <h2 className="text-3xl md:text-4xl font-bold text-white font-[var(--font-outfit)] mb-6">
                            Gotowy na profesjonalną księgowość?
                        </h2>
                        <p className="text-white/50 mb-8 max-w-lg mx-auto">
                            Skontaktuj się z nami i poznaj ofertę dopasowaną do Twoich potrzeb.
                        </p>
                        <Link
                            href="/#formularz"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold rounded-xl transition-all hover:shadow-xl hover:shadow-gold-500/20 active:scale-[0.98] interactive-lift"
                        >
                            Otrzymaj Ofertę
                            <ArrowRight size={18} />
                        </Link>
                    </FadeIn>
                </div>
            </section>
        </>
    );
}
