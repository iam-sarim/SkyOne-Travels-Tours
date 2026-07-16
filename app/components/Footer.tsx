import Link from "next/link";
import { MessageCircle, Phone, Mail } from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Packages", href: "/#packages" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Refund Policy", href: "/refund-policy" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-ivory">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          {/* Brand blurb */}
          <div>
            <p className="font-display text-xl font-semibold">
              SKY ONE <span className="text-gold">TRAVEL</span>
            </p>
            <p className="mt-3 text-sm text-ivory/60">
              Your journey, our passion. A registered travel agency based in
              Peshawar, Pakistan.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-ivory/50">
              Quick Links
            </p>
            <ul className="mt-4 space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/80 hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact recap */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-ivory/50">
              Contact
            </p>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="https://wa.me/923330505980"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-ivory/80 hover:text-gold"
                >
                  <MessageCircle size={16} />
                  0333-0505980
                </a>
              </li>
              <li>
                <a
                  href="tel:0915265033"
                  className="flex items-center gap-2 text-sm text-ivory/80 hover:text-gold"
                >
                  <Phone size={16} />
                  091-5265033
                </a>
              </li>
              <li>
                <a
                  href="mailto:skyonetraveltours@gmail.com"
                  className="flex items-center gap-2 text-sm text-ivory/80 hover:text-gold"
                >
                  <Mail size={16} />
                  skyonetraveltours@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-6 sm:flex-row">
          <p className="text-xs text-ivory/50">
            © {new Date().getFullYear()} Sky One Travel & Tours. All rights
            reserved.
          </p>
          <div className="flex gap-5">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-ivory/50 hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
