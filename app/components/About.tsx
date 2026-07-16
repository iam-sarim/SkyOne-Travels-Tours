import { ShieldCheck, Clock3, Users, Wallet } from "lucide-react";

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
    <section id="about" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left: copy */}
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-red">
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
          </div>

          {/* Right: highlights grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-navy/10 p-5"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-navy/5 text-blue">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display text-base font-semibold text-navy">
                    {item.label}
                  </h3>
                  <p className="mt-1 text-sm text-navy/60">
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
