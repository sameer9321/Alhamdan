"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  CheckCircle2,
  Code2,
  Gem,
  Globe2,
  Layers3,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

const stats = [
  {
    number: "120+",
    label: "Projects",
  },
  {
    number: "98%",
    label: "Success Rate",
  },
  {
    number: "24/7",
    label: "Support",
  },
];

const foundation = [
  {
    icon: <Target size={28} />,
    title: "Our Mission",
    text: "To help businesses build a professional digital presence that creates trust, explains services clearly, and attracts better clients.",
  },
  {
    icon: <Rocket size={28} />,
    title: "Our Vision",
    text: "To become a trusted digital partner for companies that want modern design, fast websites, and long-term online growth.",
  },
  {
    icon: <Gem size={28} />,
    title: "Our Values",
    text: "Clean design, honest communication, fast delivery, responsive layouts, and support that helps your business move forward.",
  },
];

const services = [
  {
    icon: <Layers3 size={26} />,
    title: "Premium UI Design",
    text: "We create clean, modern, and attractive layouts that make your brand look professional.",
  },
  {
    icon: <Code2 size={26} />,
    title: "Next.js Development",
    text: "Fast, responsive, and scalable websites built with modern frontend technologies.",
  },
  {
    icon: <ShieldCheck size={26} />,
    title: "Reliable Structure",
    text: "We focus on performance, security, clean code, and smooth user experience.",
  },
  {
    icon: <Globe2 size={26} />,
    title: "Online Growth",
    text: "We design websites that help visitors understand your business and contact you easily.",
  },
];

const process = [
  {
    step: "01",
    title: "Research & Planning",
    text: "We understand your business, audience, services, and website goals before starting the design.",
  },
  {
    step: "02",
    title: "Design & Development",
    text: "We create a modern layout, responsive sections, clean UI, and fast website experience.",
  },
  {
    step: "03",
    title: "Testing & Launch",
    text: "We test responsiveness, performance, layout quality, and then prepare your website for launch.",
  },
  {
    step: "04",
    title: "Support & Growth",
    text: "After launch, we provide support, updates, and improvements to help your business grow.",
  },
];

export default function AboutPage() {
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
            About Al Hamdan Enterprize
          </div>

          <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">
            We build digital foundations for growing companies.
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-white/60">
            Al Hamdan Enterprize helps businesses create a strong online
            presence with modern websites, clean design, fast performance, and
            professional user experience.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full border border-white bg-white px-8 py-4 font-black text-black shadow-2xl shadow-white/10 transition duration-300 hover:-translate-y-1 hover:bg-transparent hover:text-white"
            >
              Work With Us
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/"
              className="rounded-full border border-white/15 bg-white/[0.04] px-8 py-4 font-black text-white backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
            >
              Back Home
            </Link>
          </div>

          <div className="mt-12 grid max-w-xl grid-cols-3 gap-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-xl transition hover:border-white/25 hover:bg-white/[0.08]"
              >
                <h3 className="text-3xl font-black text-white">
                  {item.number}
                </h3>
                <p className="mt-1 text-sm text-white/45">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 35 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-5 rounded-[2.5rem] bg-white/10 blur-3xl" />

          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.06] p-4 shadow-2xl shadow-white/5 backdrop-blur-xl">
            <div className="relative h-[540px] overflow-hidden rounded-[2rem]">
              <Image
                src="/about.jpg"
                alt="Al Hamdan Enterprize team working"
                fill
                className="object-cover grayscale"
                priority
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />

              <div className="absolute left-6 right-6 top-6 rounded-3xl border border-white/10 bg-black/40 p-5 backdrop-blur-xl">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-white/55">Company Quality</p>
                    <h3 className="mt-1 text-2xl font-black">
                      Built for serious businesses
                    </h3>
                  </div>

                  <span className="rounded-full border border-white/15 bg-white px-4 py-2 text-sm font-black text-black">
                    Active
                  </span>
                </div>
              </div>

              <div className="absolute bottom-6 left-6 right-6 grid gap-4 sm:grid-cols-3">
                {[
                  {
                    title: "Strategy",
                    value: "95%",
                  },
                  {
                    title: "Design",
                    value: "98%",
                  },
                  {
                    title: "Speed",
                    value: "99%",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-3xl border border-white/10 bg-black/65 p-5 backdrop-blur-xl"
                  >
                    <p className="text-sm text-white/45">{item.title}</p>
                    <h4 className="mt-2 text-3xl font-black text-white">
                      {item.value}
                    </h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Company Intro */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-[2.5rem] border border-white/10 bg-white/[0.05] p-8 backdrop-blur-xl md:p-12"
        >
          <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="mb-4 text-sm font-black uppercase tracking-[0.3em] text-white/45">
                Who We Are
              </p>

              <h2 className="text-4xl font-black leading-tight md:text-5xl">
                A digital team focused on clean design and business growth.
              </h2>
            </div>

            <div>
              <p className="text-lg leading-8 text-white/60">
                We create websites that look premium, load fast, and explain
                your business clearly. Our goal is simple: make your company
                look professional online and help visitors take action.
              </p>

              <p className="mt-5 text-lg leading-8 text-white/60">
                From layout planning to responsive design, we focus on every
                detail that makes a website feel trusted, modern, and ready for
                real business.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Capabilities */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.3em] text-white/45">
            Our Capabilities
          </p>

          <h2 className="text-4xl font-black md:text-5xl">
            What we bring to your business
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-white/55">
            We combine design, development, strategy, and optimization to build
            websites that feel premium and perform smoothly.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {services.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-white/30 hover:bg-white/[0.08]"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-black">
                {item.icon}
              </div>

              <h3 className="mb-3 text-xl font-black text-white">
                {item.title}
              </h3>

              <p className="text-sm leading-7 text-white/45">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.3em] text-white/45">
            Our Foundation
          </p>

          <h2 className="text-4xl font-black md:text-5xl">
            What makes us different
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-white/55">
            We keep the process simple, professional, and focused on the result
            your business needs.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {foundation.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.05] p-8 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-white/30 hover:bg-white/[0.08]"
            >
              <div className="absolute right-[-70px] top-[-70px] h-48 w-48 rounded-full bg-white/10 blur-3xl transition group-hover:bg-white/15" />

              <div className="relative">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-black">
                  {item.icon}
                </div>

                <p className="mb-3 text-sm font-black text-white/45">
                  0{index + 1}
                </p>

                <h3 className="mb-4 text-2xl font-black text-white">
                  {item.title}
                </h3>

                <p className="leading-7 text-white/55">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-12 rounded-[2.5rem] border border-white/10 bg-white/[0.05] p-8 backdrop-blur-xl md:grid-cols-[0.9fr_1.1fr] md:p-12">
          <div>
            <p className="mb-4 text-sm font-black uppercase tracking-[0.3em] text-white/45">
              Our Process
            </p>

            <h2 className="text-4xl font-black leading-tight md:text-5xl">
              Simple process. Professional result.
            </h2>

            <p className="mt-6 text-lg leading-8 text-white/60">
              We follow a clear process so every website looks professional,
              works smoothly, and matches the business goal.
            </p>

            <div className="mt-8 rounded-3xl border border-white/10 bg-black/45 p-6">
              <div className="mb-3 flex items-center gap-3 text-white">
                <BadgeCheck />
                <h4 className="text-xl font-black">Quality Focused</h4>
              </div>

              <p className="leading-7 text-white/55">
                Every section is planned with strong spacing, clear content,
                responsive design, and premium visual quality.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {process.map((item) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="group rounded-3xl border border-white/10 bg-black/60 p-6 transition duration-300 hover:border-white/30 hover:bg-white/[0.06]"
              >
                <div className="flex gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-xl font-black text-black">
                    {item.step}
                  </div>

                  <div>
                    <h4 className="mb-2 text-xl font-black text-white">
                      {item.title}
                    </h4>

                    <p className="leading-7 text-white/55">{item.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl transition hover:border-white/30 hover:bg-white/[0.08]">
            <Users className="mb-5 text-white" size={34} />
            <h3 className="mb-3 text-2xl font-black">Client Focused</h3>
            <p className="leading-7 text-white/55">
              We design with your business goal, target audience, and service
              presentation in mind.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl transition hover:border-white/30 hover:bg-white/[0.08]">
            <BarChart3 className="mb-5 text-white" size={34} />
            <h3 className="mb-3 text-2xl font-black">Growth Ready</h3>
            <p className="leading-7 text-white/55">
              Our layouts are built to explain your services clearly and convert
              visitors into leads.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl transition hover:border-white/30 hover:bg-white/[0.08]">
            <CheckCircle2 className="mb-5 text-white" size={34} />
            <h3 className="mb-3 text-2xl font-black">Professional Result</h3>
            <p className="leading-7 text-white/55">
              From design to development, we focus on premium quality and clean
              user experience.
            </p>
          </div>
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
                <Zap size={16} />
                Let’s Build Something Better
              </div>

              <h2 className="max-w-2xl text-4xl font-black leading-tight md:text-5xl">
                Ready to build a professional website?
              </h2>

              <p className="mt-4 max-w-xl text-lg font-semibold text-black/65">
                Contact Al Hamdan Enterprize today and let’s create a strong
                digital presence for your business.
              </p>
            </div>

            <Link
              href="/contact"
              className="rounded-full border border-black bg-black px-8 py-4 font-black text-white transition duration-300 hover:-translate-y-1 hover:bg-transparent hover:text-black"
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