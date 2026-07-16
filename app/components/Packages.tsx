import Image from "next/image";
import { Clock } from "lucide-react";

const PACKAGES = [
  {
    destination: "Umrah",
    subtitle: "Budget-Friendly Package",
    image: "/packages/umrah.jpg",
    duration: "Flexible Dates",
    price: "PKR [Price TBC]",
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
];

export default function Packages() {
  return (
    <section id="packages" className="bg-navy py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-gold">
            Popular Packages
          </p>
          <h2 className="font-display text-3xl font-semibold text-ivory sm:text-4xl">
            Where will your journey take you?
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.destination}
              className="flex flex-col overflow-hidden rounded-2xl bg-navy-light ring-1 ring-ivory/10"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] w-full bg-navy-light">
                <Image
                  src={pkg.image}
                  alt={`${pkg.destination} package`}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/10 to-transparent" />

                {/* Duration badge */}
                <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-navy/70 px-3 py-1 text-xs font-medium text-ivory backdrop-blur-sm">
                  <Clock size={12} />
                  {pkg.duration}
                </div>

                {/* Destination name overlaid on image */}
                <div className="absolute bottom-0 left-0 p-5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-gold">
                    {pkg.subtitle}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-ivory">
                    {pkg.destination}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6">
                <ul className="flex-1 space-y-2">
                  {pkg.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-ivory/80"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between border-t border-ivory/10 pt-5">
                  <span className="font-display text-lg font-semibold text-ivory">
                    {pkg.price}
                  </span>

                  <a
                    href="https://wa.me/923330505980"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-red px-4 py-2 text-xs font-semibold text-ivory hover:bg-red-dark"
                  >
                    Enquire Now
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
