"use client"

import { Truck, Trash2, ArrowRight } from "lucide-react"

const SERVICES = [
  {
    icon: Truck,
    title: "Small Moves",
    description:
      "Local residential moves with careful handling of your belongings. From bedrooms to full houses, we make your move smooth and stress-free — every item wrapped and handled like it&apos;s ours.",
  },
  {
    icon: Trash2,
    title: "Junk Removal",
    description:
      "Fast and eco-friendly removal of unwanted items. Old furniture, appliances, years of clutter — gone responsibly. We do the heavy lifting so you don&apos;t have to.",
  },
]

export function ServicesSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) element.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[#c41e3a] text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            What We Do
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl text-[#0f1d36] leading-tight">
            WHAT DO YOU
            <br />
            NEED DONE?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="group bg-[#faf8f5] border border-gray-100 p-8 md:p-10 lg:p-12 hover:border-[#c41e3a]/20 transition-colors"
            >
              <service.icon className="h-12 w-12 text-[#c41e3a] mb-6" strokeWidth={1.5} />

              <h3 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl text-[#0f1d36] mb-4">
                {service.title.toUpperCase()}
              </h3>

              <p className="text-gray-600 leading-relaxed mb-8 max-w-md">
                {service.description}
              </p>

              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 text-[#c41e3a] font-semibold text-sm tracking-wide group-hover:gap-3 transition-all"
              >
                GET A QUOTE
                <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
