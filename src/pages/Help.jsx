export default function Help() {
  return (
    <div className="py-20 md:py-32 bg-cream min-h-screen">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h1 className="text-6xl md:text-9xl font-handwriting text-rose-800 mb-16">How Can We Help? ♡</h1>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-white rounded-3xl shadow-2xl p-12 text-left">
            <h3 className="text-3xl font-handwriting text-rose-800 mb-6">Shipping & Delivery</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              Free shipping above ₹799 • ₹79 flat otherwise • Pan-India delivery via Delhivery/India Post • 7–14 days total
            </p>
          </div>
          <div className="bg-white rounded-3xl shadow-2xl p-12 text-left">
            <h3 className="text-3xl font-handwriting text-rose-800 mb-6">Returns & Exchanges</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              7-day return window • Unworn items only • Made-to-order pieces are final sale • Full refund within 3 days
            </p>
          </div>
          <div className="bg-white rounded-3xl shadow-2xl p-12 text-left">
            <h3 className="text-3xl font-handwriting text-rose-800 mb-6">Custom Orders</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              Yes! Choose your color, yarn, style • DM @stitchlets.in • 50% advance • 10–15 days crafting time
            </p>
          </div>
          <div className="bg-white rounded-3xl shadow-2xl p-12 text-left">
            <h3 className="text-3xl font-handwriting text-rose-800 mb-6">Contact Us</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              Email: hello@stitchlets.in • Instagram: @stitchlets.in • Response within 12 hours ♡
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}