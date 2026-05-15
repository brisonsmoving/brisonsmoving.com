import { Star } from "lucide-react"

const REVIEWS = [
  {
    name: "Amanda Mizell Swift",
    text: "I had the best experience with Brison! He responded quickly and was extremely accommodating. He removed some outdoor furniture and a grill that I\u2019ve been trying to get rid of for years. His price was unbeatable and he was extremely polite & professional. I 100% recommend using Brison and will definitely be utilizing his services again.",
  },
  {
    name: "Carrie McAtee",
    text: "I would 100% recommend Brison. He helped me move some storage tubs and was meticulous in making sure everything was secure in the trailer. He kind of embodies the \u201Cif you\u2019re going to do it, do it right the first time\u201D mentality. Communication and punctuality was also stellar. We\u2019ll definitely hire him again.",
  },
  {
    name: "Tom Gay",
    text: "Brison has helped me on multiple occasions over the last couple of years. He has my highest recommendation. Always on time and does exactly what he commits to do at the quoted price. If you need help with junk removal or moving jobs he will not disappoint.",
  },
]

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-24 md:py-32 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[#c41e3a] text-sm font-semibold tracking-[0.2em] uppercase mb-4 text-center">
          Testimonials
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl text-[#0f1d36] leading-tight text-center mb-16">
          DON&apos;T TAKE MY
          <br />
          WORD FOR IT.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {REVIEWS.map((review, i) => (
            <div
              key={review.name}
              className="bg-white p-6 md:p-8 shadow-sm border border-gray-100"
              style={{ transform: `rotate(${i % 2 === 0 ? "-0.5deg" : "0.5deg"})` }}
            >
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed text-sm md:text-base mb-6">
                &ldquo;{review.text}&rdquo;
              </p>

              <p className="font-semibold text-[#0f1d36] text-sm tracking-wide">
                &mdash; {review.name}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-12">
          <a
            href="https://www.facebook.com/profile.php?id=100064042326961&sk=reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#1877F2] hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 text-center tracking-wide transition-colors"
          >
            SEE MORE ON FACEBOOK
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=100064042326961&sk=reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white hover:bg-gray-50 text-[#0f1d36] text-sm font-semibold px-6 py-3 text-center tracking-wide border border-gray-200 transition-colors"
          >
            LEAVE A REVIEW
          </a>
        </div>
      </div>
    </section>
  )
}
