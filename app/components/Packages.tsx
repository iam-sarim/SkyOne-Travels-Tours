import Image from "next/image";
import { Clock, ArrowUpRight, Sparkles } from "lucide-react";

const PACKAGES = [
  {
    destination: "Umrah",
    subtitle: "Budget-Friendly Package",
    image: "/packages/umrah.jpg",
    duration: "Flexible Dates",
    price: "PKR [Price TBC]",
    featured: true,
    includes: [
      "Economical Airfare",
      "Quality Lodging Near Haram",
      "Visa & Insurance Processing",
      "Group Transport (Makkah–Madinah)",
      "Guided Support Throughout",
    ],
  },
  {
    destination: "Turkey",
    subtitle: "Istanbul & Beyond",
    image: "/packages/turkey.jpg",
    duration: "4 Nights / 5 Days",
    price: "PKR [Price TBC]",
    includes: [
      "Return Air Tickets",
      "Visa Assistance",
      "3-Star Hotel Stay",
      "Daily Breakfast",
      "Guided City Tours",
    ],
  },
  {
    destination: "Thailand",
    subtitle: "Bangkok & Beaches",
    image: "/packages/thailand.jpg",
    duration: "4 Nights",
    price: "PKR [Price TBC]",
    includes: [
      "Return Flights",
      "4-Star Hotel",
      "Tours & Activities",
      "Visa Included",
    ],
  },
  {
    destination: "Azerbaijan",
    subtitle: "Baku & the Caucasus",
    image: "/packages/baku.jpg",
    duration: "Flexible",
    price: "PKR [Price TBC]",
    includes: [
      "Visa in 1 Week",
      "No Bank Statement Required",
      "Complete Travel Support",
    ],
  },
  {
    destination: "Spain",
    subtitle: "Baku & the Caucasus",
    image: "/packages/spain.jpg",
    duration: "Flexible",
    price: "PKR [Price TBC]",
    includes: [
      "Spain sponsored visa",
      "Residency and Settlement",
      "Document assistance",
      "Travel and Accommodation",
    ],
  },
];

export default function Packages() {
  return (
    <section id="packages" className="relative overflow-hidden bg-navy py-24">
      {/* ambient glows */}
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-gold/5 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-red/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-gold">
            <span className="h-px w-6 bg-gold/50" />
            Popular Packages
            <span className="h-px w-6 bg-gold/50" />
          </p>
          <h2 className="font-display text-3xl font-semibold text-ivory sm:text-4xl">
            Where will your journey take you?
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-7 sm:grid-cols-2">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.destination}
              className="group relative flex flex-col overflow-hidden rounded-3xl bg-navy-light ring-1 ring-ivory/10 transition-all duration-300 hover:-translate-y-1 hover:ring-gold/30 hover:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.4)] cursor-pointer"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-light">
                <Image
                  src={pkg.image}
                  alt={`${pkg.destination} package`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-navy/5" />
                <div className="absolute inset-0 bg-gradient-to-r from-navy/40 via-transparent to-transparent" />

                {/* Featured badge */}
                {pkg.featured && (
                  <div className="absolute left-5 top-5 flex items-center gap-1.5 rounded-full bg-gold px-3 py-1.5 text-xs font-semibold text-navy shadow-lg">
                    <Sparkles size={12} />
                    Most Popular
                  </div>
                )}

                {/* Duration badge */}
                <div className="absolute right-5 top-5 flex items-center gap-1.5 rounded-full bg-navy/60 px-3 py-1.5 text-xs font-medium text-ivory ring-1 ring-ivory/15 backdrop-blur-md">
                  <Clock size={12} />
                  {pkg.duration}
                </div>

                {/* Destination name overlaid on image */}
                <div className="absolute bottom-0 left-0 p-6">
                  <span className="text-xs font-semibold uppercase tracking-wide text-gold">
                    {pkg.subtitle}
                  </span>
                  <h3 className="font-display text-3xl font-semibold text-ivory">
                    {pkg.destination}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6">
                <ul className="flex-1 space-y-2.5">
                  {pkg.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ivory/75"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold/70" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between border-t border-ivory/10 pt-5">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-medium uppercase tracking-wide text-ivory/40">
                      Starting from
                    </span>
                    <span className="font-display text-lg font-semibold text-ivory">
                      {pkg.price}
                    </span>
                  </div>

                  <a
                    href="https://wa.me/923330505980"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn flex items-center gap-1.5 rounded-full bg-red px-5 py-2.5 text-xs font-semibold text-ivory transition-all duration-300 hover:bg-red-dark hover:shadow-[0_8px_20px_-4px_rgba(220,38,38,0.5)]"
                  >
                    Enquire Now
                    <ArrowUpRight
                      size={13}
                      className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
