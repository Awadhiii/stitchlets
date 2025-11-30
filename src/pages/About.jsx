export default function About() {
  return (
    <div className="py-20 md:py-32 bg-cream min-h-screen">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h1 className="text-6xl md:text-9xl font-handwriting text-rose-800 mb-16">About Stitchlets ♡</h1>
        
        <img src="/logo.webp" alt="Stitchlets" className="w-56 h-56 mx-auto rounded-full shadow-2xl border-10 border-white/90 mb-16" />

        <div className="text-xl md:text-2xl text-gray-800 leading-relaxed max-w-4xl mx-auto space-y-10">
          <p><strong className="font-handwriting text-rose-700 text-3xl">Stitchlets</strong> is a handcrafted studio dedicated to creating soft heirlooms for everyday life.</p>
          <p>Every product begins with a simple thread and a quiet moment — stitched carefully, shaped slowly, and finished with timeless charm.</p>
          <p>We craft in small batches, using plush yarns and classic techniques to bring you pieces that feel warm, personal, and enduring.</p>
          <p className="italic text-rose-700 text-2xl md:text-3xl">Stitchlets is a reminder that handmade things still matter — they carry stories, comfort, and the gentle beauty of slow craft.</p>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="bg-white/80 rounded-3xl shadow-2xl p-10">
            <div className="text-6xl mb-6">Yarn Ball</div>
            <p className="font-handwriting text-rose-800 text-2xl">Small Batch</p>
            <p className="text-gray-700">Only 10–20 pieces per style</p>
          </div>
          <div className="bg-white/80 rounded-3xl shadow-2xl p-10">
            <div className="text-6xl mb-6">Heart</div>
            <p className="font-handwriting text-rose-800 text-2xl">Made with Love</p>
            <p className="text-gray-700">Every stitch by hand in India</p>
          </div>
          <div className="bg-white/80 rounded-3xl shadow-2xl p-10">
            <div className="text-6xl mb-6">Package</div>
            <p className="font-handwriting text-rose-800 text-2xl">Gift Ready</p>
            <p className="text-gray-700">Beautiful packaging included</p>
          </div>
        </div>
      </div>
    </div>
  )
}