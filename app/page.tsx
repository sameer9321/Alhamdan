"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
  Gem,
  Globe2,
  Layers3,
  BadgeCheck,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

const websiteCards = [
  {
    id: 1,
    title: "Business Website",
    image: "/website-one.webp",
    url: "https://uroojj.com/",
    shortText:
      "Explore our premium business website work with clean structure, professional design, and strong user experience.",
    modalTitle: "Premium Business Website",
    modalDescription:
      "This website represents a clean, modern, and professional business presence. It includes strong sections, clear service presentation, responsive design, and a premium layout to help visitors understand the brand quickly.",
  },
  {
    id: 2,
    title: "Digital Experience",
    image: "/website-two.jpg",
    url: "https://uroojj.com/",
    shortText:
      "Visit our digital experience showcase and see how we create elegant, trusted, and conversion-focused websites.",
    modalTitle: "Modern Digital Experience",
    modalDescription:
      "This website is designed to create trust, improve user experience, and present services in a professional way. It is perfect for businesses that want a strong and polished online identity.",
  },
];

const stats = [
  ["120+", "Projects"],
  ["98%", "Success Rate"],
  ["24/7", "Support"],
];

const services = [
  {
    number: "01",
    title: "Website Design",
    text: "Modern homepage, inner pages, responsive sections, and premium UI that builds trust.",
  },
  {
    number: "02",
    title: "Development",
    text: "Fast and clean Next.js development with Tailwind CSS and responsive layouts.",
  },
  {
    number: "03",
    title: "Optimization",
    text: "Better structure, smooth user experience, and optimized pages for business presentation.",
  },
];

const highlights = [
  {
    icon: <CheckCircle2 size={24} />,
    title: "Clean Design",
    text: "Premium layouts with strong spacing, modern typography, and professional visuals.",
  },
  {
    icon: <Zap size={24} />,
    title: "Fast Performance",
    text: "Optimized structure for smooth browsing, better loading speed, and strong UX.",
  },
];

export default function Home() {
  type WebsiteCard = {
    id: number;
    title: string;
    image: string;
    url: string;
    shortText: string;
    modalTitle: string;
    modalDescription: string;
  };

  const [selectedWebsite, setSelectedWebsite] = useState<WebsiteCard | null>(
    null
  );
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute left-[-180px] top-[-180px] h-[520px] w-[520px] rounded-full bg-white/10 blur-[160px]" />
        <div className="absolute right-[-180px] top-[360px] h-[520px] w-[520px] rounded-full bg-white/5 blur-[170px]" />
        <div className="absolute bottom-[-200px] left-[35%] h-[430px] w-[430px] rounded-full bg-white/5 blur-[150px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:75px_75px] opacity-20" />
      </div>

      <Header />

      {/* Hero */}
      <section className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 md:grid-cols-2 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-white/75 backdrop-blur-xl">
            <Sparkles size={16} />
            Premium Business Website
          </div>

          <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">
            Build a powerful digital identity for your business.
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-white/60">
            Al Hamdan Enterprize designs and develops clean, fast, modern, and
            conversion-focused websites that help companies look trusted,
            professional, and ready for growth.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full border border-white bg-white px-8 py-4 font-black text-black shadow-2xl shadow-white/10 transition duration-300 hover:-translate-y-1 hover:bg-transparent hover:text-white"
            >
              Start Project
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/about"
              className="rounded-full border border-white/15 bg-white/[0.04] px-8 py-4 font-black text-white backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
            >
              Learn More
            </Link>
          </div>

          <div className="mt-12 grid max-w-xl grid-cols-3 gap-4">
            {stats.map(([number, label]) => (
              <div
                key={label}
                className="rounded-3xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-xl transition hover:border-white/25 hover:bg-white/[0.08]"
              >
                <h3 className="text-3xl font-black text-white">{number}</h3>
                <p className="mt-1 text-sm text-white/45">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Hero Image Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 35 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-5 rounded-[2.5rem] bg-white/10 blur-3xl" />

          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.06] p-4 shadow-2xl shadow-white/5 backdrop-blur-xl">
            <div className="relative h-[530px] overflow-hidden rounded-[2rem]">
              <Image
                src="/hero-business.jpeg"
                alt="Al Hamdan Enterprize business website"
                fill
                className="object-cover grayscale"
                priority
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />

              <div className="absolute left-6 top-6 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-sm font-black text-white backdrop-blur-xl">
                Luxury Web Presence
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-7">
                <h2 className="text-4xl font-black">Growth Overview</h2>

                <p className="mt-3 max-w-md text-sm leading-6 text-white/60">
                  Premium design, clean development, and business-focused
                  layouts for serious companies.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
                    <BarChart3 className="mb-3 text-white" />
                    <p className="text-sm text-white/60">Monthly Growth</p>
                    <h3 className="mt-2 text-3xl font-black text-white">
                      +240%
                    </h3>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
                    <ShieldCheck className="mb-3 text-white" />
                    <p className="text-sm text-white/60">Security Level</p>
                    <h3 className="mt-2 text-3xl font-black text-white">
                      Strong
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Premium Strip */}
      <section className="mx-auto max-w-7xl px-6 pb-10">
        <div className="grid gap-5 rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl md:grid-cols-3">
          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/40 p-5">
            <Gem className="text-white" size={30} />
            <div>
              <h3 className="font-black">Luxury UI</h3>
              <p className="text-sm text-white/45">Premium visual direction</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/40 p-5">
            <Globe2 className="text-white" size={30} />
            <div>
              <h3 className="font-black">Business Ready</h3>
              <p className="text-sm text-white/45">Made for serious brands</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/40 p-5">
            <Layers3 className="text-white" size={30} />
            <div>
              <h3 className="font-black">Clean Structure</h3>
              <p className="text-sm text-white/45">Clear sections and layout</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid gap-12 rounded-[2.5rem] border border-white/10 bg-white/[0.05] p-8 backdrop-blur-xl md:grid-cols-[0.9fr_1.1fr] md:p-12"
        >
          <div>
            <p className="mb-4 text-sm font-black uppercase tracking-[0.3em] text-white/45">
              About Company
            </p>

            <h2 className="text-4xl font-black leading-tight md:text-5xl">
              We create websites that help businesses grow online.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-white/60">
              Al Hamdan Enterprize focuses on building modern, responsive, and
              business-focused websites. We keep the design clean, the content
              clear, and the user journey simple so visitors can quickly
              understand your company and contact you.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-black/60 p-5 transition hover:border-white/25"
                >
                  <div className="mb-3 text-white">{item.icon}</div>
                  <h4 className="mb-2 text-lg font-black text-white">
                    {item.title}
                  </h4>
                  <p className="text-sm leading-6 text-white/45">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.3em] text-white/45">
            What We Provide
          </p>

          <h2 className="text-4xl font-black md:text-5xl">
            Premium website solutions
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-white/55">
            Everything your business website needs to look premium, trusted, and
            professional.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-white/30 hover:bg-white/[0.08]"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl font-black text-black">
                {service.number}
              </div>

              <h3 className="mb-4 text-2xl font-black text-white">
                {service.title}
              </h3>

              <p className="leading-7 text-white/55">{service.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Website Cards */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.3em] text-white/45">
            Our Websites
          </p>

          <h2 className="text-4xl font-black md:text-5xl">
            Visit our websites
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-white/55">
            Click any card to open a premium popup with details and website
            redirect button.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {websiteCards.map((site) => (
            <motion.button
              key={site.id}
              onClick={() => setSelectedWebsite(site)}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="group relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.05] p-4 text-left backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-white/30 hover:bg-white/[0.08]"
            >
              <div className="relative h-72 overflow-hidden rounded-[2rem]">
                <Image
                  src={site.image}
                  alt={site.title}
                  fill
                  className="object-cover grayscale transition duration-700 group-hover:scale-110 group-hover:grayscale-0"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />

                <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-white px-4 py-2 text-sm font-black text-black">
                  0{site.id}
                </div>
              </div>

              <div className="p-4">
                <h3 className="mb-4 text-3xl font-black text-white">
                  {site.title}
                </h3>

                <p className="mb-7 leading-7 text-white/55">
                  {site.shortText}
                </p>

                <span className="inline-flex items-center gap-2 font-black text-white">
                  Visit Our Website
                  <ExternalLink size={18} />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white p-8 text-black md:p-12">
          <div className="absolute right-[-80px] top-[-80px] h-60 w-60 rounded-full bg-black/10 blur-3xl" />
          <div className="absolute bottom-[-100px] left-[-80px] h-60 w-60 rounded-full bg-black/10 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/[0.04] px-4 py-2 text-sm font-black text-black/70">
                <BadgeCheck size={16} />
                Start With Confidence
              </div>

              <h2 className="max-w-2xl text-4xl font-black leading-tight md:text-5xl">
                Ready to build a professional website?
              </h2>

              <p className="mt-4 max-w-xl text-lg font-semibold text-black/65">
                Contact Al Hamdan Enterprize today and let’s create a modern
                business website for your brand.
              </p>
            </div>

            <Link
              href="/contact"
              className="rounded-full border border-black bg-black px-8 py-4 font-black text-white transition duration-300 hover:-translate-y-1 hover:bg-transparent hover:text-black"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      {/* Popup Modal */}
      <AnimatePresence>
        {selectedWebsite && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-5 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedWebsite(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 40 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] border border-white/10 bg-black shadow-2xl shadow-white/10"
            >
              <button
                onClick={() => setSelectedWebsite(null)}
                className="absolute right-5 top-5 z-10 rounded-full border border-white/10 bg-black/60 p-3 text-white backdrop-blur-xl transition hover:bg-white hover:text-black"
              >
                <X size={20} />
              </button>

              <div className="relative h-72">
                <Image
                  src={selectedWebsite.image}
                  alt={selectedWebsite.title}
                  fill
                  className="object-cover grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              </div>

              <div className="p-8">
                <p className="mb-3 text-sm font-black uppercase tracking-[0.25em] text-white/45">
                  Website Preview
                </p>

                <h3 className="text-4xl font-black text-white">
                  {selectedWebsite.modalTitle}
                </h3>

                <p className="mt-5 text-base leading-8 text-white/60">
                  {selectedWebsite.modalDescription}
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href={selectedWebsite.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white bg-white px-7 py-4 font-black text-black transition hover:-translate-y-1 hover:bg-transparent hover:text-white"
                  >
                    Visit Our Website
                    <ExternalLink size={18} />
                  </a>

                  <button
                    onClick={() => setSelectedWebsite(null)}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-7 py-4 font-black text-white transition hover:border-white hover:bg-white hover:text-black"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}