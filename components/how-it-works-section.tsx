const STEPS = [
  {
    number: "01",
    title: "Tell Us What You Need",
    description:
      "Call or text to describe your moving or junk removal needs. No forms, no chatbots — a real conversation.",
  },
  {
    number: "02",
    title: "Get a Fair Quote",
    description:
      "Receive a transparent price with an honest timeline. No hidden fees, no surprises — just what you need to know.",
  },
  {
    number: "03",
    title: "We Handle the Heavy Lifting",
    description:
      "Sit back and relax while we complete the job — fast, careful, and friendly. Your stuff, treated right.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-[#0f1d36]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 md:mb-20">
          <p className="text-gray-400 text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            How It Works
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
            THREE STEPS.
            <br />
            THAT&apos;S IT.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-8 relative">
          {STEPS.map((step) => (
            <div key={step.number} className="relative group pt-0 md:pt-0">
              <div className="md:hidden mb-4" />

              <div className="flex md:flex-col items-start md:items-start gap-5 md:gap-0">
                <span className="font-[family-name:var(--font-display)] text-5xl md:text-6xl lg:text-7xl text-[#c41e3a] leading-none shrink-0 md:mb-6">
                  {step.number}
                </span>

                <div className="md:mt-0">
                  <h3 className="font-[family-name:var(--font-display)] text-xl md:text-2xl text-white mb-3">
                    {step.title.toUpperCase()}
                  </h3>
                  <p className="text-gray-400 leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
