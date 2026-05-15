"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useRef, useState } from "react";

export default function Footer() {
  const footerRef = useRef(null);

  const [move, setMove] = useState({
    x: 0,
    y: 0,
  });

  const handleMouseMove = (event) => {
    const rect = footerRef.current?.getBoundingClientRect();

    if (!rect) return;

    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 24;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 24;

    setMove({ x, y });
  };

  return (
    <footer
      ref={footerRef}
      onMouseMove={handleMouseMove}
      className="relative isolate min-h-[760px] overflow-hidden bg-[#07120d] px-5 py-16 text-white md:py-20"
    >
      <div
        className="absolute inset-[-70px] -z-30 bg-[linear-gradient(120deg,rgba(7,11,18,0.9),rgba(7,11,18,0.62)),url('/footer-bg.jpg')] bg-cover bg-center opacity-100 transition-transform duration-200"
        style={{
          transform: `translate3d(${move.x}px, ${move.y}px, 0) scale(1.08)`,
        }}
      />

      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_28%),radial-gradient(circle_at_80%_8%,rgba(233,255,155,0.13),transparent_26%),linear-gradient(180deg,rgba(0,0,0,0.08),rgba(0,0,0,0.48))]" />

      <div className="absolute left-0 top-0 -z-10 h-full w-36 rounded-r-[40px] bg-gradient-to-r from-white/10 to-transparent backdrop-blur-xl" />
      <div className="absolute right-0 top-0 -z-10 h-full w-36 rounded-l-[40px] bg-gradient-to-l from-white/10 to-transparent backdrop-blur-xl" />
      <div className="absolute left-0 right-0 top-0 -z-10 h-32 rounded-b-[40px] bg-gradient-to-b from-white/10 to-transparent backdrop-blur-xl" />
      <div className="absolute bottom-0 left-0 right-0 -z-10 h-32 rounded-t-[40px] bg-gradient-to-t from-white/10 to-transparent backdrop-blur-xl" />

      <div className="relative mx-auto flex min-h-[650px] max-w-7xl flex-col justify-between">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div>
            <h2 className="max-w-3xl text-5xl font-black leading-[1.02] tracking-[-0.06em] text-white md:text-7xl">
              Let’s build reliable business growth together.
            </h2>

            <div className="mt-9 flex items-center gap-2">
              <a
                href="https://wa.me/923000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-14 items-center gap-3 rounded-2xl border border-white/15 bg-[#233136] px-6 text-sm font-black uppercase tracking-wide text-white shadow-2xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:brightness-110"
              >
                <MessageCircle size={19} className="text-[#e9ff9b]" />
                Work With Us
              </a>

              <Link
                href="/contact"
                className="grid h-14 w-14 place-items-center rounded-2xl border border-white/15 bg-[#e9ff9b] text-[#1d2b2f] shadow-2xl shadow-black/20 transition duration-300 hover:-translate-y-1"
                aria-label="Go to contact"
              >
                <ArrowUpRight size={24} />
              </Link>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            <div className="border-l border-white/15 pl-6">
              <h4 className="mb-5 text-xs font-black uppercase tracking-wider text-white/70">
                Navigate
              </h4>

              <ul className="space-y-3 text-base font-bold text-white/85">
                <li>
                  <Link href="/" className="hover:text-[#e9ff9b]">
                    Home
                  </Link>
                </li>

                <li>
                  <Link href="/about" className="hover:text-[#e9ff9b]">
                    About
                  </Link>
                </li>

                <li>
                  <Link href="/contact" className="hover:text-[#e9ff9b]">
                    Contact us
                  </Link>
                </li>
              </ul>
            </div>

            <div className="border-l border-white/15 pl-6">
              <h4 className="mb-5 text-xs font-black uppercase tracking-wider text-white/70">
                Brands
              </h4>

              <ul className="space-y-3 text-base font-bold text-white/85">
                <li>
                  <a
                    href="https://uroojj.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#e9ff9b]"
                  >
                    Uroojj Fragrance
                  </a>
                </li>

                <li>
                  <Link href="/brands" className="hover:text-[#e9ff9b]">
                    Digital Services
                  </Link>
                </li>

                <li>
                  <Link href="/contact" className="hover:text-[#e9ff9b]">
                    Partnership
                  </Link>
                </li>
              </ul>
            </div>

            <div className="border-l border-white/15 pl-6">
              <h4 className="mb-5 text-xs font-black uppercase tracking-wider text-white/70">
                Contact
              </h4>

              <ul className="space-y-4 text-sm font-bold text-white/85">
                <li className="flex gap-3">
                  <MapPin size={18} className="mt-0.5 shrink-0" />
                  <span>Karachi, Pakistan</span>
                </li>

                <li className="flex gap-3">
                  <Phone size={18} className="mt-0.5 shrink-0" />
                  <span>+92 300 0000000</span>
                </li>

                <li className="flex gap-3">
                  <Mail size={18} className="mt-0.5 shrink-0" />
                  <span>info@alhamdanenterprises.com</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div>
          <div className="mt-24 flex flex-wrap gap-x-4 text-[18vw] font-black leading-[0.78] tracking-[-0.09em] text-white drop-shadow-2xl md:text-[13vw]">
            <span>Al</span>
            <span>Hamdan</span>
          </div>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-8">
            <h3 className="text-[13vw] font-black uppercase leading-[0.78] tracking-[-0.09em] text-white md:text-[8vw]">
              Enterprises
            </h3>

            <div className="flex items-center gap-3 pb-2">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-xl transition hover:bg-white hover:text-black"
                aria-label="Instagram"
              >
                <span className="text-xs font-black">IG</span>
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-xl transition hover:bg-white hover:text-black"
                aria-label="Facebook"
              >
                <span className="text-sm font-black">f</span>
              </a>

              <a
                href="https://wa.me/923000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-xl transition hover:bg-white hover:text-black"
                aria-label="WhatsApp"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-sm font-extrabold uppercase tracking-wide text-white/75 md:flex-row md:items-center">
            <p>© 2026 Al Hamdan Enterprises. All rights reserved.</p>
            <p>Parent Company • Uroojj Fragrance • Digital Services</p>
          </div>
        </div>
      </div>
    </footer>
  );
}