import { Phone, Mail, MapPin, Clock } from "lucide-react";

const CONTACT_INFO = [
  {
    icon: Phone,
    label: "Phone",
    value: "(678) 237-5235",
    href: "tel:+16782375235",
  },
  {
    icon: Mail,
    label: "Email",
    value: "brison@brisonsmoving.com",
    href: "mailto:brison@brisonsmoving.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Alpharetta, GA & Surrounding Areas",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Fri 9–5 · Sat 9–2 · Sun 9–12",
  },
];

export function ContactSection() {
  return (
    <section id="contact">
      <div className="bg-[#c41e3a] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
            READY TO STOP
            <br />
            STRESSING?
          </h2>

          <p className="text-white/80 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Call or text right now. Free quote, no obligation, real person
            answers.
          </p>

          <a
            href="tel:+16782375235"
            className="inline-block bg-white hover:bg-gray-100 text-[#c41e3a] text-lg md:text-xl font-bold px-10 py-5 tracking-wide transition-colors"
          >
            CALL (678) 237-5235
          </a>

          <p className="text-white/50 text-sm mt-6">
            Or email{" "}
            <a
              href="mailto:brison@brisonsmoving.com"
              className="underline hover:text-white transition-colors"
            >
              brison@brisonsmoving.com
            </a>
          </p>
        </div>
      </div>

      <div className="bg-[#0f1d36] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CONTACT_INFO.map((item) => (
              <div key={item.label} className="text-center">
                <item.icon
                  className="h-7 w-7 text-[#c41e3a] mx-auto mb-4"
                  strokeWidth={1.5}
                />

                <h4 className="text-white font-semibold text-sm tracking-wide mb-2">
                  {item.label.toUpperCase()}
                </h4>

                {item.href ? (
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.value}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
