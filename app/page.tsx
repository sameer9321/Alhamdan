"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Code2,
  ExternalLink,
  Gem,
  HelpCircle,
  MessageCircle,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

type BrandCard = {
  id: number;
  title: string;
  category: string;
  image: string;
  url: string;
  shortText: string;
  modalTitle: string;
  modalDescription: string;
};

const brandCards: BrandCard[] = [
  {
    id: 1,
    title: "Uroojj Fragrance",
    category: "Fragrance Brand",
    image: "/website-one.webp",
    url: "https://uroojj.com/",
    shortText:
      "A fragrance and perfume brand focused on elegant scents, premium presentation, and memorable customer experience.",
    modalTitle: "Uroojj Fragrance",
    modalDescription:
      "Uroojj Fragrance is one of the active brands under Al Hamdan Enterprises. It focuses on quality perfumes, elegant branding, premium product presentation, and a refined customer experience for fragrance lovers.",
  },
  {
    id: 2,
    title: "Digital Services",
    category: "Software House / Digital Agency",
    image: "/website-two.jpg",
    url: "/contact",
    shortText:
      "A digital agency providing websites, branding, social media creatives, and business-focused online solutions.",
    modalTitle: "Digital Services",
    modalDescription:
      "Digital Services is the technology and creative business under Al Hamdan Enterprises. It provides websites, branding, social media creatives, digital presence improvements, and modern online solutions for growing businesses.",
  },
];

const stats = [
  {
    number: "2",
    label: "Active Brands",
  },
  {
    number: "250+",
    label: "Projects Delivered",
  },
  {
    number: "24/7",
    label: "Business Support",
  },
];

const features = [
  {
    icon: <ShieldCheck size={24} />,
    title: "Trusted Parent Company",
    text: "Managing multiple ventures with a professional structure and long-term business vision.",
  },
  {
    icon: <BriefcaseBusiness size={24} />,
    title: "Multiple Business Areas",
    text: "Operating across fragrance, technology, creative services, and business-focused digital solutions.",
  },
  {
    icon: <BadgeCheck size={24} />,
    title: "Quality Focused",
    text: "Every brand is developed with quality, clear presentation, and customer trust in mind.",
  },
  {
    icon: <BarChart3 size={24} />,
    title: "Growth Driven",
    text: "We build businesses with scalable systems, strong branding, and future-focused planning.",
  },
];

const whyChoose = [
  {
    number: "98%",
    title: "Client Satisfaction",
    text: "We focus on service quality, professional communication, and long-term relationships.",
  },
  {
    number: "250+",
    title: "Projects Completed",
    text: "Experience across different business categories, digital solutions, and corporate needs.",
  },
  {
    number: "40+",
    title: "Business Partners",
    text: "A growing network that supports better opportunities, execution, and collaboration.",
  },
  {
    number: "24h",
    title: "Quick Response",
    text: "Professional guidance whenever your business needs support or project direction.",
  },
];

const reviews = [
  {
    name: "Ahmed Khan",
    role: "Managing Director",
    quote:
      "Al Hamdan Enterprises provided a professional and clear business solution. Their team understood our goals and delivered exactly what we needed.",
  },
  {
    name: "Sara Malik",
    role: "Business Owner",
    quote:
      "The communication was smooth, the layout was modern, and the overall experience was very professional.",
  },
  {
    name: "Usman Ali",
    role: "Operations Head",
    quote:
      "Their planning and support helped us improve our operations. We appreciate their honest approach and quality service.",
  },
];

const faqs = [
  {
    question: "What is Al Hamdan Enterprises?",
    answer:
      "Al Hamdan Enterprises is a parent company that manages and grows multiple businesses under one professional identity.",
  },
  {
    question: "Which businesses are currently active?",
    answer:
      "Currently, Al Hamdan Enterprises has two active businesses: Uroojj Fragrance and Digital Services.",
  },
  {
    question: "What is Uroojj Fragrance?",
    answer:
      "Uroojj Fragrance is a perfume and fragrance brand focused on quality scents, premium branding, and elegant customer experience.",
  },
  {
    question: "What does Digital Services include?",
    answer:
      "Digital Services includes website design, development, branding, social media creatives, and online business support.",
  },
];

export default function Home() {
  const [selectedBrand, setSelectedBrand] = useState<BrandCard | null>(null);
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f7f4] text-[#161616]">
      <Header />

      {/* Hero */}
      <section className="relative min-h-screen overflow-hidden bg-black px-6 pb-20 pt-36 text-white md:pt-40">
        <div className="absolute inset-0">
          <Image
            src="/hero-business.jpeg"
            alt="Al Hamdan Enterprises corporate business"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(0,0,0,0.88),rgba(0,0,0,0.52))]" />
          <div className="absolute right-[-180px] top-20 h-[560px] w-[560px] rounded-full bg-white/10 blur-[140px]" />
          <div className="absolute bottom-[-140px] left-[-120px] h-[460px] w-[460px] rounded-full bg-[#e9ff9b]/10 blur-[130px]" />
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-extrabold text-white/90 backdrop-blur-xl">
              <span className="h-2.5 w-2.5 rounded-full bg-[#e9ff9b] shadow-[0_0_0_6px_rgba(233,255,155,0.15)]" />
              Parent Company • Multiple Business Ventures
            </div>

            <h1 className="max-w-5xl text-5xl font-black leading-[0.96] tracking-[-0.06em] md:text-7xl lg:text-8xl">
              Building brands that create real business value.
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/75">
              Al Hamdan Enterprises is a parent company managing multiple
              growing businesses under one trusted name. Our active brands
              include Uroojj Fragrance and Digital Services, each built with
              quality, creativity, and long-term business vision.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#brands"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-black text-black shadow-2xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:bg-[#e9ff9b]"
              >
                Explore Our Brands
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </a>

              <a
                href="https://wa.me/923000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-8 py-4 font-black text-white backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
              >
                Work With Us
                <MessageCircle size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-[34px] border border-white/15 bg-white/10 p-4 shadow-2xl shadow-black/30 backdrop-blur-xl">
              <div className="relative h-[430px] overflow-hidden rounded-[26px] md:h-[520px]">
                <Image
                  src="/hero-business.jpg"
                  alt="Corporate team meeting"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
            </div>

            <div className="absolute bottom-8 left-[-24px] rounded-[24px] bg-white p-5 text-black shadow-2xl shadow-black/25">
              <strong className="block text-4xl font-black">12+</strong>
              <span className="text-sm font-extrabold text-black/55">
                Years Experience
              </span>
            </div>

            <div className="absolute right-[-22px] top-12 rounded-[24px] bg-white p-5 text-black shadow-2xl shadow-black/25">
              <strong className="block text-4xl font-black">250+</strong>
              <span className="text-sm font-extrabold text-black/55">
                Projects Delivered
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-5 rounded-[34px] border border-black/10 bg-white p-5 shadow-xl shadow-black/5 md:grid-cols-3">
          {stats.map((item) => (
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

      {/* About */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid items-center gap-14 md:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute inset-[28px_-18px_-18px_28px] rounded-[28px] border-2 border-black" />
            <div className="relative h-[520px] overflow-hidden rounded-[28px] shadow-2xl shadow-black/10">
              <Image
                src="/about1.jpg"
                alt="Business planning meeting"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-black/50">
              <span className="h-2 w-2 rounded-full bg-black" />
              About Company
            </p>

            <h2 className="max-w-3xl text-4xl font-black leading-[1.05] tracking-[-0.04em] md:text-6xl">
              Built for businesses that value trust, quality, and long-term
              growth.
            </h2>

            <p className="mt-7 text-lg leading-8 text-black/60">
              Al Hamdan Enterprises is a corporate parent company focused on
              dependable business execution, modern brand development, and
              professional growth. We manage active ventures in fragrance and
              digital services with one clear vision: build brands that last.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {features.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[24px] border border-black/10 bg-white p-5 shadow-xl shadow-black/5 transition hover:-translate-y-1 hover:shadow-black/10"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-black text-white">
                    {item.icon}
                  </div>

                  <h3 className="mb-2 font-black">{item.title}</h3>
                  <p className="text-sm leading-6 text-black/55">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brands */}
      <section
        id="brands"
        className="relative overflow-hidden bg-[#f7f7f4] px-6 py-24"
      >
        <div className="absolute left-[-160px] top-20 h-80 w-80 rounded-full bg-black/5 blur-[100px]" />
        <div className="absolute bottom-20 right-[-160px] h-80 w-80 rounded-full bg-black/5 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-black/50">
              <span className="h-2 w-2 rounded-full bg-black" />
              Our Brands
            </p>

            <h2 className="text-4xl font-black leading-[1.05] tracking-[-0.04em] md:text-6xl">
              Two active businesses, one trusted parent company.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-black/60">
              Al Hamdan Enterprises manages and grows businesses in different
              industries with a focus on quality, brand identity, customer
              trust, and long-term success.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {brandCards.map((brand) => (
              <motion.button
                key={brand.id}
                onClick={() => setSelectedBrand(brand)}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="group relative min-h-[620px] overflow-hidden rounded-[34px] border border-black/10 text-left shadow-2xl shadow-black/10 transition duration-500 hover:-translate-y-3 hover:shadow-black/20"
              >
                <Image
                  src={brand.image}
                  alt={brand.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10" />

                <div className="absolute inset-x-0 bottom-0 p-8 text-white md:p-10">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-[22px] bg-white text-black shadow-xl shadow-black/20">
                    {brand.id === 1 ? <Sparkles size={30} /> : <Code2 size={30} />}
                  </div>

                  <p className="mb-3 text-xs font-black uppercase tracking-[0.25em] text-white/60">
                    {brand.category}
                  </p>

                  <h3 className="text-4xl font-black leading-none tracking-[-0.04em] md:text-5xl">
                    {brand.title}
                  </h3>

                  <p className="mt-5 max-w-xl text-base leading-7 text-white/72">
                    {brand.shortText}
                  </p>

                  <span className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-black transition group-hover:bg-[#e9ff9b]">
                    View Details
                    <ExternalLink size={17} />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-4 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-black/50">
            <span className="h-2 w-2 rounded-full bg-black" />
            Why Choose Us
          </p>

          <h2 className="text-4xl font-black leading-[1.05] tracking-[-0.04em] md:text-6xl">
            Professional work, clear process, and measurable results.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-4">
          {whyChoose.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-[28px] border border-black/10 bg-white p-7 shadow-xl shadow-black/5 transition hover:-translate-y-2 hover:shadow-black/10"
            >
              <strong className="block text-5xl font-black tracking-[-0.05em]">
                {item.number}
              </strong>

              <h3 className="mt-5 text-xl font-black">{item.title}</h3>

              <p className="mt-3 text-sm leading-7 text-black/55">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-black/50">
              <span className="h-2 w-2 rounded-full bg-black" />
              Reviews
            </p>

            <h2 className="text-4xl font-black leading-[1.05] tracking-[-0.04em] md:text-6xl">
              What clients say about our work.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((item) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-[30px] border border-black/10 bg-[#f7f7f4] p-8"
              >
                <Quote className="mb-6 text-black" size={34} />

                <p className="text-lg leading-8 text-black/70">
                  “{item.quote}”
                </p>

                <div className="mt-8 flex items-center justify-between border-t border-black/10 pt-5">
                  <div>
                    <h3 className="font-black">{item.name}</h3>
                    <p className="text-sm font-semibold text-black/50">
                      {item.role}
                    </p>
                  </div>

                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={16}
                        className="fill-black text-black"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-14 md:grid-cols-[0.85fr_1.15fr]">
          <div className="md:sticky md:top-32 md:h-fit">
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-black/50">
              <span className="h-2 w-2 rounded-full bg-black" />
              FAQ&apos;s
            </p>

            <h2 className="text-4xl font-black leading-[1.05] tracking-[-0.04em] md:text-6xl">
              Questions about Al Hamdan Enterprises.
            </h2>

            <p className="mt-5 text-lg leading-8 text-black/60">
              Here are some common questions about our parent company, active
              brands, and how people can work with us.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="overflow-hidden rounded-[24px] border border-black/10 bg-white shadow-lg shadow-black/5"
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}
                  className="flex w-full items-center justify-between gap-5 p-6 text-left"
                >
                  <span className="text-lg font-black">{faq.question}</span>

                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-black text-xl font-black text-white">
                    {activeFaq === index ? "−" : "+"}
                  </span>
                </button>

                {activeFaq === index && (
                  <div className="px-6 pb-6">
                    <p className="leading-7 text-black/60">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="relative overflow-hidden bg-black px-6 py-24 text-white">
        <div className="absolute left-[-180px] top-[-120px] h-96 w-96 rounded-full bg-white/10 blur-[120px]" />
        <div className="absolute bottom-[-160px] right-[-180px] h-96 w-96 rounded-full bg-[#e9ff9b]/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-white/50">
              <Building2 size={16} />
              Work With Us
            </p>

            <h2 className="max-w-4xl text-4xl font-black leading-[1.05] tracking-[-0.04em] md:text-6xl">
              Let’s discuss your next business move.
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/60">
              Send your inquiry and our team will contact you with the right
              business solution for your brand, project, or partnership.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-black text-black transition hover:-translate-y-1 hover:bg-[#e9ff9b]"
          >
            Contact Us
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <Footer />

      {/* Brand Popup Modal */}
      <AnimatePresence>
        {selectedBrand && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-5 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedBrand(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 40 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-[32px] bg-white text-black shadow-2xl shadow-black/30"
            >
              <button
                onClick={() => setSelectedBrand(null)}
                className="absolute right-5 top-5 z-10 rounded-full bg-black/70 p-3 text-white backdrop-blur-xl transition hover:bg-white hover:text-black"
                aria-label="Close popup"
              >
                <X size={20} />
              </button>

              <div className="relative h-80">
                <Image
                  src={selectedBrand.image}
                  alt={selectedBrand.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                <div className="absolute bottom-6 left-6">
                  <p className="mb-2 text-xs font-black uppercase tracking-[0.25em] text-white/65">
                    {selectedBrand.category}
                  </p>
                  <h3 className="text-4xl font-black text-white">
                    {selectedBrand.title}
                  </h3>
                </div>
              </div>

              <div className="p-8">
                <p className="mb-3 text-sm font-black uppercase tracking-[0.25em] text-black/45">
                  Brand Preview
                </p>

                <h3 className="text-4xl font-black">
                  {selectedBrand.modalTitle}
                </h3>

                <p className="mt-5 text-base leading-8 text-black/60">
                  {selectedBrand.modalDescription}
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href={selectedBrand.url}
                    target={
                      selectedBrand.url.startsWith("http") ? "_blank" : "_self"
                    }
                    rel={
                      selectedBrand.url.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="inline-flex items-center gap-2 rounded-full bg-black px-7 py-4 font-black text-white transition hover:-translate-y-1 hover:bg-[#233136]"
                  >
                    Visit Brand
                    <ExternalLink size={18} />
                  </a>

                  <button
                    onClick={() => setSelectedBrand(null)}
                    className="rounded-full border border-black/10 bg-black/[0.04] px-7 py-4 font-black text-black transition hover:bg-black hover:text-white"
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