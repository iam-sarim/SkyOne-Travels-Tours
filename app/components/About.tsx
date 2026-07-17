import { ShieldCheck, Clock3, Users, Wallet, ArrowUpRight } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    label: "Registered & Licensed",
    description: "Operating as a registered travel agency based in Peshawar.",
  },
  {
    icon: Clock3,
    label: "Fast Processing",
    description:
      "Visa and documentation handled quickly, without unnecessary delays.",
  },
  {
    icon: Users,
    label: "Personal Guidance",
    description:
      "Direct support over WhatsApp and phone at every step of your trip.",
  },
  {
    icon: Wallet,
    label: "Affordable Packages",
    description: "Transparent pricing with no hidden fees on any package.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-24">
      {/* ambient background accent */}
      <div className="pointer-events-none absolute -left-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-red/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center lg:gap-12">
          {/* Left: copy */}
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-red">
              <span className="h-px w-6 bg-red/50" />
              About Us
            </p>
            <h2 className="font-display text-3xl font-semibold text-navy sm:text-4xl">
              Your journey, our passion
            </h2>
            <p className="mt-5 text-base leading-relaxed text-navy/70">
              Sky One Travel & Tours is a registered travel agency based in
              Peshawar, Pakistan, helping travelers with air tickets, Umrah
              packages, tour packages, and visit visa assistance. Whether
              you&apos;re planning a spiritual journey, a family holiday, or
              your first trip abroad, we handle the details so your travel
              experience stays smooth, comfortable, and stress-free.
            </p>

            {/* Trust strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-navy/10 pt-8">
              <div>
                <span className="font-display text-2xl font-semibold text-navy">
                  Peshawar
                </span>
                <p className="text-xs uppercase tracking-wide text-navy/50">
                  Based & Registered
                </p>
              </div>
              <div className="h-8 w-px bg-navy/10" />
              <div>
                <span className="font-display text-2xl font-semibold text-navy">
                  24/7
                </span>
                <p className="text-xs uppercase tracking-wide text-navy/50">
                  WhatsApp Support
                </p>
              </div>
              <div className="h-8 w-px bg-navy/10" />
              <div>
                <span className="font-display text-2xl font-semibold text-navy">
                  0%
                </span>
                <p className="text-xs uppercase tracking-wide text-navy/50">
                  Hidden Fees
                </p>
              </div>
            </div>

            <a
              href="https://wa.me/923330505980"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-ivory transition-all duration-300 hover:bg-navy/90 hover:shadow-[0_12px_24px_-8px_rgba(15,23,42,0.35)]"
            >
              Talk to Us
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          {/* Right: highlights grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="group relative overflow-hidden rounded-2xl border border-navy/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-navy/15 hover:shadow-[0_16px_32px_-12px_rgba(15,23,42,0.12)]"
                >
                  {/* corner glow on hover */}
                  <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-red/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="relative mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-navy/5 to-navy/10 text-red ring-1 ring-navy/5 transition-all duration-300 group-hover:from-red group-hover:to-red/80 group-hover:text-white group-hover:ring-red/20">
                    <Icon size={20} strokeWidth={1.75} />
                  </div>
                  <h3 className="relative font-display text-base font-semibold text-navy">
                    {item.label}
                  </h3>
                  <p className="relative mt-1.5 text-sm leading-relaxed text-navy/60">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
