import { Plane, Landmark, Hotel, FileCheck, ArrowUpRight } from "lucide-react";

const SERVICES = [
  {
    icon: Plane,
    title: "Air Tickets",
    description:
      "Domestic and international flight bookings at competitive rates, handled from search to confirmation.",
  },
  {
    icon: Landmark,
    title: "Umrah Packages",
    description:
      "Budget-friendly and premium Umrah packages including airfare, hotel stays, visa, and group transport.",
  },
  {
    icon: Hotel,
    title: "Tour Packages",
    description:
      "All-inclusive tour packages to destinations like Turkey, Thailand, and Azerbaijan — flights, hotels, and visa included.",
  },
  {
    icon: FileCheck,
    title: "Visit Visa Assistance",
    description:
      "Complete visa processing support and documentation guidance for a smooth, stress-free application.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-ivory py-24">
      {/* ambient background accent */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-red/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-red">
            <span className="h-px w-6 bg-red/50" />
            What We Offer
            <span className="h-px w-6 bg-red/50" />
          </p>
          <h2 className="font-display text-3xl font-semibold text-navy sm:text-4xl">
            Everything you need, in one place
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group relative overflow-hidden rounded-3xl border border-navy/10 bg-white p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-navy/15 hover:shadow-[0_20px_40px_-12px_rgba(15,23,42,0.15)]"
              >
                {/* corner glow on hover */}
                <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-red/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

                {/* faint index number */}
                <span className="absolute right-5 top-5 font-display text-4xl font-semibold text-navy/[0.06] transition-colors duration-300 group-hover:text-red/10">
                  0{index + 1}
                </span>

                <div className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-navy/5 to-navy/10 text-red ring-1 ring-navy/5 transition-all duration-300 group-hover:from-red group-hover:to-red/80 group-hover:text-white group-hover:ring-red/20">
                  <Icon size={24} strokeWidth={1.75} />
                </div>

                <h3 className="relative font-display text-lg font-semibold text-navy">
                  {service.title}
                </h3>
                <p className="relative mt-2.5 text-sm leading-relaxed text-navy/65">
                  {service.description}
                </p>

                {/* <div className="relative mt-5 flex items-center gap-1 text-sm font-medium text-navy/40 transition-colors duration-300 group-hover:text-red">
                  Learn more
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div> */}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
