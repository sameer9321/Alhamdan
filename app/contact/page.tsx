"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  UserRound,
  Zap,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

const contactDetails = [
  {
    icon: <Mail size={22} />,
    title: "Email Address",
    value: "info@alhamdanenterprises.com",
  },
  {
    icon: <Phone size={22} />,
    title: "Phone Number",
    value: "+92 300 0000000",
  },
  {
    icon: <MapPin size={22} />,
    title: "Office Location",
    value: "Karachi, Pakistan",
  },
];

const inquiryTypes = [
  "General Inquiry",
  "Uroojj Fragrance",
  "Digital Services",
  "Partnership",
  "Support Request",
];

export default function ContactPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f7f4] text-[#151515]">
      <Header />

      {/* Hero - Image + Text Only */}
      <section className="relative min-h-screen overflow-hidden bg-black px-6 pb-24 pt-40 text-white md:pt-48">
        <div className="absolute inset-0">
          <Image
            src="/about1.jpg"
            alt="Contact Al Hamdan Enterprises"
            fill
            priority
            className="object-cover"
          />

          <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(0,0,0,0.92),rgba(0,0,0,0.68),rgba(0,0,0,0.28))]" />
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
              Contact Al Hamdan Enterprises
            </div>

            <h1 className="text-5xl font-black leading-[0.92] tracking-[-0.075em] md:text-7xl lg:text-8xl">
              Let’s discuss your business inquiry.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/72">
              Contact Al Hamdan Enterprises for business inquiries, Uroojj
              Fragrance information, Digital Services projects, partnerships,
              or general support. Our team will guide you with the right
              direction.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact-form"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-black text-black shadow-2xl shadow-black/25 transition duration-300 hover:-translate-y-1 hover:bg-[#e9ff9b]"
              >
                Send Inquiry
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
                WhatsApp
                <MessageCircle size={18} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Details + Form */}
      <section
        id="contact-form"
        className="mx-auto grid max-w-7xl items-start gap-8 px-6 py-24 lg:grid-cols-[0.85fr_1.15fr]"
      >
        {/* Left Info */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <div className="rounded-[34px] border border-black/10 bg-white p-8 shadow-xl shadow-black/5">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.25em] text-black/45">
              Contact Details
            </p>

            <h2 className="mb-6 text-4xl font-black tracking-[-0.04em]">
              Talk to our business team.
            </h2>

            <p className="mb-8 leading-7 text-black/60">
              Send us your inquiry and we will guide you with the right team,
              brand, service, or partnership direction.
            </p>

            <div className="space-y-5">
              {contactDetails.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 rounded-[24px] border border-black/10 bg-[#f7f7f4] p-5 transition hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-black/5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[18px] bg-black text-white">
                    {item.icon}
                  </div>

                  <div>
                    <h4 className="font-black text-black">{item.title}</h4>
                    <p className="mt-1 text-black/55">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[34px] border border-black/10 bg-black p-8 text-white shadow-xl shadow-black/10">
            <div className="mb-5 flex items-center gap-3">
              <Clock size={28} />
              <h3 className="text-2xl font-black">Working Hours</h3>
            </div>

            <div className="space-y-4 text-white/62">
              <div className="flex justify-between border-b border-white/10 pb-3">
                <span>Monday - Friday</span>
                <span className="font-semibold text-white">9AM - 6PM</span>
              </div>

              <div className="flex justify-between border-b border-white/10 pb-3">
                <span>Saturday</span>
                <span className="font-semibold text-white">10AM - 3PM</span>
              </div>

              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="font-semibold text-white">Closed</span>
              </div>
            </div>
          </div>

          <div className="rounded-[34px] border border-black/10 bg-[#e9ff9b] p-8 text-black shadow-xl shadow-black/5">
            <MessageCircle className="mb-4" size={34} />
            <h3 className="mb-3 text-2xl font-black">Need quick help?</h3>
            <p className="leading-7 text-black/65">
              For quick business communication, contact us on WhatsApp and our
              team will respond as soon as possible.
            </p>

            <a
              href="https://wa.me/923000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 font-black text-white transition hover:-translate-y-1"
            >
              Chat on WhatsApp
              <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="self-start rounded-[38px] border border-black/10 bg-white p-6 shadow-2xl shadow-black/8 md:p-10"
        >
          <div className="mb-8">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.25em] text-black/45">
              Send Message
            </p>

            <h2 className="text-5xl font-black tracking-[-0.05em]">
              Start your inquiry.
            </h2>

            <p className="mt-4 leading-7 text-black/58">
              Fill the form below and our team will get back to you with the
              right business support.
            </p>
          </div>

          <form className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-bold text-black/60">
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    size={19}
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-black/35"
                  />

                  <input
                    type="text"
                    placeholder="Your full name"
                    className="w-full rounded-[20px] border border-black/10 bg-[#f7f7f4] px-5 py-4 pl-12 text-black outline-none transition placeholder:text-black/30 focus:border-black/40 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-black/60">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-black/35"
                  />

                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full rounded-[20px] border border-black/10 bg-[#f7f7f4] px-5 py-4 pl-12 text-black outline-none transition placeholder:text-black/30 focus:border-black/40 focus:bg-white"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-bold text-black/60">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    size={19}
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-black/35"
                  />

                  <input
                    type="text"
                    placeholder="Your phone number"
                    className="w-full rounded-[20px] border border-black/10 bg-[#f7f7f4] px-5 py-4 pl-12 text-black outline-none transition placeholder:text-black/30 focus:border-black/40 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-black/60">
                  Inquiry Type
                </label>

                <select className="w-full rounded-[20px] border border-black/10 bg-[#f7f7f4] px-5 py-4 text-black/70 outline-none transition focus:border-black/40 focus:bg-white">
                  {inquiryTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-black/60">
                Subject
              </label>

              <input
                type="text"
                placeholder="How can we help?"
                className="w-full rounded-[20px] border border-black/10 bg-[#f7f7f4] px-5 py-4 text-black outline-none transition placeholder:text-black/30 focus:border-black/40 focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-black/60">
                Message
              </label>

              <textarea
                rows={5}
                placeholder="Tell us about your inquiry..."
                className="w-full resize-none rounded-[20px] border border-black/10 bg-[#f7f7f4] px-5 py-4 text-black outline-none transition placeholder:text-black/30 focus:border-black/40 focus:bg-white"
              />
            </div>

            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-black px-8 py-4 font-black text-white shadow-xl shadow-black/10 transition duration-300 hover:-translate-y-1 hover:bg-[#233136]"
            >
              Send Inquiry
              <Send
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </button>
          </form>
        </motion.div>
      </section>

      {/* Trust Strip */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-5 rounded-[38px] border border-black/10 bg-white p-8 shadow-xl shadow-black/5 md:grid-cols-3">
          <div className="flex gap-4">
            <Zap className="shrink-0 text-black" size={32} />
            <div>
              <h3 className="mb-2 text-xl font-black">Quick Response</h3>
              <p className="leading-7 text-black/55">
                We review your inquiry and respond with the right direction.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <ShieldCheck className="shrink-0 text-black" size={32} />
            <div>
              <h3 className="mb-2 text-xl font-black">Reliable Guidance</h3>
              <p className="leading-7 text-black/55">
                Clear support for business, fragrance, digital, and partnership
                inquiries.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <BadgeCheck className="shrink-0 text-black" size={32} />
            <div>
              <h3 className="mb-2 text-xl font-black">Professional Support</h3>
              <p className="leading-7 text-black/55">
                We guide every inquiry with quality, clarity, and proper
                communication.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[42px] bg-black p-8 text-white shadow-2xl shadow-black/20 md:p-14">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-white/50">
                <MessageCircle size={16} />
                Let’s Discuss Your Inquiry
              </div>

              <h2 className="max-w-3xl text-4xl font-black leading-[1.02] tracking-[-0.05em] md:text-6xl">
                Ready to connect with Al Hamdan Enterprises?
              </h2>

              <p className="mt-5 max-w-xl text-lg leading-8 text-white/60">
                Send your details and our team will guide you with a clear
                response.
              </p>
            </div>

            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 font-black text-black transition hover:-translate-y-1 hover:bg-[#e9ff9b]"
            >
              Back Home
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}