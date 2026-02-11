import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";

const serviceLinks = [
    { href: "/oferta#kpir", label: "KPiR" },
    { href: "/oferta#ryczalt", label: "Ryczałt" },
    { href: "/oferta#ksiegi", label: "Księgi handlowe" },
    { href: "/oferta#kadry", label: "Kadry" },
    { href: "/oferta#pfron", label: "PFRON" },
    { href: "/oferta#bhp", label: "BHP i Prawo Pracy" },
    { href: "/oferta#zakladam-firme", label: "Zakładam Firmę" },
];

export function Footer() {
    return (
        <footer className="bg-navy-950 text-white/70">
            {/* CTA banner */}
            <div className="bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900">
                <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h3 className="text-white text-xl md:text-2xl font-bold font-[var(--font-outfit)]">
                            Biuro Rachunkowe DOMINO Spółka z o.o.
                        </h3>
                        <p className="text-white/50 mt-1">
                            Sprawdzona księgowość dla Twojego biznesu
                        </p>
                    </div>
                    <Link
                        href="/#formularz"
                        className="px-8 py-3.5 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-gold-500/25 active:scale-[0.98] whitespace-nowrap"
                    >
                        OTRZYMAJ OFERTĘ
                    </Link>
                </div>
            </div>

            {/* Main footer */}
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Company info */}
                    <div>
                        <div className="mb-6 inline-flex rounded-lg bg-white px-3 py-2">
                            <Image
                                src="/Domino.png"
                                alt="Biuro Rachunkowe DOMINO"
                                width={1596}
                                height={370}
                                className="h-8 w-auto"
                            />
                        </div>
                        <p className="text-sm leading-relaxed mb-4">
                            Biuro Rachunkowe DOMINO Spółka z o.o.
                        </p>
                        <p className="text-sm text-white/40">NIP: 953-26-23-172</p>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">
                            Usługi
                        </h4>
                        <ul className="space-y-3">
                            {serviceLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm hover:text-gold-400 transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">
                            Nawigacja
                        </h4>
                        <ul className="space-y-3">
                            <li>
                                <Link
                                    href="/o-nas"
                                    className="text-sm hover:text-gold-400 transition-colors"
                                >
                                    O nas
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/oferta"
                                    className="text-sm hover:text-gold-400 transition-colors"
                                >
                                    Oferta
                                </Link>
                            </li>
                            <li>
                                <a
                                    href="https://pracodawcy.pracuj.pl/biuro-rachunkowe-domino-sp-z-o-o,352706"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm hover:text-gold-400 transition-colors"
                                >
                                    Praca
                                </a>
                            </li>
                            <li>
                                <Link
                                    href="/kontakt"
                                    className="text-sm hover:text-gold-400 transition-colors"
                                >
                                    Kontakt
                                </Link>
                            </li>
                            <li>
                                <a
                                    href="https://dominosys.adminoffice.pl/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm hover:text-gold-400 transition-colors"
                                >
                                    DominoSysPro
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">
                            Kontakt
                        </h4>
                        <ul className="space-y-4">
                            <li>
                                <a
                                    href="https://maps.google.com/?q=ul.+Marii+Konopnickiej+15,+85-124+Bydgoszcz"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-start gap-3 group"
                                >
                                    <MapPin
                                        size={16}
                                        className="text-gold-400 mt-0.5 flex-shrink-0"
                                    />
                                    <span className="text-sm group-hover:text-gold-400 transition-colors">
                                        ul. Marii Konopnickiej 15
                                        <br />
                                        85-124 Bydgoszcz
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="tel:+48525240901"
                                    className="flex items-center gap-3 group"
                                >
                                    <Phone
                                        size={16}
                                        className="text-gold-400 flex-shrink-0"
                                    />
                                    <span className="text-sm group-hover:text-gold-400 transition-colors">
                                        +48 52 52 40 901
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="mailto:biuro@abc-uslugi.pl"
                                    className="flex items-center gap-3 group"
                                >
                                    <Mail
                                        size={16}
                                        className="text-gold-400 flex-shrink-0"
                                    />
                                    <span className="text-sm group-hover:text-gold-400 transition-colors">
                                        biuro@abc-uslugi.pl
                                    </span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-white/30">
                        © {new Date().getFullYear()} DOMINO sp. z o.o. Wszelkie prawa
                        zastrzeżone.
                    </p>
                    <p className="text-xs text-white/20">
                        Biuro Rachunkowe • Bydgoszcz
                    </p>
                </div>
            </div>
        </footer>
    );
}
