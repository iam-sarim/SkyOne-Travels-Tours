import Image from "next/image";
import {
  MessageCircle,
  Phone,
  Plane,
  Landmark,
  Hotel,
  FileCheck,
  ChevronDown,
} from "lucide-react";

const TRUST_ITEMS = [
  { icon: Plane, label: "Air Tickets" },
  { icon: Landmark, label: "Umrah Packages" },
  { icon: Hotel, label: "Tour Packages" },
  { icon: FileCheck, label: "Visit Visa" },
];

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden bg-navy">
      {/* Background image with slow Ken Burns zoom */}
      <div className="absolute inset-0 animate-hero-kenburns">
        <Image
          src="/hero-plane.jpg"
          alt="Sky One Travels & Tours"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* Directional gradient — darkens left side so text stays readable */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/75 to-navy/25" />
      {/* Grounding gradient at the base for depth + scroll-cue legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
      {/* Soft gold glow behind the wordmark */}
      <div className="pointer-events-none absolute -left-24 top-1/3 h-[28rem] w-[28rem] rounded-full bg-gold/20 blur-[110px]" />

      {/* Fine film-grain texture for a premium, non-flat finish */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div
            className="mb-6 flex items-center gap-3 animate-hero-fade-up"
            style={{ animationDelay: "80ms" }}
          >
            {/* <span className="h-px w-10 bg-gradient-to-r from-gold to-gold/0" /> */}
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
              Registered Travel Agency &middot; Peshawar, Pakistan
            </span>
          </div>

          {/* Agency name — the hero's typographic signature */}
          <h1
            className="font-display font-semibold leading-[0.98] animate-hero-fade-up"
            style={{ animationDelay: "180ms" }}
          >
            <span className="block text-4xl text-ivory sm:text-6xl md:text-7xl">
              Sky One
            </span>
            <span className="relative mt-1 inline-block text-2xl italic font-medium text-gold sm:text-4xl md:text-[2.75rem]">
              Travels &amp; Tours
              <svg
                className="animate-hero-draw absolute -bottom-2 left-0 w-full"
                height="8"
                viewBox="0 0 220 8"
                preserveAspectRatio="none"
                pathLength="1"
                aria-hidden="true"
              >
                <path
                  d="M2 5 Q 55 1 110 5 T 218 4"
                  fill="none"
                  stroke="var(--color-gold)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  pathLength="1"
                />
              </svg>
            </span>
          </h1>

          {/* Tagline */}
          <p
            className="mt-5 font-display text-lg italic text-ivory/80 sm:text-xl animate-hero-fade-up"
            style={{ animationDelay: "260ms" }}
          >
            Your Journey, Our Passion
          </p>

          {/* Supporting copy */}
          <p
            className="mt-5 max-w-md font-sans text-base leading-relaxed text-ivory/70 sm:text-lg animate-hero-fade-up"
            style={{ animationDelay: "340ms" }}
          >
            Air tickets, Umrah packages, guided tours, and visit visa assistance
            — handled end to end by a registered travel agency based in
            Peshawar, Pakistan.
          </p>

          {/* CTAs */}
          <div
            className="mt-9 flex flex-wrap gap-4 animate-hero-fade-up"
            style={{ animationDelay: "420ms" }}
          >
            <a
              href="https://wa.me/923330505980"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red to-red-dark px-7 py-3.5 text-sm font-semibold text-ivory shadow-lg shadow-red/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red/30"
            >
              <MessageCircle
                size={18}
                className="transition-transform duration-300 group-hover:scale-110"
              />
              Chat on WhatsApp
            </a>

            <a
              href="tel:0915265033"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/30 bg-ivory/5 px-7 py-3.5 text-sm font-semibold text-ivory backdrop-blur-sm transition-all duration-300 hover:border-ivory/60 hover:bg-ivory/10"
            >
              <Phone size={18} />
              Call the Office
            </a>
          </div>

          {/* Service trust strip */}
          <div
            className="mt-8 flex flex-wrap gap-2.5 animate-hero-fade-up"
            style={{ animationDelay: "500ms" }}
          >
            {TRUST_ITEMS.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-ivory/15 bg-ivory/5 px-3.5 py-1.5 text-xs font-medium text-ivory/75 backdrop-blur-sm"
              >
                <Icon size={13} className="text-gold" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      {/* <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ivory/50 sm:flex">
        <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.3em]">
          Scroll
        </span>
        <ChevronDown size={16} className="animate-hero-bounce" />
      </div> */}
    </section>
  );
}
