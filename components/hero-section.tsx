"use client"

import Image from "next/image"
import { Star } from "lucide-react"

export function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) element.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="bg-[#0f1d36] relative overflow-hidden grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-36 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-white/10 text-gray-200 text-xs font-medium px-3 py-1.5 mb-8 tracking-wide">
              <Star size={12} className="fill-yellow-400 text-yellow-400" />
              ALPHARETTA, GA & SURROUNDING AREAS
            </div>

            <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl lg:text-6xl text-white leading-[1.02] tracking-tight">
              MOVING IS
              <br />
              HARD.
              <br />
              <span className="text-[#c41e3a]">HIRING BRISON</span>
              <br />
              ISN&apos;T.
            </h1>

            <div className="w-20 h-1 bg-[#c41e3a] mt-8 mb-6" />

            <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-lg">
              Affordable local moves &amp; junk removal. One guy, one truck, zero stress.
            </p>

            <div className="flex flex-wrap gap-2 mt-8">
              <span className="bg-white/10 text-gray-200 text-xs font-medium px-3 py-1.5 flex items-center gap-1.5">
                <Star size={12} className="fill-yellow-400 text-yellow-400" />
                5-Star Rated
              </span>
              <span className="bg-white/10 text-gray-200 text-xs font-medium px-3 py-1.5">
                Licensed &amp; Insured
              </span>
              <span className="bg-white/10 text-gray-200 text-xs font-medium px-3 py-1.5">
                500+ Jobs
              </span>
            </div>

            <button
              onClick={scrollToContact}
              className="mt-10 bg-[#c41e3a] hover:bg-red-700 text-white px-8 py-4 text-base font-bold tracking-wide transition-colors inline-flex items-center gap-3 group"
            >
              GET A FREE QUOTE
              <span className="font-normal opacity-75 group-hover:opacity-100 transition-opacity">
                (678) 237-5235
              </span>
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-[#c41e3a] translate-x-2 translate-y-2" />
            <Image
              src="/hero.jpg"
              alt="Brison Culpepper's truck"
              width={800}
              height={600}
              className="w-full h-auto object-cover relative z-10"
              priority
            />
          </div>
        </div>
      </div>

      <div className="h-1.5 bg-[#c41e3a] w-full relative z-10" />
    </section>
  )
}
