import Image from "next/image"

export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-[#0f1d36] -translate-x-3 translate-y-3" />
            <Image
              src="/about.jpg"
              alt="Brison Culpepper standing next to American flag"
              width={700}
              height={875}
              className="w-full h-auto object-cover relative z-10"
            />
          </div>

          <div>
            <p className="text-[#c41e3a] text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              About Brison
            </p>

            <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl text-[#0f1d36] leading-tight mb-8">
              YOUR NEIGHBOR,
              <br />
              NOT A FRANCHISE.
            </h2>

            <div className="space-y-5 text-gray-700 leading-relaxed text-base md:text-lg">
              <p>
                Hi, I&apos;m Brison Culpepper. Since 2019, I&apos;ve been serving the Alpharetta
                community with reliable moving and junk removal services. When you call
                me, <span className="font-semibold text-[#0f1d36]">I show up</span> —
                not a crew you&apos;ve never met.
              </p>
              <p>
                What sets me apart is simple: I treat your belongings with the same
                care I&apos;d want for my own. Whether you&apos;re moving across town or need
                to clear out years of accumulated items, I make the process smooth
                and stress-free.
              </p>
              <p>
                I take pride in being punctual, fair with pricing, and going the
                extra mile. For bigger jobs, I bring trusted partners who share the
                same standards. When you work with me, you&apos;re not just hiring a
                service — you&apos;re working with someone who genuinely cares.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="bg-[#0f1d36] text-white text-xs font-semibold px-4 py-2 tracking-wide">
                LOCAL ALPHARETTA ROOTS
              </span>
              <span className="bg-[#0f1d36] text-white text-xs font-semibold px-4 py-2 tracking-wide">
                PERSONAL SERVICE
              </span>
              <span className="bg-[#0f1d36] text-white text-xs font-semibold px-4 py-2 tracking-wide">
                FAIR PRICING
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
