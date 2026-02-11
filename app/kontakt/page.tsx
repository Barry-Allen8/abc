"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import {
    Phone,
    Mail,
    MapPin,
    Send,
    User,
    MessageSquare,
    CheckCircle2,
} from "lucide-react";
import { FadeIn } from "@/components/fade-in";
import { quickTransition } from "@/components/motion";

const contactInfo = [
    {
        icon: MapPin,
        title: "Adres",
        details: "ul. Marii Konopnickiej 15, 85-124 Bydgoszcz",
        subtext: "NIP 953-26-23-172",
        href: "https://maps.google.com/?q=ul.+Marii+Konopnickiej+15,+85-124+Bydgoszcz",
    },
    {
        icon: Phone,
        title: "Telefon",
        details: "52 52 40 901",
        subtext: "Pon–Pt: 8:00–16:00",
        href: "tel:+48525240901",
    },
    {
        icon: Mail,
        title: "E-mail",
        details: "biuro@abc-uslugi.pl",
        subtext: "Odpowiedź w ciągu 24h",
        href: "mailto:biuro@abc-uslugi.pl",
    },
];

export default function KontaktPage() {
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        message: "",
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <>
            {/* Hero */}
            <section className="relative bg-navy-950 bg-grid overflow-hidden">
                <Image
                    src="/img/pexels-rdne-7580943.jpg"
                    alt=""
                    fill
                    priority
                    className="object-cover opacity-25"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-navy-950/75" />
                <div className="absolute top-1/2 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-[120px] orb-drift orb-drift-delayed" />
                <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
                    <div className="flex items-center gap-2 text-sm text-white/40 mb-6">
                        <Link href="/" className="hover:text-gold-400 transition-colors">
                            Home
                        </Link>
                        <span>/</span>
                        <span className="text-gold-400">Kontakt</span>
                    </div>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-[var(--font-outfit)] tracking-tight"
                    >
                        Informacje{" "}
                        <span className="text-gradient">kontaktowe</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="mt-6 text-lg text-white/50 max-w-2xl"
                    >
                        W razie pytań odnośnie oferty i działalności spółki jesteśmy do
                        Państwa dyspozycji.
                    </motion.p>
                </div>
            </section>

            {/* Contact cards */}
            <section className="py-16 bg-white border-b border-slate-100">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="grid md:grid-cols-3 gap-6 items-stretch">
                        {contactInfo.map((item, i) => (
                            <FadeIn key={item.title} delay={i * 0.1} className="h-full">
                                <a
                                    href={item.href}
                                    target={item.icon === MapPin ? "_blank" : undefined}
                                    rel={
                                        item.icon === MapPin ? "noopener noreferrer" : undefined
                                    }
                                    className="glass-card-light rounded-2xl p-6 text-center hover:shadow-xl hover:shadow-navy-900/5 transition-all hover:-translate-y-1 block interactive-lift h-full flex flex-col items-center"
                                >
                                    <div className="w-14 h-14 bg-navy-900 rounded-xl flex items-center justify-center mx-auto mb-4">
                                        <item.icon size={24} className="text-gold-400" />
                                    </div>
                                    <h3 className="text-sm uppercase tracking-wider text-slate-400 font-medium mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-navy-900 font-semibold text-lg leading-snug min-h-[4rem] flex items-center justify-center">
                                        {item.details}
                                    </p>
                                    <p className="text-slate-400 text-sm mt-1">{item.subtext}</p>
                                </a>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* Form + Map */}
            <section className="py-20 md:py-28 bg-slate-50 bg-grid-light">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact form */}
                        <FadeIn>
                            <div className="glass-card-light rounded-2xl p-8 md:p-10">
                                <h2 className="text-2xl font-bold text-navy-900 font-[var(--font-outfit)] mb-2">
                                    Formularz kontaktowy
                                </h2>
                                <p className="text-slate-400 text-sm mb-8">
                                    Wypełnij formularz, a odpowiemy w ciągu 24 godzin.
                                </p>

                                <AnimatePresence mode="wait" initial={false}>
                                    {submitted ? (
                                        <motion.div
                                            key="submitted"
                                            initial={{ opacity: 0, y: 20, scale: 0.98 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: -20, scale: 0.98 }}
                                            transition={quickTransition}
                                            className="text-center py-12"
                                        >
                                            <CheckCircle2
                                                size={56}
                                                className="text-gold-500 mx-auto mb-4"
                                            />
                                            <h3 className="text-xl font-bold text-navy-900 mb-2">
                                                Dziękujemy!
                                            </h3>
                                            <p className="text-slate-400">
                                                Wiadomość została wysłana. Odpowiemy najszybciej jak
                                                to możliwe.
                                            </p>
                                        </motion.div>
                                    ) : (
                                        <motion.form
                                            key="form"
                                            onSubmit={handleSubmit}
                                            className="space-y-4"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -20 }}
                                            transition={quickTransition}
                                        >
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="relative">
                                                    <User
                                                        size={16}
                                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300"
                                                    />
                                                    <input
                                                        type="text"
                                                        placeholder="Imię"
                                                        required
                                                        value={formData.firstName}
                                                        onChange={(e) =>
                                                            setFormData({
                                                                ...formData,
                                                                firstName: e.target.value,
                                                            })
                                                        }
                                                        className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-navy-900 placeholder:text-slate-300 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 transition-all"
                                                    />
                                                </div>
                                                <div className="relative">
                                                    <User
                                                        size={16}
                                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300"
                                                    />
                                                    <input
                                                        type="text"
                                                        placeholder="Nazwisko"
                                                        required
                                                        value={formData.lastName}
                                                        onChange={(e) =>
                                                            setFormData({
                                                                ...formData,
                                                                lastName: e.target.value,
                                                            })
                                                        }
                                                        className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-navy-900 placeholder:text-slate-300 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 transition-all"
                                                    />
                                                </div>
                                            </div>
                                            <div className="relative">
                                                <Mail
                                                    size={16}
                                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300"
                                                />
                                                <input
                                                    type="email"
                                                    placeholder="Email"
                                                    required
                                                    value={formData.email}
                                                    onChange={(e) =>
                                                        setFormData({
                                                            ...formData,
                                                            email: e.target.value,
                                                        })
                                                    }
                                                    className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-navy-900 placeholder:text-slate-300 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 transition-all"
                                                />
                                            </div>
                                            <div className="relative">
                                                <MessageSquare
                                                    size={16}
                                                    className="absolute left-3 top-4 text-slate-300"
                                                />
                                                <textarea
                                                    placeholder="Wiadomość"
                                                    required
                                                    rows={5}
                                                    value={formData.message}
                                                    onChange={(e) =>
                                                        setFormData({
                                                            ...formData,
                                                            message: e.target.value,
                                                        })
                                                    }
                                                    className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-navy-900 placeholder:text-slate-300 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 transition-all resize-none"
                                                />
                                            </div>
                                            <button
                                                type="submit"
                                                className="w-full py-3.5 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-gold-500/20 active:scale-[0.98] flex items-center justify-center gap-2 interactive-lift"
                                            >
                                                <Send size={18} />
                                                Wyślij wiadomość
                                            </button>
                                        </motion.form>
                                    )}
                                </AnimatePresence>
                            </div>
                        </FadeIn>

                        {/* Map */}
                        <FadeIn delay={0.2}>
                            <div className="glass-card-light rounded-2xl overflow-hidden h-full min-h-[400px] interactive-lift">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2398.8!2d18.005!3d53.123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTPCsDA3JzIzLjAiTiAxOMKwMDAnMTguMCJF!5e0!3m2!1spl!2spl!4v1"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, minHeight: 400 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Lokalizacja biura DOMINO"
                                    className="w-full h-full"
                                />
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>
        </>
    );
}
