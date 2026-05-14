"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  HelpCircle,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  UserRound,
  Zap,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

const contactStats = [
  {
    number: "24h",
    label: "Quick Response",
  },
  {
    number: "100%",
    label: "Professional",
  },
  {
    number: "Free",
    label: "Consultation",
  },
];

const contactDetails = [
  {
    icon: <Mail size={22} />,
    title: "Email Address",
    value: "info@alhamdanenterprize.com",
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

const steps = [
  {
    step: "01",
    title: "Share Your Idea",
    text: "Tell us about your business, goals, and website requirements.",
  },
  {
    step: "02",
    title: "Get Project Plan",
    text: "We prepare a clear plan with layout, structure, and development direction.",
  },
  {
    step: "03",
    title: "Build Your Website",
    text: "Our team designs and develops a professional website for your business.",
  },
];

const faqs = [
  {
    question: "How fast can you start?",
    answer:
      "We can start after understanding your requirements, content, business goals, and preferred design style.",
  },
  {
    question: "Do you make responsive websites?",
    answer:
      "Yes, every website is designed for desktop, tablet, and mobile screens.",
  },
  {
    question: "Can you redesign an old website?",
    answer:
      "Yes, we can improve layout, design, performance, content structure, and user experience.",
  },
  {
    question: "Do you provide support?",
    answer:
      "Yes, we provide support for updates, improvements, website changes, and future enhancements.",
  },
];

export default function ContactPage() {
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
            Contact Al Hamdan Enterprize
          </div>

          <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">
            Let’s build your next business website.
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-white/60">
            Have a project in mind? Send us your details and Al Hamdan
            Enterprize will guide you with the best website solution for your
            business.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#contact-form"
              className="group inline-flex items-center gap-2 rounded-full border border-white bg-white px-8 py-4 font-black text-black shadow-2xl shadow-white/10 transition duration-300 hover:-translate-y-1 hover:bg-transparent hover:text-white"
            >
              Send Message
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </a>

            <Link
              href="/about"
              className="rounded-full border border-white/15 bg-white/[0.04] px-8 py-4 font-black text-white backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
            >
              Learn About Us
            </Link>
          </div>

          <div className="mt-12 grid max-w-xl grid-cols-3 gap-4">
            {contactStats.map((item) => (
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

        {/* Right Premium Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 35 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-5 rounded-[2.5rem] bg-white/10 blur-3xl" />

          <div className="relative rounded-[2.5rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-white/5 backdrop-blur-xl">
            <div className="rounded-[2rem] bg-black/70 p-7">
              <div className="mb-8 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-white/45">Project Inquiry</p>
                  <h3 className="mt-2 text-3xl font-black">Start Today</h3>
                </div>

                <div className="rounded-full border border-white/15 bg-white px-4 py-2 text-sm font-black text-black">
                  Online
                </div>
              </div>

              <div className="space-y-4">
                {steps.map((item, index) => (
                  <div
                    key={item.step}
                    className={`rounded-3xl border p-5 transition duration-300 ${index === 2
                        ? "border-white bg-white text-black"
                        : "border-white/10 bg-white/[0.04] text-white hover:border-white/25"
                      }`}
                  >
                    <p
                      className={`text-sm font-bold ${index === 2 ? "text-black/55" : "text-white/45"
                        }`}
                    >
                      Step {item.step}
                    </p>

                    <h4 className="mt-1 text-xl font-black">{item.title}</h4>

                    <p
                      className={`mt-2 text-sm leading-6 ${index === 2 ? "text-black/65" : "text-white/45"
                        }`}
                    >
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                <div className="mb-3 flex items-center gap-3 text-white">
                  <BadgeCheck size={22} />
                  <h4 className="font-black">Premium Website Guidance</h4>
                </div>

                <p className="text-sm leading-6 text-white/55">
                  We help companies create premium websites that improve trust,
                  presentation, and customer response.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Contact Details + Form */}
      <section
        id="contact-form"
        className="mx-auto grid max-w-7xl gap-8 px-6 pb-24 md:grid-cols-[0.85fr_1.15fr]"
      >
        {/* Left Info */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-8 backdrop-blur-xl">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.3em] text-white/45">
              Contact Details
            </p>

            <h2 className="mb-6 text-3xl font-black">
              Talk to our business team.
            </h2>

            <p className="mb-8 leading-7 text-white/55">
              Send us your project details and we will guide you with the right
              website structure, design style, and development plan.
            </p>

            <div className="space-y-5">
              {contactDetails.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 rounded-3xl border border-white/10 bg-black/60 p-5 transition hover:border-white/30 hover:bg-white/[0.06]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-black">
                    {item.icon}
                  </div>

                  <div>
                    <h4 className="font-black text-white">{item.title}</h4>
                    <p className="mt-1 text-white/45">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl">
            <div className="mb-5 flex items-center gap-3 text-white">
              <Clock size={28} />
              <h3 className="text-2xl font-black">Working Hours</h3>
            </div>

            <div className="space-y-4 text-white/55">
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

          <div className="rounded-[2rem] border border-white/10 bg-white p-8 text-black">
            <MessageCircle className="mb-4 text-black" size={32} />
            <h3 className="mb-3 text-2xl font-black">Need quick help?</h3>
            <p className="leading-7 text-black/65">
              Send us your business details and we will recommend the best page
              structure, design direction, and website plan.
            </p>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-[2.5rem] border border-white/10 bg-white/[0.05] p-6 shadow-2xl shadow-white/5 backdrop-blur-xl md:p-10"
        >
          <div className="mb-8">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.3em] text-white/45">
              Send Message
            </p>

            <h2 className="text-4xl font-black">Start your project</h2>

            <p className="mt-4 leading-7 text-white/55">
              Fill the form below and we will get back to you as soon as
              possible.
            </p>
          </div>

          <form className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-white/60">
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    size={19}
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-white/35"
                  />

                  <input
                    type="text"
                    placeholder="Your full name"
                    className="w-full rounded-2xl border border-white/10 bg-black/70 px-5 py-4 pl-12 text-white outline-none transition placeholder:text-white/30 focus:border-white/40 focus:bg-black"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-white/60">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-white/35"
                  />

                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full rounded-2xl border border-white/10 bg-black/70 px-5 py-4 pl-12 text-white outline-none transition placeholder:text-white/30 focus:border-white/40 focus:bg-black"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-white/60">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    size={19}
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-white/35"
                  />

                  <input
                    type="text"
                    placeholder="Your phone number"
                    className="w-full rounded-2xl border border-white/10 bg-black/70 px-5 py-4 pl-12 text-white outline-none transition placeholder:text-white/30 focus:border-white/40 focus:bg-black"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-white/60">
                  Project Type
                </label>

                <select className="w-full rounded-2xl border border-white/10 bg-black/70 px-5 py-4 text-white/70 outline-none transition focus:border-white/40 focus:bg-black">
                  <option>Enterprise Website</option>
                  <option>Business Website</option>
                  <option>Portfolio Website</option>
                  <option>Custom Website</option>
                  <option>Website Redesign</option>
                  <option>Landing Page</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-white/60">
                Subject
              </label>

              <input
                type="text"
                placeholder="Project discussion"
                className="w-full rounded-2xl border border-white/10 bg-black/70 px-5 py-4 text-white outline-none transition placeholder:text-white/30 focus:border-white/40 focus:bg-black"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-white/60">
                Message
              </label>

              <textarea
                rows={6}
                placeholder="Tell us about your project..."
                className="w-full resize-none rounded-2xl border border-white/10 bg-black/70 px-5 py-4 text-white outline-none transition placeholder:text-white/30 focus:border-white/40 focus:bg-black"
              />
            </div>

            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-2 rounded-full border border-white bg-white px-8 py-4 font-black text-black shadow-2xl shadow-white/10 transition duration-300 hover:-translate-y-1 hover:bg-transparent hover:text-white"
            >
              Send Message
              <Send
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </button>
          </form>
        </motion.div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.3em] text-white/45">
            Quick Questions
          </p>

          <h2 className="text-4xl font-black md:text-5xl">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-white/55">
            Here are a few common questions clients ask before starting their
            website project.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {faqs.map((faq) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition hover:border-white/30 hover:bg-white/[0.08]"
            >
              <div className="mb-3 flex items-center gap-3">
                <HelpCircle className="text-white" size={24} />
                <h3 className="text-xl font-black text-white">
                  {faq.question}
                </h3>
              </div>

              <p className="leading-7 text-white/55">{faq.answer}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust Strip */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-5 rounded-[2.5rem] border border-white/10 bg-white/[0.05] p-8 backdrop-blur-xl md:grid-cols-3">
          <div className="flex gap-4">
            <Zap className="shrink-0 text-white" size={32} />
            <div>
              <h3 className="mb-2 text-xl font-black">Fast Delivery</h3>
              <p className="leading-7 text-white/45">
                Clean process with professional website execution.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <ShieldCheck className="shrink-0 text-white" size={32} />
            <div>
              <h3 className="mb-2 text-xl font-black">Reliable Quality</h3>
              <p className="leading-7 text-white/45">
                Strong structure, clean UI, and responsive pages.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <BadgeCheck className="shrink-0 text-white" size={32} />
            <div>
              <h3 className="mb-2 text-xl font-black">Clear Guidance</h3>
              <p className="leading-7 text-white/45">
                We guide you with design, pages, content, and launch.
              </p>
            </div>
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
                <MessageCircle size={16} />
                Let’s Discuss Your Project
              </div>

              <h2 className="max-w-2xl text-4xl font-black leading-tight md:text-5xl">
                Ready to discuss your project?
              </h2>

              <p className="mt-4 max-w-xl text-lg font-semibold text-black/65">
                Send your details and Al Hamdan Enterprize will guide you with a
                clear website plan.
              </p>
            </div>

            <Link
              href="/"
              className="rounded-full border border-black bg-black px-8 py-4 font-black text-white transition duration-300 hover:-translate-y-1 hover:bg-transparent hover:text-black"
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