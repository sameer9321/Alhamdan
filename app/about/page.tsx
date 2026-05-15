"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Code2,
  Gem,
  Handshake,
  MessageCircle,
  Rocket,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

const timeline = [
  {
    year: "01",
    title: "Business Vision",
    text: "We start with a clear vision for every business: what it stands for, who it serves, and how it creates long-term value.",
  },
  {
    year: "02",
    title: "Brand Building",
    text: "Each venture is developed with proper identity, presentation, customer experience, and business positioning.",
  },
  {
    year: "03",
    title: "Digital Execution",
    text: "We support brands with websites, content, creative design, digital systems, and online business growth.",
  },
  {
    year: "04",
    title: "Long-Term Growth",
    text: "We keep improving our businesses through better systems, stronger presentation, and reliable customer support.",
  },
];

const values = [
  {
    icon: <ShieldCheck size={26} />,
    title: "Trust",
    text: "We build businesses with honesty, reliability, and professional communication.",
  },
  {
    icon: <Gem size={26} />,
    title: "Quality",
    text: "Every brand under Al Hamdan Enterprises is developed with attention to detail.",
  },
  {
    icon: <Rocket size={26} />,
    title: "Growth",
    text: "We focus on sustainable growth instead of short-term presentation only.",
  },
  {
    icon: <Handshake size={26} />,
    title: "Partnership",
    text: "We believe strong relationships create better business opportunities.",
  },
];

const process = [
  {
    step: "Discover",
    title: "Understand the Business",
    text: "We study the market, audience, services, and customer needs before moving forward.",
  },
  {
    step: "Design",
    title: "Build the Brand Direction",
    text: "We plan the brand identity, digital presence, customer journey, and growth path.",
  },
  {
    step: "Develop",
    title: "Execute with Quality",
    text: "We work on websites, branding, creative assets, structure, and business systems.",
  },
  {
    step: "Grow",
    title: "Improve Continuously",
    text: "We improve every brand with support, updates, better strategy, and professional execution.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f7f4] text-[#151515]">
      <Header />

      {/* Hero */}
      <section className="relative min-h-screen overflow-hidden bg-black px-6 pb-24 pt-36 text-white md:pt-44">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/about.jpg"
            alt="Al Hamdan Enterprises corporate background"
            fill
            priority
            className="object-cover"
          />

          <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(0,0,0,0.92),rgba(0,0,0,0.68),rgba(0,0,0,0.28))]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-9rem)] max-w-7xl items-center">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="max-w-5xl"
          >
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-black uppercase tracking-wide text-white/85 backdrop-blur-xl">
              <span className="h-2.5 w-2.5 rounded-full bg-[#e9ff9b] shadow-[0_0_0_6px_rgba(233,255,155,0.15)]" />
              About Al Hamdan Enterprises
            </div>

            <h1 className="text-5xl font-black leading-[0.9] tracking-[-0.075em] md:text-7xl lg:text-8xl">
              Managing brands with vision, quality, and business trust.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/72">
              Al Hamdan Enterprises is a parent company created to manage and
              grow professional business ventures. From Uroojj Fragrance to
              Digital Services, we focus on brand value, customer trust, and
              long-term growth.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/#brands"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-black text-black shadow-2xl shadow-black/25 transition duration-300 hover:-translate-y-1 hover:bg-[#e9ff9b]"
              >
                Explore Our Brands
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-8 py-4 font-black text-white backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:sticky lg:top-32 lg:h-fit"
          >
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-black/50">
              <span className="h-2 w-2 rounded-full bg-black" />
              Our Story
            </p>

            <h2 className="text-4xl font-black leading-[1.02] tracking-[-0.05em] md:text-6xl">
              We create business identities, not just company names.
            </h2>

            <p className="mt-6 text-lg leading-8 text-black/60">
              The goal of Al Hamdan Enterprises is to build different businesses
              under one trusted identity while keeping every brand clear,
              professional, and ready for long-term growth.
            </p>
          </motion.div>

          <div className="space-y-5">
            {timeline.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                className="group grid gap-6 rounded-[32px] border border-black/10 bg-white p-6 shadow-xl shadow-black/5 transition hover:-translate-y-1 hover:shadow-black/10 md:grid-cols-[110px_1fr]"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-[26px] bg-black text-3xl font-black text-white">
                  {item.year}
                </div>

                <div>
                  <h3 className="text-2xl font-black tracking-[-0.03em]">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-7 text-black/58">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Split Showcase */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-3xl">
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-black/50">
              <span className="h-2 w-2 rounded-full bg-black" />
              Our Active Businesses
            </p>

            <h2 className="text-4xl font-black leading-[1.02] tracking-[-0.05em] md:text-6xl">
              Two different industries, one professional parent company.
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="group overflow-hidden rounded-[38px] border border-black/10 bg-[#f7f7f4] shadow-2xl shadow-black/8"
            >
              <div className="relative h-[380px] overflow-hidden">
                <Image
                  src="/website-one.webp"
                  alt="Uroojj Fragrance"
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute left-6 top-6 rounded-full bg-white px-5 py-2 text-sm font-black uppercase tracking-wide">
                  Fragrance Brand
                </div>
              </div>

              <div className="p-8 md:p-10">
                <Sparkles className="mb-5" size={34} />
                <h3 className="text-4xl font-black tracking-[-0.04em]">
                  Uroojj Fragrance
                </h3>
                <p className="mt-5 text-lg leading-8 text-black/60">
                  A fragrance and perfume brand focused on quality scents,
                  elegant product presentation, and premium customer experience.
                </p>

                <a
                  href="https://uroojj.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-black px-7 py-4 font-black text-white transition hover:-translate-y-1 hover:bg-[#233136]"
                >
                  Visit Uroojj
                  <ArrowRight size={18} />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="group overflow-hidden rounded-[38px] border border-black/10 bg-black text-white shadow-2xl shadow-black/15"
            >
              <div className="relative h-[380px] overflow-hidden">
                <Image
                  src="/website-two.jpg"
                  alt="Digital Services"
                  fill
                  className="object-cover opacity-85 transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
                <div className="absolute left-6 top-6 rounded-full bg-white px-5 py-2 text-sm font-black uppercase tracking-wide text-black">
                  Software House
                </div>
              </div>

              <div className="p-8 md:p-10">
                <Code2 className="mb-5" size={34} />
                <h3 className="text-4xl font-black tracking-[-0.04em]">
                  Digital Services
                </h3>
                <p className="mt-5 text-lg leading-8 text-white/62">
                  A digital agency providing websites, branding, social media
                  creatives, business automation, and online growth support.
                </p>

                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-black text-black transition hover:-translate-y-1 hover:bg-[#e9ff9b]"
                >
                  Start Project
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="relative overflow-hidden bg-black px-6 py-28 text-white">
        <div className="absolute left-[-220px] top-[-160px] h-[520px] w-[520px] rounded-full bg-white/10 blur-[140px]" />
        <div className="absolute bottom-[-180px] right-[-180px] h-[460px] w-[460px] rounded-full bg-[#e9ff9b]/10 blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-white/50">
              <BadgeCheck size={16} />
              Company Manifesto
            </p>

            <h2 className="text-5xl font-black leading-[0.95] tracking-[-0.06em] md:text-7xl">
              We believe every strong brand needs clarity, quality, and
              consistency.
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((item) => (
              <div
                key={item.title}
                className="rounded-[28px] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-xl"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-[20px] bg-white text-black">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-black">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/55">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Different Layout */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-black/50">
              <span className="h-2 w-2 rounded-full bg-black" />
              How We Work
            </p>

            <h2 className="max-w-3xl text-4xl font-black leading-[1.02] tracking-[-0.05em] md:text-6xl">
              A clear business process for every brand we build.
            </h2>
          </div>

          {/* <p className="max-w-md text-lg leading-8 text-black/60">
            Our process is built to make each brand stronger, clearer, and more
            professional at every stage.
          </p> */}
        </div>

        <div className="grid gap-5 md:grid-cols-4">
          {process.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: index * 0.08 }}
              className="relative overflow-hidden rounded-[32px] border border-black/10 bg-white p-7 shadow-xl shadow-black/5 transition hover:-translate-y-2 hover:shadow-black/10"
            >
              <div className="absolute right-[-60px] top-[-60px] h-36 w-36 rounded-full bg-black/5 blur-3xl" />

              <p className="mb-8 text-sm font-black uppercase tracking-[0.22em] text-black/40">
                0{index + 1}
              </p>

              <h3 className="text-2xl font-black tracking-[-0.03em]">
                {item.step}
              </h3>

              <h4 className="mt-4 font-black">{item.title}</h4>

              <p className="mt-4 text-sm leading-7 text-black/55">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[42px] bg-black text-white shadow-2xl shadow-black/20">
          <div className="grid md:grid-cols-[1fr_0.85fr]">
            <div className="p-8 md:p-14">
              <p className="mb-5 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-white/50">
                <Zap size={16} />
                Work With Us
              </p>

              <h2 className="max-w-3xl text-4xl font-black leading-[1.02] tracking-[-0.05em] md:text-6xl">
                Ready to connect with Al Hamdan Enterprises?
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/60">
                Contact us for business inquiries, fragrance brand information,
                digital service projects, or partnership opportunities.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-black text-black transition hover:-translate-y-1 hover:bg-[#e9ff9b]"
                >
                  Contact Us
                  <ArrowRight size={18} />
                </Link>

                <a
                  href="https://wa.me/923000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-8 py-4 font-black text-white transition hover:-translate-y-1 hover:bg-white hover:text-black"
                >
                  WhatsApp
                  <MessageCircle size={18} />
                </a>
              </div>
            </div>

            <div className="relative min-h-[360px]">
              <Image
                src="/about1.jpg"
                alt="Al Hamdan Enterprises"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}