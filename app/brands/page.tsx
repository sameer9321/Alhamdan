"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BriefcaseBusiness,
  Code2,
  Gem,
  Globe2,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

const brands = [
  {
    title: "Uroojj Fragrance",
    category: "Fragrance Brand",
    image: "/website-one.webp",
    badge: "Premium Scents",
    description:
      "Uroojj Fragrance is a perfume and fragrance brand under Al Hamdan Enterprises, focused on quality scents, elegant product presentation, and a memorable customer experience.",
    points: [
      "Premium fragrance identity",
      "Elegant product presentation",
      "Customer-focused brand experience",
      "Quality scents and refined branding",
    ],
    buttonText: "Visit Uroojj",
    href: "https://uroojj.com/",
    external: true,
    icon: <Sparkles size={30} />,
  },
  {
    title: "Digital Services",
    category: "Software House / Digital Agency",
    image: "/website-two.jpg",
    badge: "Digital Growth",
    description:
      "Digital Services is the technology and creative business under Al Hamdan Enterprises, providing websites, branding, social media creatives, and business-focused online solutions.",
    points: [
      "Website design and development",
      "Branding and creative direction",
      "Social media creatives",
      "Online business support",
    ],
    buttonText: "Start Project",
    href: "/contact",
    external: false,
    icon: <Code2 size={30} />,
  },
];

const capabilities = [
  {
    icon: <BriefcaseBusiness size={26} />,
    title: "Brand Management",
    text: "We manage different business directions under one professional company identity.",
  },
  {
    icon: <Target size={26} />,
    title: "Clear Positioning",
    text: "Every brand is created with a clear purpose, target audience, and customer experience.",
  },
  {
    icon: <ShieldCheck size={26} />,
    title: "Trusted Quality",
    text: "We focus on reliable execution, quality presentation, and long-term business value.",
  },
  {
    icon: <BarChart3 size={26} />,
    title: "Growth Planning",
    text: "Our brands are built with future growth, better systems, and scalable direction.",
  },
];

const brandStats = [
  {
    number: "02",
    label: "Active Brands",
  },
  {
    number: "250+",
    label: "Projects & Deliveries",
  },
  {
    number: "24/7",
    label: "Business Support",
  },
];

export default function BrandsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f7f4] text-[#151515]">
      <Header />

      {/* Hero */}
      <section className="relative min-h-screen overflow-hidden bg-black px-6 pb-24 pt-40 text-white md:pt-48">
        <div className="absolute inset-0">
          <Image
            src="/hero-business.jpeg"
            alt="Al Hamdan Enterprises brands"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(0,0,0,0.94),rgba(0,0,0,0.72),rgba(0,0,0,0.32))]" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl items-center">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="max-w-5xl"
          >
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-black uppercase tracking-wide text-white/85 backdrop-blur-xl">
              <span className="h-2.5 w-2.5 rounded-full bg-[#e9ff9b] shadow-[0_0_0_6px_rgba(233,255,155,0.15)]" />
              Our Brands
            </div>

            <h1 className="text-5xl font-black leading-[0.92] tracking-[-0.075em] md:text-7xl lg:text-8xl">
              Two growing brands under one trusted company.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/72">
              Al Hamdan Enterprises manages multiple business ventures with a
              focus on quality, customer trust, and long-term growth. Our active
              brands include Uroojj Fragrance and Digital Services.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#brands"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-black text-black shadow-2xl shadow-black/25 transition duration-300 hover:-translate-y-1 hover:bg-[#e9ff9b]"
              >
                Explore Brands
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-8 py-4 font-black text-white backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
              >
                Contact Us
                <MessageCircle size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-5 rounded-[34px] border border-black/10 bg-white p-5 shadow-xl shadow-black/5 md:grid-cols-3">
          {brandStats.map((item) => (
            <div
              key={item.label}
              className="rounded-[26px] border border-black/10 bg-[#f7f7f4] p-7"
            >
              <h3 className="text-5xl font-black tracking-[-0.04em]">
                {item.number}
              </h3>
              <p className="mt-2 text-sm font-extrabold uppercase tracking-wide text-black/50">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Brands */}
      <section id="brands" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-black/50">
            <span className="h-2 w-2 rounded-full bg-black" />
            Active Businesses
          </p>

          <h2 className="text-4xl font-black leading-[1.02] tracking-[-0.05em] md:text-6xl">
            Built with different purposes, managed with one vision.
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-black/60">
            Each brand under Al Hamdan Enterprises is developed with clear
            positioning, strong presentation, and a professional growth
            direction.
          </p>
        </div>

        <div className="space-y-10">
          {brands.map((brand, index) => (
            <motion.div
              key={brand.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75 }}
              className={`grid overflow-hidden rounded-[42px] border border-black/10 shadow-2xl shadow-black/10 lg:grid-cols-2 ${
                index === 1 ? "bg-black text-white" : "bg-white text-black"
              }`}
            >
              <div
                className={`relative min-h-[420px] ${
                  index === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={brand.image}
                  alt={brand.title}
                  fill
                  className="object-cover transition duration-700 hover:scale-105"
                />

                <div className="absolute left-6 top-6 rounded-full bg-white px-5 py-2 text-sm font-black uppercase tracking-wide text-black shadow-xl shadow-black/10">
                  {brand.badge}
                </div>
              </div>

              <div className="flex flex-col justify-center p-8 md:p-12">
                <div
                  className={`mb-7 flex h-16 w-16 items-center justify-center rounded-[22px] ${
                    index === 1 ? "bg-white text-black" : "bg-black text-white"
                  }`}
                >
                  {brand.icon}
                </div>

                <p
                  className={`mb-3 text-xs font-black uppercase tracking-[0.25em] ${
                    index === 1 ? "text-white/45" : "text-black/45"
                  }`}
                >
                  {brand.category}
                </p>

                <h3 className="text-4xl font-black tracking-[-0.04em] md:text-5xl">
                  {brand.title}
                </h3>

                <p
                  className={`mt-5 text-lg leading-8 ${
                    index === 1 ? "text-white/62" : "text-black/60"
                  }`}
                >
                  {brand.description}
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {brand.points.map((point) => (
                    <div key={point} className="flex items-start gap-3">
                      <BadgeCheck
                        size={19}
                        className={`mt-0.5 shrink-0 ${
                          index === 1 ? "text-[#e9ff9b]" : "text-black"
                        }`}
                      />
                      <span
                        className={`text-sm font-semibold leading-6 ${
                          index === 1 ? "text-white/68" : "text-black/60"
                        }`}
                      >
                        {point}
                      </span>
                    </div>
                  ))}
                </div>

                {brand.external ? (
                  <a
                    href={brand.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-9 inline-flex w-fit items-center gap-2 rounded-full px-7 py-4 font-black transition hover:-translate-y-1 ${
                      index === 1
                        ? "bg-white text-black hover:bg-[#e9ff9b]"
                        : "bg-black text-white hover:bg-[#233136]"
                    }`}
                  >
                    {brand.buttonText}
                    <ArrowRight size={18} />
                  </a>
                ) : (
                  <Link
                    href={brand.href}
                    className={`mt-9 inline-flex w-fit items-center gap-2 rounded-full px-7 py-4 font-black transition hover:-translate-y-1 ${
                      index === 1
                        ? "bg-white text-black hover:bg-[#e9ff9b]"
                        : "bg-black text-white hover:bg-[#233136]"
                    }`}
                  >
                    {brand.buttonText}
                    <ArrowRight size={18} />
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-black/50">
              <span className="h-2 w-2 rounded-full bg-black" />
              What We Manage
            </p>

            <h2 className="text-4xl font-black leading-[1.02] tracking-[-0.05em] md:text-6xl">
              We manage brands with structure, clarity, and quality.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            {capabilities.map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-[30px] border border-black/10 bg-[#f7f7f4] p-7 transition hover:-translate-y-2 hover:shadow-xl hover:shadow-black/10"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-[20px] bg-black text-white">
                  {item.icon}
                </div>

                <h3 className="mb-3 text-xl font-black">{item.title}</h3>

                <p className="text-sm leading-7 text-black/55">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="relative overflow-hidden bg-black px-6 py-28 text-white">
        <div className="absolute left-[-220px] top-[-160px] h-[520px] w-[520px] rounded-full bg-white/10 blur-[140px]" />
        <div className="absolute bottom-[-180px] right-[-180px] h-[460px] w-[460px] rounded-full bg-[#e9ff9b]/10 blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-white/50">
              <Globe2 size={16} />
              Brand Vision
            </p>

            <h2 className="text-5xl font-black leading-[0.95] tracking-[-0.06em] md:text-7xl">
              Different businesses. Same commitment to quality.
            </h2>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/62">
              Whether it is fragrance, design, development, or digital growth,
              every Al Hamdan Enterprises brand is built with a professional
              approach and customer-first mindset.
            </p>
          </div>

          <div className="grid gap-4">
            <div className="rounded-[30px] border border-white/10 bg-white/[0.06] p-7 backdrop-blur-xl">
              <Gem className="mb-5 text-[#e9ff9b]" size={34} />
              <h3 className="text-2xl font-black">Premium Presentation</h3>
              <p className="mt-3 leading-7 text-white/55">
                Our brands focus on how customers feel, understand, and trust
                the business.
              </p>
            </div>

            <div className="rounded-[30px] border border-white/10 bg-white/[0.06] p-7 backdrop-blur-xl">
              <Zap className="mb-5 text-[#e9ff9b]" size={34} />
              <h3 className="text-2xl font-black">Fast Execution</h3>
              <p className="mt-3 leading-7 text-white/55">
                We build and improve business ideas with practical execution and
                clear direction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[42px] bg-white p-8 shadow-2xl shadow-black/10 md:p-14">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-black/45">
                <MessageCircle size={16} />
                Work With Us
              </p>

              <h2 className="max-w-3xl text-4xl font-black leading-[1.02] tracking-[-0.05em] md:text-6xl">
                Want to work with Al Hamdan Enterprises?
              </h2>

              <p className="mt-5 max-w-xl text-lg leading-8 text-black/60">
                Contact us for brand inquiries, digital service projects,
                fragrance information, or partnership opportunities.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-black px-8 py-4 font-black text-white transition hover:-translate-y-1 hover:bg-[#233136]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}