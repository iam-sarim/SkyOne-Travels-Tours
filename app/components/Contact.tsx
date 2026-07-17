import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";

const CONTACT_DETAILS = [
  {
    icon: MapPin,
    label: "Office Address",
    value: "FF-405, 1st Floor Deans Trade Center, Peshawar, Pakistan",
  },
  {
    icon: Phone,
    label: "Landline",
    value: "091-5265033",
    href: "tel:0915265033",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp / Mobile",
    value: "0333-0505980",
    href: "https://wa.me/923330505980",
  },
  {
    icon: Mail,
    label: "Email",
    value: "skyonetraveltours@gmail.com",
    href: "mailto:skyonetraveltours@gmail.com",
  },
];

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.891h-2.33v6.987C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}
export default function Contact() {
  return (
    <section id="contact" className="bg-ivory py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-red">
            Get In Touch
          </p>
          <h2 className="font-display text-3xl font-semibold text-navy sm:text-4xl">
            Let&apos;s plan your next trip
          </h2>
          <p className="mt-4 text-base text-navy/70">
            Reach out for bookings, visa guidance, or any questions — we
            typically respond within a few hours during business days.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Left: contact details */}
          <div className="space-y-5">
            {CONTACT_DETAILS.map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="flex items-start gap-4 rounded-2xl border border-navy/10 bg-white p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy/5 text-red">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-navy/50">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-navy">
                      {item.value}
                    </p>
                  </div>
                </div>
              );

              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="block transition-opacity hover:opacity-80"
                >
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}

            {/* Facebook link */}

            <a
              href="https://facebook.com/[your-facebook-page-slug]"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-blue hover:underline"
            >
              <FacebookIcon size={18} />
              Follow us on Facebook
            </a>
            {/* Complaints note */}
            <div className="rounded-2xl border border-navy/10 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-navy/50">
                Have a Complaint?
              </p>
              <p className="mt-2 text-sm text-navy/70">
                If you&apos;re not satisfied with a service, contact us at{" "}
                <a
                  href="mailto:skyonetraveltours@gmail.com"
                  className="text-blue underline"
                >
                  skyonetraveltours@gmail.com
                </a>{" "}
                or call 091-5265033. We aim to acknowledge complaints within 2
                business days and work with you toward a resolution.
              </p>
            </div>
          </div>

          {/* Right: map */}
          <div className="min-h-[320px] overflow-hidden rounded-2xl border border-navy/10 lg:min-h-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2083.7039554243706!2d71.54422006575143!3d34.00090905865661!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d917006ff7dd25%3A0x4b469d142c41334d!2sDeans%20centre%20peshawar%20saddar%20Lesar%20vision!5e0!3m2!1sen!2s!4v1784199213355!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "320px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Sky One Travel & Tours Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
