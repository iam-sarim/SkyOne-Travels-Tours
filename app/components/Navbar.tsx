"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, MessageCircle } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/", id: "home" },
  { label: "Services", href: "/#services", id: "services" },
  { label: "Packages", href: "/#packages", id: "packages" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  // Solid/floating background swap on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Scrollspy — highlights the link for whichever section is in view
  useEffect(() => {
    if (pathname !== "/") return;
    const sections = NAV_LINKS.filter((l) => l.id !== "home")
      .map((l) => document.getElementById(l.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const smoothScrollTo = (targetY: number) => {
    const startY = window.scrollY;
    const distance = targetY - startY;
    const duration = Math.min(1400, Math.max(500, Math.abs(distance) * 0.6));
    let start: number | null = null;

    const step = (timestamp: number) => {
      if (start === null) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      window.scrollTo(0, startY + distance * easeOutCubic(progress));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    setIsOpen(false);

    if (pathname !== "/") return; // not on the home page — let Next.js Link navigate normally

    e.preventDefault();

    if (id === "home") {
      smoothScrollTo(0);
      return;
    }

    const el = document.getElementById(id);
    if (!el) return;

    const offset = headerRef.current?.getBoundingClientRect().height ?? 0;
    const targetY = el.getBoundingClientRect().top + window.scrollY - offset;
    smoothScrollTo(targetY);
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 bg-navy transition-shadow duration-500 ${
        scrolled
          ? "shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)]"
          : "shadow-[0_2px_20px_-8px_rgba(0,0,0,0.35)]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <Link
          href="/"
          onClick={(e) => handleNavClick(e, "home")}
          className="flex items-center transition-transform duration-300 hover:scale-[1.03]"
        >
          <Image
            src="/logo.png"
            alt="Sky One Travel & Tours"
            width={180}
            height={56}
            className="h-13 w-auto md:h-14"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.id)}
              className="group relative py-1 text-sm font-medium text-ivory/85 transition-colors duration-300 hover:text-ivory"
            >
              {link.label}
              <span
                className={`absolute -bottom-0.5 left-0 h-[1.5px] w-full origin-left bg-gold transition-transform duration-300 ease-out ${
                  activeId === link.id
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>
          ))}
        </nav>

        {/* WhatsApp CTA — desktop */}

        <a
          href="https://wa.me/923330505980"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-red to-red-dark px-5 py-2.5 text-sm font-semibold text-ivory shadow-md shadow-red/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-red/30 md:inline-flex"
        >
          <MessageCircle size={16} />
          WhatsApp Us
        </a>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="relative z-[100] flex h-10 w-10 items-center justify-center rounded-full text-ivory transition-colors duration-300 hover:bg-ivory/10 active:bg-ivory/20 touch-manipulation md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <Menu
            size={24}
            className={`absolute transition-all duration-300 ${
              isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
            }`}
          />
          <X
            size={24}
            className={`absolute transition-all duration-300 ${
              isOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
            }`}
          />
        </button>
      </div>

      {/* Mobile nav overlay */}
      <div
        className={`fixed inset-0 top-0 z-[90] flex flex-col bg-navy/98 backdrop-blur-md transition-opacity duration-500 md:hidden ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="mt-24 flex flex-1 flex-col items-center justify-center gap-2 px-6">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.id)}
              className="w-full py-4 text-center text-lg font-medium text-ivory/90 transition-all duration-500"
              style={{
                transitionDelay: isOpen ? `${i * 60}ms` : "0ms",
                transform: isOpen ? "translateY(0)" : "translateY(12px)",
                opacity: isOpen ? 1 : 0,
              }}
            >
              {link.label}
            </Link>
          ))}

          <a
            href="https://wa.me/923330505980"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red to-red-dark px-8 py-3.5 text-sm font-semibold text-ivory shadow-lg shadow-red/20 transition-all duration-500"
            style={{
              transitionDelay: isOpen ? `${NAV_LINKS.length * 60}ms` : "0ms",
              transform: isOpen ? "translateY(0)" : "translateY(12px)",
              opacity: isOpen ? 1 : 0,
            }}
          >
            <MessageCircle size={16} />
            Chat on WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
