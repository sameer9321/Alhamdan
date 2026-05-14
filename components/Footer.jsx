import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
  Globe2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black px-6 pt-20 text-white">
      {/* Luxury Background */}
      <div className="absolute left-[-160px] top-10 h-96 w-96 rounded-full bg-white/10 blur-[140px]" />
      <div className="absolute right-[-160px] bottom-10 h-96 w-96 rounded-full bg-white/5 blur-[140px]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:80px_80px] opacity-20" />

      <div className="relative mx-auto grid max-w-7xl gap-12 pb-14 md:grid-cols-[1.25fr_0.75fr_1fr]">
        {/* Brand */}
        <div>
          <Link href="/" className="mb-6 flex items-center gap-4">
            <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white p-2 shadow-2xl shadow-white/10">
              <Image
                src="/logo.png"
                alt="Al Hamdan Enterprize Logo"
                fill
                className="object-contain p-2"
              />
            </div>

            <div>
              <h2 className="text-3xl font-black uppercase tracking-tight text-white">
                Al Hamdan
              </h2>
              <p className="-mt-1 text-xs font-semibold uppercase tracking-[0.34em] text-white/50">
                Enterprize
              </p>
            </div>
          </Link>

          <p className="max-w-md text-base leading-8 text-white/55">
            Al Hamdan Enterprize creates premium business websites with clean
            design, smooth performance, responsive layouts, and a professional
            user experience built for serious brands.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white/70">
              <Sparkles size={16} />
              Premium UI
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white/70">
              <ShieldCheck size={16} />
              Reliable Build
            </div>
          </div>

          <Link
            href="/contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-full border border-white bg-white px-6 py-3 font-black text-black shadow-2xl shadow-white/10 transition duration-300 hover:-translate-y-1 hover:bg-transparent hover:text-white"
          >
            Start Your Project
            <ArrowUpRight
              size={18}
              className="transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-6 text-xl font-black text-white">Quick Links</h3>

          <div className="flex flex-col gap-3 text-white/55">
            <Link
              href="/"
              className="rounded-xl px-0 py-1 transition hover:translate-x-1 hover:text-white"
            >
              Home
            </Link>

            <Link
              href="/about"
              className="rounded-xl px-0 py-1 transition hover:translate-x-1 hover:text-white"
            >
              About
            </Link>

            <Link
              href="/contact"
              className="rounded-xl px-0 py-1 transition hover:translate-x-1 hover:text-white"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="mb-6 text-xl font-black text-white">Contact Info</h3>

          <div className="space-y-5 text-white/55">
            <div className="group flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-white/25 hover:bg-white/[0.07]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-black">
                <Mail size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Email</h4>
                <span>info@alhamdanenterprize.com</span>
              </div>
            </div>

            <div className="group flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-white/25 hover:bg-white/[0.07]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-black">
                <Phone size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Phone</h4>
                <span>+92 300 0000000</span>
              </div>
            </div>

            <div className="group flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-white/25 hover:bg-white/[0.07]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-black">
                <MapPin size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Location</h4>
                <span>Karachi, Pakistan</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-center text-sm text-white/45 md:flex-row">
        <p>© 2026 Al Hamdan Enterprize. All rights reserved.</p>

        <div className="flex items-center gap-2">
          <Globe2 size={16} />
          <p>Designed with premium enterprise quality.</p>
        </div>
      </div>
    </footer>
  );
}