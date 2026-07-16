import Image from "next/image";
import { MessageCircle, Phone } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden bg-navy">
      {/* Background image */}
      <Image
        src="/hero-plane.jpg"
        alt="Sky One Travel & Tours"
        fill
        priority
        className="object-cover"
      />

      {/* Gradient overlay - darkens left side so text stays readable */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/65 to-navy/15" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <div className="max-w-xl">
          <p className="mb-3 font-sans text-sm font-semibold uppercase tracking-widest text-gold">
            Your Journey, Our Passion
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight text-ivory sm:text-5xl md:text-6xl">
            Travel the world with a name you can trust
          </h1>
          <p className="mt-6 text-base text-ivory/85 sm:text-lg">
            Air tickets, Umrah packages, tour packages, and visit visa
            assistance — handled by a registered travel agency based in
            Peshawar, Pakistan.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://wa.me/923330505980"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-red px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-red-dark"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
            </a>

            <a
              href="tel:0915265033"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/40 px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-ivory/10"
            >
              <Phone size={18} />
              Call the Office
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
