"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/55 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-4">
          <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl shadow-white/10 transition duration-300 group-hover:scale-105">
            <Image
              src="/logo.png"
              alt="Al Hamdan Enterprize Logo"
              fill
              className="object-contain p-2"
              priority
            />
          </div>

          <div>
            <h1 className="text-xl font-black uppercase tracking-tight text-white md:text-2xl">
              Al Hamdan
            </h1>
            <p className="-mt-1 text-xs font-semibold uppercase tracking-[0.28em] text-white/55">
              Enterprize
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] p-1.5 backdrop-blur-xl md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="rounded-full px-5 py-2.5 text-sm font-semibold text-white/65 transition duration-300 hover:bg-white hover:text-black"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full border border-white bg-white px-6 py-3 text-sm font-black text-black shadow-2xl shadow-white/10 transition duration-300 hover:-translate-y-0.5 hover:bg-transparent hover:text-white"
          >
            Get Quote
            <ArrowUpRight
              size={17}
              className="transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-2xl border border-white/10 bg-white/[0.06] p-3 text-white backdrop-blur-xl transition hover:bg-white hover:text-black md:hidden"
          aria-label="Toggle Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-white/10 bg-black/95 px-6 py-5 backdrop-blur-2xl md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm font-semibold text-white/75 transition hover:bg-white hover:text-black"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-4 text-center text-sm font-black text-black transition hover:bg-white/85"
            >
              Get Quote
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}