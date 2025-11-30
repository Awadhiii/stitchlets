export default function FAQ() {
  const faqs = [
    { q: "How long does shipping take?", a: "3–7 days after crafting + courier time. India-wide delivery." },
    { q: "Do you accept custom orders?", a: "Yes! DM me on Instagram with your dream color or style ♡" },
    { q: "What yarn do you use?", a: "Only premium chenille, cotton, merino wool — super soft, never itchy." },
    { q: "How do I care for my headband?", a: "Hand wash cold, air dry flat. Stays fluffy forever!" },
    { q: "What’s your return policy?", a: "7-day returns on unworn items. Made-to-order pieces are final sale." }
  ]

  return (
    <div className="py-20 md:py-32 bg-cream min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-6xl md:text-9xl font-handwriting text-rose-800 text-center mb-20">Frequently Asked</h1>

        <div className="space-y-8">
          {faqs.map((faq, i) => (
            <details key={i} className="bg-white rounded-3xl shadow-2xl p-8 cursor-pointer group">
              <summary className="text-2xl md:text-3xl font-handwriting text-rose-800 list-none flex justify-between items-center">
                {faq.q}
                <span className="text-4xl group-open:rotate-180 transition">Down Arrow</span>
              </summary>
              <p className="mt-6 text-lg md:text-xl text-gray-700 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  )
}