"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle } from "lucide-react";
import Image from "next/image";
const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Packages", href: "/#packages" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-navy text-ivory shadow-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo placeholder — swap for the real logo image once you have it */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="Sky One Travel & Tours"
            width={160}
            height={48}
            className="h-15 w-auto"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ivory/90 transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* WhatsApp CTA - desktop */}
        <a
          href="https://wa.me/923330505980"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-red px-5 py-2 text-sm font-semibold text-ivory transition-colors hover:bg-red-dark"
        >
          <MessageCircle size={16} />
          WhatsApp Us
        </a>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-ivory cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile nav */}
      {isOpen && (
        <nav className="md:hidden flex flex-col gap-1 bg-navy-light px-6 pb-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="py-3 text-sm font-medium border-b border-ivory/10 text-ivory/90 hover:text-gold"
            >
              {link.label}
            </Link>
          ))}

          <a
            href="https://wa.me/923330505980"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-red px-5 py-3 text-sm font-semibold text-ivory"
          >
            <MessageCircle size={16} />
            WhatsApp Us
          </a>
        </nav>
      )}
    </header>
  );
}
