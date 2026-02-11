"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Phone, Mail, Menu, X, ExternalLink } from "lucide-react";
import { exitTransition, quickTransition, listStagger } from "@/components/motion";

const navLinks = [
    { href: "/", label: "Strona Główna" },
    { href: "/o-nas", label: "O nas" },
    { href: "/oferta", label: "Oferta" },
    {
        href: "https://pracodawcy.pracuj.pl/biuro-rachunkowe-domino-sp-z-o-o,352706",
        label: "Praca",
        external: true,
    },
    { href: "/kontakt", label: "Kontakt" },
];

const mobileMenuVariants = {
    hidden: { opacity: 0, y: -12 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            ...quickTransition,
            when: "beforeChildren" as const,
            staggerChildren: listStagger,
        },
    },
    exit: {
        opacity: 0,
        y: -12,
        transition: exitTransition,
    },
};

const mobileItemVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: quickTransition },
};

export function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();
    const { scrollYProgress } = useScroll();
    const progressScaleX = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 30,
        mass: 0.2,
    });

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    return (
        <>
            {/* Top utility bar */}
            <div className="bg-navy-950 text-white/80 text-sm hidden md:block">
                <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <a
                            href="tel:+48525240901"
                            className="flex items-center gap-2 hover:text-gold-400 transition-colors"
                        >
                            <Phone size={14} />
                            <span>+48 52 52 40 901</span>
                        </a>
                        <a
                            href="mailto:biuro@abc-uslugi.pl"
                            className="flex items-center gap-2 hover:text-gold-400 transition-colors"
                        >
                            <Mail size={14} />
                            <span>biuro@abc-uslugi.pl</span>
                        </a>
                    </div>
                    <span className="text-white/50">Masz pytania? Zadzwoń do nas!</span>
                </div>
            </div>

            {/* Main nav */}
            <header
                className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
                        ? "bg-white/95 backdrop-blur-lg shadow-lg shadow-navy-950/5"
                        : "bg-white"
                    } relative`}
            >
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="group flex flex-col items-start leading-none">
                        <Image
                            src="/Domino.png"
                            alt="Biuro Rachunkowe DOMINO"
                            width={1596}
                            height={370}
                            priority
                            className="h-8 w-auto transition-opacity group-hover:opacity-90 sm:h-9 md:h-10"
                        />
                        <span className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-slate-500">
                            Biuro Rachunkowe
                        </span>
                    </Link>

                    {/* Desktop nav */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            if (link.external) {
                                return (
                                    <a
                                        key={link.href}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-navy-900 rounded-lg hover:bg-navy-50 transition-all flex items-center gap-1 interactive-lift"
                                    >
                                        {link.label}
                                        <ExternalLink size={12} className="opacity-50" />
                                    </a>
                                );
                            }
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-all interactive-lift ${isActive
                                            ? "text-navy-900 bg-navy-50"
                                            : "text-slate-600 hover:text-navy-900 hover:bg-navy-50"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* CTA + mobile toggle */}
                    <div className="flex items-center gap-3">
                        <Link
                            href="/#formularz"
                            className="hidden sm:inline-flex items-center px-5 py-2.5 bg-gold-500 hover:bg-gold-400 text-navy-950 text-sm font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-gold-500/25 active:scale-[0.98] interactive-lift"
                        >
                            OTRZYMAJ OFERTĘ
                        </Link>
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="lg:hidden p-2 rounded-lg hover:bg-navy-50 transition-colors active:scale-[0.98]"
                            aria-label="Menu"
                        >
                            {menuOpen ? (
                                <X size={24} className="text-navy-900" />
                            ) : (
                                <Menu size={24} className="text-navy-900" />
                            )}
                        </button>
                    </div>
                </div>
                <motion.div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-transparent via-gold-500 to-transparent"
                    style={{ scaleX: progressScaleX }}
                />
            </header>

            {/* Mobile menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={mobileMenuVariants}
                        className="fixed inset-0 top-[73px] z-40 bg-white lg:hidden"
                    >
                        <motion.nav className="flex flex-col p-6 gap-1">
                            {navLinks.map((link) =>
                                link.external ? (
                                    <motion.a
                                        key={link.href}
                                        variants={mobileItemVariants}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => setMenuOpen(false)}
                                        className="px-4 py-3 text-lg font-medium text-slate-600 hover:text-navy-900 rounded-xl hover:bg-navy-50 transition-all flex items-center gap-2 interactive-lift"
                                    >
                                        {link.label}
                                        <ExternalLink size={16} className="opacity-50" />
                                    </motion.a>
                                ) : (
                                    <motion.div key={link.href} variants={mobileItemVariants}>
                                        <Link
                                            href={link.href}
                                            onClick={() => setMenuOpen(false)}
                                            className={`px-4 py-3 text-lg font-medium rounded-xl transition-all interactive-lift ${pathname === link.href
                                                    ? "text-navy-900 bg-navy-50"
                                                    : "text-slate-600 hover:text-navy-900 hover:bg-navy-50"
                                                }`}
                                        >
                                            {link.label}
                                        </Link>
                                    </motion.div>
                                )
                            )}
                            <motion.div
                                variants={mobileItemVariants}
                                className="mt-4 pt-4 border-t border-slate-100"
                            >
                                <Link
                                    href="/#formularz"
                                    onClick={() => setMenuOpen(false)}
                                    className="flex items-center justify-center px-5 py-3 bg-gold-500 hover:bg-gold-400 text-navy-950 text-base font-semibold rounded-xl transition-all interactive-lift"
                                >
                                    OTRZYMAJ OFERTĘ
                                </Link>
                            </motion.div>
                            <motion.div
                                variants={mobileItemVariants}
                                className="mt-6 space-y-3 text-sm"
                            >
                                <a
                                    href="tel:+48525240901"
                                    className="flex items-center gap-3 text-slate-500 hover:text-navy-900 transition-colors"
                                >
                                    <Phone size={16} />
                                    +48 52 52 40 901
                                </a>
                                <a
                                    href="mailto:biuro@abc-uslugi.pl"
                                    className="flex items-center gap-3 text-slate-500 hover:text-navy-900 transition-colors"
                                >
                                    <Mail size={16} />
                                    biuro@abc-uslugi.pl
                                </a>
                            </motion.div>
                        </motion.nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
