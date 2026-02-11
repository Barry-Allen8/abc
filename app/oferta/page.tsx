"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import {
    BookOpen,
    Calculator,
    FileText,
    Users,
    Accessibility,
    HardHat,
    Building,
    CreditCard,
    Euro,
    ArrowRight,
    Check,
    ChevronRight,
} from "lucide-react";
import { SectionHeader } from "@/components/section-header";
import { FadeIn } from "@/components/fade-in";
import { quickTransition } from "@/components/motion";

interface ServiceTab {
    id: string;
    icon: React.ComponentType<{ size?: number; className?: string }>;
    title: string;
    content: {
        intro: string;
        items: string[];
    };
}

const services: ServiceTab[] = [
    {
        id: "kpir",
        icon: BookOpen,
        title: "KPiR",
        content: {
            intro:
                "Podatkowa Księga Przychodów i Rozchodów zgodnie z ustawą przeznaczona jest dla osób fizycznych, spółek cywilnych i jawnych (osób fizycznych), których przychody w ciągu roku podatkowego nie przekroczyły 2.000.000,00 EURO w przeliczeniu na złotówki. Możliwość opłacania podatku dochodowego na zasadach ogólnych lub wg stawki podatku liniowego zgodnie z ustawą. Możliwość wyboru zwolnienia z podatku od towarów i usług (VAT).",
            items: [
                "Prowadzenie KPiR zgodnie z rozporządzeniem na podstawie dowodów księgowych dostarczanych przez klienta",
                "Prowadzenie ewidencji środków trwałych",
                "Obliczanie zaliczek na podatek dochodowy od osób fizycznych prowadzących działalność gospodarczą",
                "Rozliczanie operacji na bankowych rachunkach złotówkowych",
                "Prowadzenie niezbędnych ewidencji dla podatku VAT oraz sporządzanie i składanie deklaracji",
                "Prowadzenie zgłoszeń i rozliczeń z tytułu ubezpieczeń społecznych z ZUS",
                "Zamknięcie księgi na koniec roku podatkowego na podstawie dostarczonego spisu z natury",
            ],
        },
    },
    {
        id: "ryczalt",
        icon: Calculator,
        title: "Ryczałt",
        content: {
            intro:
                "Ryczałt od przychodów ewidencjonowanych przeznaczony jest dla osób fizycznych, spółek osobowych (osób fizycznych). Mogą go płacić podatnicy, którzy uzyskali przychody z pozarolniczej działalności gospodarczej nieprzekraczające 2.000.000 euro, pod warunkiem że dany rodzaj działalności nie jest wyłączony z możliwości korzystania z tego rodzaju rozliczenia.",
            items: [
                "Prowadzenie Ewidencji Przychodów na podstawie dowodów księgowych dostarczanych przez klienta",
                "Prowadzenie ewidencji środków trwałych",
                "Obliczanie zaliczek na podatek dochodowy od osób fizycznych prowadzących działalność gospodarczą",
                "Prowadzenie niezbędnych ewidencji dla podatku VAT oraz sporządzanie i składanie deklaracji",
                "Prowadzenie zgłoszeń i rozliczeń z tytułu ubezpieczeń społecznych z ZUS",
                "Zamknięcie ewidencji przychodów na koniec roku podatkowego",
            ],
        },
    },
    {
        id: "ksiegi",
        icon: FileText,
        title: "Księgi handlowe",
        content: {
            intro:
                "Księgi handlowe zgodnie z ustawą przeznaczone są dla spółek kapitałowych oraz pozostałych podmiotów w tym osób fizycznych, spółek osobowych których przychody w ciągu roku podatkowego przekroczyły 2.000.000,00 EURO w przeliczeniu na złotówki. Dla spółek kapitałowych obowiązek opłacania podatku dochodowego od osób prawnych zgodnie z ustawą.",
            items: [
                "Prowadzenie ksiąg handlowych zgodnie z ustawą na podstawie dowodów księgowych",
                "Prowadzenie ewidencji środków trwałych",
                "Obliczanie zaliczek na podatek dochodowy od osób prawnych",
                "Rozliczanie operacji na bankowych rachunkach złotówkowych",
                "Prowadzenie niezbędnych ewidencji dla podatku VAT oraz sporządzanie i składanie deklaracji",
                "Zamknięcie księgi na koniec roku podatkowego oraz sporządzenie sprawozdania finansowego",
                "Sporządzenie zeznania rocznego w podatku dochodowym od osób prawnych",
            ],
        },
    },
    {
        id: "kadry",
        icon: Users,
        title: "Kadry",
        content: {
            intro:
                "Zakres obsługi kadrowo-płacowej jest zależny od określonych potrzeb przedsiębiorcy. Dotyczy pracowników zatrudnianych na podstawie umowy o pracę jak również na podstawie umów cywilno-prawnych, wszelkie czynności dokonywane są zgodnie z Kodeksem Pracy oraz innymi aktami prawnymi.",
            items: [
                "Zgłoszenie pracodawcy do Sanepid-u oraz do Państwowej Inspekcji Pracy",
                "Prowadzenie akt osobowych pracowników na podstawie dostarczanych dokumentów",
                "Przygotowywanie standardowych umów o pracę z pracownikami",
                "Przygotowywanie list płac pracowników",
                "Sporządzanie i składanie miesięcznych deklaracji podatku dochodowego od wynagrodzeń",
                "Sporządzanie i składanie dokumentów zgłoszeniowych ZUS pracowników",
                "Sporządzanie i składanie miesięcznych deklaracji ZUS",
            ],
        },
    },
    {
        id: "pfron",
        icon: Accessibility,
        title: "PFRON",
        content: {
            intro:
                "Zakres obsługi dofinansowań do wynagrodzeń pracowników niepełnosprawnych. Podmiotem uprawnionym do ubiegania się o dofinansowanie może być pracodawca prowadzący zakład pracy chronionej, pracodawca zatrudniający co najmniej 25 pracowników z wskaźnikiem zatrudnienia osób niepełnosprawnych 6%, oraz pracodawca zatrudniający mniej niż 25 pracowników.",
            items: [
                "Zgłoszenie pracodawcy do PFRON",
                "Comiesięczne składanie dokumentów do PFRON za pracowników niepełnosprawnych",
                "Korespondencja z PFRON",
                "Obsługa dofinansowań do wynagrodzeń pracowników niepełnosprawnych",
            ],
        },
    },
    {
        id: "bhp",
        icon: HardHat,
        title: "BHP i Prawo Pracy",
        content: {
            intro:
                "Obowiązek przeprowadzania szkoleń w zakresie BHP wynika z Kodeksu Pracy oraz z rozporządzenia Ministra Gospodarki i Pracy. Pracodawca jest obowiązany zapewnić przeszkolenie pracownika w zakresie bezpieczeństwa i higieny pracy przed dopuszczeniem go do pracy oraz prowadzenie okresowych szkoleń.",
            items: [
                "Szkolenia wstępne (instruktaż ogólny)",
                "Szkolenia okresowe",
                "Szkolenia w formie wykładów i seminariów z problematyki BHP",
                "Szkolenia przeprowadzane głównie w zakładach pracy",
                "Koszty szkolenia negocjowane indywidualnie",
            ],
        },
    },
    {
        id: "zakladam-firme",
        icon: Building,
        title: "Zakładam Firmę",
        content: {
            intro:
                "Uruchomienie działalności gospodarczej polega na rejestracji, wyborze formy opodatkowania, ewidencji księgowo-podatkowej, zgłoszeniu do ZUS oraz rejestracji do podatku VAT. Nasza firma jest partnerem mBank i używamy firmo-otwieracza do jednoczesnego otwarcia firmy i konta bankowego.",
            items: [
                "Pomoc w wypełnieniu formularzy rejestrujących działalność gospodarczą",
                "Otwarcie konta bankowego w mBank na preferencyjnych warunkach",
                "Sporządzenie dokumentów do celów podatku VAT",
                "Informacja o obowiązkach wynikających z zatrudnienia pracowników",
                "Wypełnianie dokumentów aktualizujących dane firmy",
                "Udzielanie niezbędnych informacji przy zakładaniu i funkcjonowaniu firmy",
                "Reprezentowanie podatnika przed organami administracji publicznej",
            ],
        },
    },
    {
        id: "firmootwieracz",
        icon: CreditCard,
        title: "Firmootwieracz mBank",
        content: {
            intro:
                "Z nami założysz konto w mBank, zarejestrujesz działalność gospodarczą oraz uzyskasz księgowość online w ramach mBank Mksięgowość. Procedujemy wniosek na założenie działalności gospodarczej + konto bankowe za 0zł mBank. Prowadzimy księgowość dla klientów mBanku.",
            items: [
                "Rejestracja działalności gospodarczej",
                "Otwarcie konta firmowego w mBank za 0 zł",
                "Księgowość online w ramach mBank Mksięgowość",
                "Kompleksowa obsługa procesu od A do Z",
            ],
        },
    },
    {
        id: "dotacje",
        icon: Euro,
        title: "Dotacje i Fundusze Europejskie",
        content: {
            intro:
                "Zgłoś się po pomoc w uzyskaniu dotacji unijnych i skorzystaj z pomocy naszej firmy, która od lat oferuje doradztwo w zakresie pozyskiwania funduszy unijnych. Pomożemy Ci przygotować skuteczny wniosek, pozyskać finansowanie, rozliczyć i nadzorować realizację projektu do wypłaty dofinansowania.",
            items: [
                "Przygotowanie skutecznego wniosku o dotację",
                "Pozyskanie finansowania unijnego i krajowego",
                "Rozliczenie i nadzór realizacji projektu",
                "Doradztwo w zakresie pozyskiwania funduszy",
                "Wsparcie do ostatecznego sukcesu przedsięwzięcia",
            ],
        },
    },
];

const benefits = [
    "Zawieramy partnerską umowę o współpracy",
    "Posiadamy polisę ubezpieczeniową od odpowiedzialności cywilnej",
    "Pracujemy na oprogramowaniu zgodnym z wymogami Ministerstwa Finansów",
    "Zapewniamy pełną dyskrecję — obowiązuje całkowita tajemnica zawodowa",
    "Reprezentujemy klientów przed urzędem skarbowym i ZUS",
    "Doradzamy, jak zoptymalizować wysokość przychodów i kosztów",
];

const tabContentVariants = {
    enter: (direction: number) => ({
        opacity: 0,
        x: direction > 0 ? 24 : -24,
        filter: "blur(2px)",
    }),
    center: {
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
    },
    exit: (direction: number) => ({
        opacity: 0,
        x: direction > 0 ? -24 : 24,
        filter: "blur(2px)",
    }),
};

export default function OfertaPage() {
    const [activeTab, setActiveTab] = useState(services[0].id);
    const [tabDirection, setTabDirection] = useState(1);
    const activeIndex = services.findIndex((service) => service.id === activeTab);
    const activeService = services[activeIndex] ?? services[0];

    const handleTabChange = (nextTabId: string) => {
        if (nextTabId === activeTab) return;
        const nextIndex = services.findIndex((service) => service.id === nextTabId);
        setTabDirection(nextIndex > activeIndex ? 1 : -1);
        setActiveTab(nextTabId);
    };

    return (
        <>
            {/* Hero */}
            <section className="relative bg-navy-950 bg-grid overflow-hidden">
                <Image
                    src="/img/pexels-mikhail-nilov-8296979.jpg"
                    alt=""
                    fill
                    priority
                    className="object-cover opacity-25"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-navy-950/75" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold-500/5 rounded-full blur-[120px] orb-drift orb-drift-delayed" />
                <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
                    <div className="flex items-center gap-2 text-sm text-white/40 mb-6">
                        <Link href="/" className="hover:text-gold-400 transition-colors">
                            Home
                        </Link>
                        <span>/</span>
                        <span className="text-gold-400">Oferta</span>
                    </div>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-[var(--font-outfit)] tracking-tight"
                    >
                        Pełen Zakres Obsługi{" "}
                        <span className="text-gradient">Księgowej</span>
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mt-10 grid grid-cols-3 max-w-md gap-8"
                    >
                        <div className="text-center">
                            <div className="text-3xl font-bold text-gold-400 font-[var(--font-outfit)]">
                                10000+
                            </div>
                            <div className="text-xs text-white/40 mt-1 uppercase tracking-wider">
                                Konsultacji
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-gold-400 font-[var(--font-outfit)]">
                                100%
                            </div>
                            <div className="text-xs text-white/40 mt-1 uppercase tracking-wider">
                                Satysfakcji
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-gold-400 font-[var(--font-outfit)]">
                                500+
                            </div>
                            <div className="text-xs text-white/40 mt-1 uppercase tracking-wider">
                                Klientów
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Tabbed services */}
            <section className="py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-6">
                    <SectionHeader
                        eyebrow="Usługi"
                        title="Nasza oferta"
                        description="Wybierz interesującą Cię usługę, aby poznać szczegóły."
                    />

                    {/* Tab navigation */}
                    <div className="mb-10 overflow-x-auto -mx-6 px-6 py-2">
                        <div className="flex gap-2 min-w-max">
                            {services.map((service) => (
                                <button
                                    key={service.id}
                                    onClick={() => handleTabChange(service.id)}
                                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap border border-transparent transition-[background-color,color,box-shadow,border-color] duration-200 ${activeTab === service.id
                                            ? "bg-navy-900 text-white shadow-md shadow-navy-900/20"
                                            : "bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-navy-900 hover:shadow-sm hover:shadow-slate-300/60"
                                        }`}
                                >
                                    <service.icon size={16} />
                                    {service.title}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Active tab content */}
                    <div className="glass-card-light rounded-2xl p-8 md:p-10 overflow-hidden interactive-lift">
                        <AnimatePresence mode="wait" initial={false} custom={tabDirection}>
                            <motion.div
                                key={activeService.id}
                                custom={tabDirection}
                                variants={tabContentVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={quickTransition}
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-12 h-12 bg-navy-900 rounded-xl flex items-center justify-center">
                                        <activeService.icon size={22} className="text-gold-400" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-navy-900 font-[var(--font-outfit)]">
                                        {activeService.title}
                                    </h3>
                                </div>
                                <p className="text-slate-500 leading-relaxed mb-8">
                                    {activeService.content.intro}
                                </p>
                                <div className="border-t border-slate-100 pt-6">
                                    <h4 className="text-sm font-semibold text-navy-900 uppercase tracking-wider mb-4">
                                        Zakres obsługi
                                    </h4>
                                    <ul className="space-y-3">
                                        {activeService.content.items.map((item) => (
                                            <li key={item} className="flex items-start gap-3">
                                                <Check
                                                    size={18}
                                                    className="text-gold-500 mt-0.5 flex-shrink-0"
                                                />
                                                <span className="text-slate-600 text-sm leading-relaxed">
                                                    {item}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </section>

            {/* Why us */}
            <section className="py-20 md:py-28 bg-slate-50 bg-grid-light">
                <div className="max-w-5xl mx-auto px-6">
                    <SectionHeader
                        eyebrow="Przewaga"
                        title="Dlaczego warto współpracować z nami?"
                        description="Wybierając DOMINO zyskujesz pewność, profesjonalizm i spokój."
                    />

                    <div className="grid md:grid-cols-2 gap-4">
                        {benefits.map((benefit, i) => (
                            <FadeIn key={benefit} delay={i * 0.08}>
                                <div className="flex items-start gap-4 glass-card-light rounded-xl p-5 interactive-lift">
                                    <div className="w-8 h-8 bg-gold-500 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Check size={16} className="text-navy-950" />
                                    </div>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        {benefit}
                                    </p>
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
                            Biuro Rachunkowe DOMINO Spółka z o.o.
                        </h2>
                        <p className="text-white/50 mb-8 max-w-lg mx-auto">
                            Skontaktuj się z nami i poznaj ofertę dopasowaną do potrzeb
                            Twojej firmy.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                href="/#formularz"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold rounded-xl transition-all hover:shadow-xl hover:shadow-gold-500/20 active:scale-[0.98] interactive-lift"
                            >
                                Otrzymaj Ofertę
                                <ArrowRight size={18} />
                            </Link>
                            <Link
                                href="/kontakt"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-semibold rounded-xl transition-all interactive-lift"
                            >
                                Kontakt
                                <ChevronRight size={18} />
                            </Link>
                        </div>
                    </FadeIn>
                </div>
            </section>
        </>
    );
}
