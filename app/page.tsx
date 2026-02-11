"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import {
  BookOpen,
  Building2,
  Euro,
  Shield,
  ChevronRight,
  ArrowRight,
  Quote,
  Send,
  User,
  Mail,
  Phone,
  MessageSquare,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { AnimatedCounter } from "@/components/animated-counter";
import { FadeIn } from "@/components/fade-in";
import { quickTransition } from "@/components/motion";
import { SectionHeader } from "@/components/section-header";

/* ─────────────── HERO ─────────────── */
function Hero() {
  return (
    <section className="relative min-h-[90vh] bg-navy-950 bg-grid overflow-hidden flex items-center">
      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-gold-500/10 rounded-full blur-[120px] orb-drift" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-navy-400/10 rounded-full blur-[120px] orb-drift orb-drift-delayed" />

      <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gold-400 text-sm font-medium mb-8"
            >
              <div className="w-2 h-2 bg-gold-400 rounded-full animate-pulse" />
              Sprawdzona Księgowość od 2008
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight font-[var(--font-outfit)] tracking-tight"
            >
              Wygodna Zdalna{" "}
              <span className="text-gradient">Księgowość</span>
              <br />
              dla Twojej Firmy
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 text-lg md:text-xl text-white/60 leading-relaxed max-w-lg"
            >
              Wieloletnie doświadczenie w obsłudze w pełnym zakresie małych i
              średnich firm. Profesjonalny zespół fachowców do Twojej
              dyspozycji.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="#formularz"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold rounded-xl transition-all hover:shadow-xl hover:shadow-gold-500/20 active:scale-[0.98] text-base interactive-lift"
              >
                Otrzymaj Ofertę
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/oferta"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-semibold rounded-xl transition-all text-base interactive-lift"
              >
                Sprawdź Ofertę
                <ChevronRight size={18} />
              </Link>
            </motion.div>
          </div>

          {/* Right side — premium image composition */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:block"
          >
            <div className="relative pb-36 pl-5">
              <div className="absolute -top-8 -right-8 h-52 w-52 rounded-full bg-gold-500/10 blur-[90px] orb-drift" />
              <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/30">
                <Image
                  src="/img/pexels-artempodrez-6779716.jpg"
                  alt="Zespół księgowy podczas analizy finansowej"
                  width={6720}
                  height={4480}
                  priority
                  className="h-[520px] w-full object-cover"
                  sizes="(min-width: 1280px) 38vw, (min-width: 1024px) 44vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
                <div className="absolute left-7 right-7 bottom-7">
                  <p className="text-gold-300 text-xs uppercase tracking-[0.2em] mb-2">
                    Biuro Rachunkowe DOMINO
                  </p>
                  <p className="text-white text-2xl font-bold font-[var(--font-outfit)] leading-tight">
                    Profesjonalna księgowość i doradztwo dla firm
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-20 right-7 w-56 rounded-2xl overflow-hidden border border-white/10 shadow-xl shadow-black/30 z-20">
                <Image
                  src="/img/pexels-rdne-7580943.jpg"
                  alt="Precyzyjne obliczenia finansowe"
                  width={6409}
                  height={4273}
                  className="h-40 w-full object-cover"
                  sizes="224px"
                />
                <div className="bg-navy-950/95 px-4 py-3 border-t border-white/10">
                  <p className="text-white text-sm font-medium">
                    Precyzja w każdym rozliczeniu
                  </p>
                </div>
              </div>

              <div className="absolute right-4 top-6 z-20 w-[280px] space-y-2 rounded-2xl border border-white/20 bg-navy-950/45 p-3 backdrop-blur-md shadow-xl shadow-black/35">
                {[
                  { icon: BookOpen, label: "Pełna księgowość" },
                  { icon: Building2, label: "Obsługa firm" },
                  { icon: Euro, label: "Dotacje i fundusze" },
                  { icon: Shield, label: "Bezpieczeństwo danych" },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.6 + i * 0.08 }}
                    className="rounded-xl border border-white/20 bg-navy-950/78 px-4 py-2.5 flex items-center gap-2.5 text-white text-[1.02rem] font-medium"
                  >
                    <item.icon size={17} className="text-gold-300 flex-shrink-0" />
                    <span>{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── SERVICE CARDS ─────────────── */
function ServiceCards() {
  const services = [
    {
      icon: BookOpen,
      title: "Biuro Rachunkowe",
      description:
        "Wieloletnie doświadczenie w obsłudze w pełnym zakresie małych i średnich firm.",
      href: "/oferta",
    },
    {
      icon: Building2,
      title: "Firmootwieracz mBank",
      description:
        "Z nami założysz konto w mBank, zarejestrujesz działalność gospodarczą oraz uzyskasz księgowość online.",
      href: "/oferta#firmootwieracz",
    },
    {
      icon: Euro,
      title: "Fundusze Europejskie i Dotacje",
      description:
        "Świadczymy profesjonalną pomoc w uzyskaniu dotacji unijnych i krajowych.",
      href: "/oferta#dotacje",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-slate-50 bg-grid-light">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Nasze usługi"
          title="Kompleksowa obsługa Twojej firmy"
          description="Oferujemy pełen zakres usług księgowych i kadrowo-płacowych dopasowany do Twoich potrzeb."
        />

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, i) => (
            <FadeIn key={service.title} delay={i * 0.1}>
              <Link
                href={service.href}
                className="block glass-card-light rounded-2xl p-8 hover:shadow-xl hover:shadow-navy-900/5 transition-all group h-full hover:-translate-y-1 interactive-lift"
              >
                <div className="w-14 h-14 bg-navy-900 rounded-xl flex items-center justify-center mb-6 group-hover:bg-navy-800 transition-colors group-hover:scale-105 transition-transform">
                  <service.icon size={24} className="text-gold-400" />
                </div>
                <h3 className="text-xl font-bold text-navy-900 mb-3 font-[var(--font-outfit)]">
                  {service.title}
                </h3>
                <p className="text-slate-500 leading-relaxed mb-4">
                  {service.description}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-gold-500 group-hover:gap-2 transition-all">
                  Więcej <ChevronRight size={16} />
                </span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── ABOUT SECTION ─────────────── */
function AboutSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div className="relative">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-slate-200 shadow-2xl shadow-navy-900/10">
                <Image
                  src="/img/pexels-mikhail-nilov-8296975.jpg"
                  alt="Nowoczesne stanowisko pracy księgowej"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 42vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-900/10 to-transparent" />
                <div className="absolute left-6 bottom-6 right-6 sm:right-56">
                  <p className="text-gold-300 text-xs uppercase tracking-[0.18em] mb-2">
                    17+ Lat doświadczenia
                  </p>
                  <p className="text-white text-xl font-bold font-[var(--font-outfit)]">
                    Stabilny partner księgowy dla Twojej firmy
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-12 -right-8 hidden sm:block w-48 rounded-2xl overflow-hidden border border-white/60 shadow-xl shadow-navy-900/15 z-20">
                <Image
                  src="/img/pexels-rdne-7580943.jpg"
                  alt="Analiza kosztów i budżetu"
                  width={6409}
                  height={4273}
                  className="h-40 w-full object-cover"
                  sizes="192px"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-gold-500/10 rounded-full blur-[60px] orb-drift orb-drift-delayed" />
            </div>
          </FadeIn>

          <div>
            <SectionHeader
              eyebrow="O nas"
              title="Domino"
              description="Tworzymy zespół fachowców z dużym doświadczeniem, o wysokich kwalifikacjach, który oferuje naszym klientom pełen zakres usług księgowych i kadrowo-płacowych."
              align="left"
            />
            <FadeIn delay={0.2}>
              <p className="text-slate-500 leading-relaxed mb-8">
                Nasze długoletnie doświadczenie na rynku, to niezaprzeczalne
                atuty biura. Obsługujemy księgowość w pełnym zakresie dla małych
                i średnich firm. Biuro Rachunkowe Domino Sp. z o.o. to
                doświadczenie w kontaktach z urzędami i instytucjami
                państwowymi.
              </p>
              <Link
                href="/o-nas"
                className="inline-flex items-center gap-2 px-6 py-3 bg-navy-900 hover:bg-navy-800 text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-navy-900/20 active:scale-[0.98]"
              >
                Nasza Historia
                <ArrowRight size={18} />
              </Link>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── SERVICE DETAIL CARDS ─────────────── */
function ServiceDetailCards() {
  const services = [
    {
      icon: BookOpen,
      title: "Biuro Rachunkowe",
      desc: "Obsługujemy księgowość w pełnym zakresie dla małych i średnich firm. Zespół fachowców o wysokich kwalifikacjach i dużej wiedzy to niezaprzeczalne atuty naszego biura.",
      href: "/oferta#kpir",
    },
    {
      icon: Building2,
      title: "Firmootwieracz mBank",
      desc: "Z nami założysz konto w mBank, zarejestrujesz działalność gospodarczą oraz uzyskasz księgowość online w ramach mBank Mksięgowość. Procedujemy wniosek na założenie działalności + konto za 0zł.",
      href: "/oferta#firmootwieracz",
    },
    {
      icon: Euro,
      title: "Fundusze Europejskie",
      desc: "Zgłoś się po pomoc w uzyskaniu dotacji unijnych i skorzystaj z pomocy naszej firmy, która od lat oferuje doradztwo w zakresie pozyskiwania funduszy unijnych.",
      href: "/oferta#dotacje",
    },
    {
      icon: Shield,
      title: "Ubezpieczenia",
      desc: "Pełen zakres ubezpieczeń: majątkowe, komunikacyjne, na życie. Profesjonalne doradztwo ubezpieczeniowe dopasowane do Twoich potrzeb.",
      href: "/oferta",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-navy-950 bg-grid relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-[150px]" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Domino"
          title="Pełen zakres usług"
          description="Kompleksowa obsługa księgowa, kadrowa i doradcza — wszystko w jednym miejscu."
          dark
        />

        <FadeIn className="mb-8 md:mb-10">
          <div className="relative overflow-hidden rounded-2xl border border-white/10">
            <Image
              src="/img/pexels-mikhail-nilov-8296979.jpg"
              alt="Nowoczesna praca biura księgowego"
              width={6000}
              height={4000}
              className="h-52 md:h-64 w-full object-cover"
              sizes="(min-width: 1024px) 72vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-950/85 via-navy-900/45 to-navy-900/15" />
            <div className="absolute left-6 bottom-6 max-w-md">
              <p className="text-gold-300 text-xs uppercase tracking-[0.16em] mb-2">
                Pełna transparentność i kontrola
              </p>
              <p className="text-white text-lg md:text-xl font-semibold font-[var(--font-outfit)]">
                Pracujemy na nowoczesnych narzędziach i sprawdzonych procesach.
              </p>
            </div>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          {services.map((service, i) => (
            <FadeIn key={service.title} delay={i * 0.1} className="h-full">
              <Link
                href={service.href}
                className="glass-card rounded-2xl p-8 hover:bg-white/10 transition-all group block interactive-lift h-full min-h-[300px] flex flex-col"
              >
                <service.icon
                  size={32}
                  className="text-gold-400 mb-4 group-hover:scale-110 transition-transform"
                />
                <h3 className="text-xl font-bold text-white mb-3 font-[var(--font-outfit)]">
                  {service.title}
                </h3>
                <p className="text-white/50 leading-relaxed mb-5 flex-1">
                  {service.desc}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-gold-400 group-hover:gap-2 transition-all mt-auto">
                  Więcej <ChevronRight size={16} />
                </span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── TESTIMONIALS ─────────────── */
function Testimonials() {
  const testimonials = [
    {
      name: "Jan Pieczewski",
      role: "Właściciel firmy",
      quote:
        "Współpraca z biurem DOMINO to gwarancja spokoju i profesjonalizmu. Polecam każdemu przedsiębiorcy szukającemu rzetelnej księgowości.",
    },
    {
      name: "Beata Nowicka",
      role: "Przedsiębiorca",
      quote:
        "Elastyczne podejście do klienta i nowoczesne rozwiązania to największe atuty biura DOMINO. Jestem bardzo zadowolona ze współpracy.",
    },
    {
      name: "Radosław Maliszewski",
      role: "Manager",
      quote:
        "Profesjonalny zespół, który zawsze służy pomocą. Dzięki DOMINO mogę skupić się na rozwijaniu mojego biznesu.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-slate-50 bg-grid-light">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Klienci nas"
          title="Polecają"
          description="Właściwe relacje z klientem to dla nas podstawa skutecznej współpracy."
        />

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((item, i) => (
            <FadeIn key={item.name} delay={i * 0.1}>
              <div className="glass-card-light rounded-2xl p-8 h-full flex flex-col interactive-lift">
                <Quote size={32} className="text-gold-400/30 mb-4" />
                <p className="text-slate-600 leading-relaxed flex-1 italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="mt-6 pt-6 border-t border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-navy-900 rounded-full flex items-center justify-center">
                      <User size={18} className="text-gold-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-navy-900 text-sm">
                        {item.name}
                      </p>
                      <p className="text-slate-400 text-xs">{item.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── STATS ─────────────── */
function Stats() {
  return (
    <section className="py-20 md:py-24">
      <div className="max-w-4xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <AnimatedCounter end={17} suffix="+" label="Lat doświadczenia" />
          <AnimatedCounter end={500} suffix="+" label="Klientów" />
          <AnimatedCounter end={100} suffix="%" label="Satysfakcji" />
          <AnimatedCounter end={10000} suffix="+" label="Konsultacji" />
        </div>
      </div>
    </section>
  );
}

const formStepVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 24 : -24,
  }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -24 : 24,
  }),
};

/* ─────────────── CONTACT FORM ─────────────── */
function ContactForm() {
  const [step, setStep] = useState(0);
  const [stepDirection, setStepDirection] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    interests: [] as string[],
    firstName: "",
    lastName: "",
    contactMethod: "email",
    email: "",
    phone: "",
    timeSlot: "",
    message: "",
  });

  const interests = [
    "Biuro rachunkowe",
    "Firmootwieracz mBank",
    "Ubezpieczenia",
    "Dotacje",
    "Porady prawne",
  ];

  const toggleInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const goToStep = (nextStep: number) => {
    if (nextStep === step) return;
    setStepDirection(nextStep > step ? 1 : -1);
    setStep(nextStep);
  };

  if (submitted) {
    return (
      <section id="formularz" className="py-20 md:py-28 bg-navy-950 bg-grid">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={quickTransition}
          >
            <CheckCircle2
              size={64}
              className="text-gold-400 mx-auto mb-6"
            />
            <h3 className="text-2xl font-bold text-white mb-3 font-[var(--font-outfit)]">
              Dziękujemy za wiadomość!
            </h3>
            <p className="text-white/50">
              Skontaktujemy się z Tobą w najkrótszym możliwym terminie z
              dopasowaną ofertą.
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="formularz"
      className="py-20 md:py-28 bg-navy-950 bg-grid relative overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-[150px] orb-drift" />
      <div className="relative max-w-3xl mx-auto px-6">
        <SectionHeader
          eyebrow="Zapytaj o"
          title="Dopasowaną ofertę"
          description="Wypełnij krótki formularz, a skontaktujemy się z dopasowanymi rozwiązaniami."
          dark
        />

        <form onSubmit={handleSubmit}>
          {/* Step indicators */}
          <div className="flex items-center justify-center gap-2 mb-10">
            {[0, 1, 2].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => goToStep(s)}
                className={`h-2 rounded-full transition-all active:scale-[0.98] ${s === step
                    ? "w-8 bg-gold-400"
                    : s < step
                      ? "w-2 bg-gold-400/50"
                      : "w-2 bg-white/20"
                  }`}
              />
            ))}
          </div>

          <div className="glass-card rounded-2xl p-8 md:p-10">
            <AnimatePresence mode="wait" initial={false} custom={stepDirection}>
              {step === 0 && (
                <motion.div
                  key="step-0"
                  custom={stepDirection}
                  variants={formStepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={quickTransition}
                >
                  <h4 className="text-white font-semibold mb-6">
                    Jakimi produktami są Państwo zainteresowani?
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {interests.map((interest) => (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => toggleInterest(interest)}
                        className={`px-4 py-3 rounded-xl text-sm font-medium transition-all text-left active:scale-[0.98] ${formData.interests.includes(interest)
                            ? "bg-gold-500 text-navy-950"
                            : "bg-white/5 text-white/70 hover:bg-white/10 border border-white/10"
                          }`}
                      >
                        {interest}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => goToStep(1)}
                    className="mt-8 w-full py-3 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold rounded-xl transition-all flex items-center justify-center gap-2 interactive-lift"
                  >
                    Dalej <ArrowRight size={18} />
                  </button>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div
                  key="step-1"
                  custom={stepDirection}
                  variants={formStepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={quickTransition}
                  className="space-y-4"
                >
                  <h4 className="text-white font-semibold mb-6">
                    Dane kontaktowe
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative">
                      <User
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30"
                      />
                      <input
                        type="text"
                        placeholder="Imię"
                        value={formData.firstName}
                        onChange={(e) =>
                          setFormData({ ...formData, firstName: e.target.value })
                        }
                        className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-gold-400/50 focus:ring-1 focus:ring-gold-400/25 transition-all"
                      />
                    </div>
                    <div className="relative">
                      <User
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30"
                      />
                      <input
                        type="text"
                        placeholder="Nazwisko"
                        value={formData.lastName}
                        onChange={(e) =>
                          setFormData({ ...formData, lastName: e.target.value })
                        }
                        className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-gold-400/50 focus:ring-1 focus:ring-gold-400/25 transition-all"
                      />
                    </div>
                  </div>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30"
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-gold-400/50 focus:ring-1 focus:ring-gold-400/25 transition-all"
                    />
                  </div>
                  <div className="relative">
                    <Phone
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30"
                    />
                    <input
                      type="tel"
                      placeholder="Telefon"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-gold-400/50 focus:ring-1 focus:ring-gold-400/25 transition-all"
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock size={16} className="text-white/30" />
                    <select
                      value={formData.timeSlot}
                      onChange={(e) =>
                        setFormData({ ...formData, timeSlot: e.target.value })
                      }
                      className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white/70 focus:outline-none focus:border-gold-400/50 transition-all"
                    >
                      <option value="">Najlepsza pora na telefon</option>
                      <option value="12:00">12:00</option>
                      <option value="12:30">12:30</option>
                      <option value="13:00">13:00</option>
                      <option value="13:30">13:30</option>
                      <option value="14:00">14:00</option>
                      <option value="14:30">14:30</option>
                      <option value="15:00">15:00</option>
                      <option value="15:30">15:30</option>
                    </select>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button
                      type="button"
                      onClick={() => goToStep(0)}
                      className="px-6 py-3 bg-white/5 text-white/70 font-medium rounded-xl hover:bg-white/10 transition-all border border-white/10 active:scale-[0.98]"
                    >
                      Wstecz
                    </button>
                    <button
                      type="button"
                      onClick={() => goToStep(2)}
                      className="flex-1 py-3 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold rounded-xl transition-all flex items-center justify-center gap-2 interactive-lift"
                    >
                      Dalej <ArrowRight size={18} />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  custom={stepDirection}
                  variants={formStepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={quickTransition}
                  className="space-y-4"
                >
                  <h4 className="text-white font-semibold mb-6">
                    Komentarze / Pytania
                  </h4>
                  <div className="relative">
                    <MessageSquare
                      size={16}
                      className="absolute left-3 top-4 text-white/30"
                    />
                    <textarea
                      placeholder="Wpisz wiadomość..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      rows={5}
                      className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-gold-400/50 focus:ring-1 focus:ring-gold-400/25 transition-all resize-none"
                    />
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button
                      type="button"
                      onClick={() => goToStep(1)}
                      className="px-6 py-3 bg-white/5 text-white/70 font-medium rounded-xl hover:bg-white/10 transition-all border border-white/10 active:scale-[0.98]"
                    >
                      Wstecz
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold rounded-xl transition-all flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-gold-500/20 interactive-lift"
                    >
                      <Send size={18} />
                      Wyślij
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </form>
      </div>
    </section>
  );
}

/* ─────────────── PAGE ─────────────── */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceCards />
      <AboutSection />
      <ServiceDetailCards />
      <Testimonials />
      <Stats />
      <ContactForm />
    </>
  );
}
