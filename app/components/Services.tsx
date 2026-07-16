import { Plane, Landmark, Hotel, FileCheck } from "lucide-react";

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
    <section id="services" className="bg-ivory py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-red">
            What We Offer
          </p>
          <h2 className="font-display text-3xl font-semibold text-navy sm:text-4xl">
            Everything you need, in one place
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-navy/5 text-red">
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-lg font-semibold text-navy">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-navy/70">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
