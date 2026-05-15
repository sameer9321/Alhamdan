"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X, ArrowUpRight, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Our Brands", href: "/brands" },
    { name: "Contact us", href: "/contact" },,
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled ? "py-4" : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5">
        {/* Logo */}
        <Link
          href="/"
          className={`group relative flex items-center rounded-2xl transition-all duration-500 ${
            scrolled
              ? "border border-white/25 bg-white/75 p-2 shadow-2xl shadow-black/10 backdrop-blur-2xl"
              : "border border-transparent bg-transparent p-0"
          }`}
        >
          <div className="relative h-14 w-40 overflow-visible md:h-16 md:w-48">
            <Image
              src="/alhamdan-eagle.png"
              alt="Al Hamdan Enterprises Logo"
              fill
              priority
              className={`object-contain transition duration-500 ${
                scrolled ? "brightness-100 invert-0" : "brightness-0 invert"
              }`}
            />
          </div>
        </Link>

        {/* Desktop Menu */}
        <div
          className={`hidden items-center gap-2 rounded-[22px] transition-all duration-500 lg:flex ${
            scrolled
              ? "border border-white/25 bg-white/75 p-1.5 shadow-2xl shadow-black/10 backdrop-blur-2xl"
              : "border border-transparent bg-transparent p-0"
          }`}
        >
          <nav className="flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`rounded-2xl px-5 py-4 text-sm font-extrabold transition duration-300 ${
                  scrolled
                    ? "text-[#263236] hover:bg-white hover:text-black"
                    : "text-white/95 hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <a
              href="https://wa.me/923000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="group ml-1 inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-[#233136] px-6 py-4 text-sm font-black uppercase tracking-wide text-white shadow-xl shadow-black/15 transition duration-300 hover:-translate-y-1 hover:bg-black"
            >
              <MessageCircle size={18} className="text-[#e9ff9b]" />
              Work With Us
              <ArrowUpRight
                size={17}
                className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </nav>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className={`grid h-12 w-12 place-items-center rounded-2xl border transition duration-300 lg:hidden ${
            scrolled
              ? "border-black/10 bg-white/75 text-black shadow-xl shadow-black/10 backdrop-blur-xl"
              : "border-white/20 bg-white/10 text-white backdrop-blur-xl"
          }`}
          aria-label="Toggle Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`mx-auto mt-4 max-w-7xl px-5 transition-all duration-300 lg:hidden ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0"
        }`}
      >
        <div className="rounded-[28px] border border-white/10 bg-black/95 p-4 shadow-2xl shadow-black/30 backdrop-blur-2xl">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-5 py-4 text-sm font-bold text-white/85 transition hover:bg-white hover:text-black"
              >
                {link.name}
              </Link>
            ))}

            <a
              href="https://wa.me/923000000000"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-4 text-sm font-black uppercase tracking-wide text-black transition hover:bg-white/85"
            >
              <MessageCircle size={18} />
              Work With Us
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}