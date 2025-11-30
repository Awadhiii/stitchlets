import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { CartContext } from '../App'

export default function Home() {
  const { addToCart } = useContext(CartContext)

  const handleAddMarshmallow = () => addToCart({ id: 1, name: "Marshmallow Headband", price: 299, image: "/marshmellow.jpg" })
  const handleAddPeachPuff = () => addToCart({ id: 2, name: "Peach Puff Band", price: 299, image: "/peachpuff.jpg" })
  const handleAddCozyAsh = () => addToCart({ id: 3, name: "Cozy Ash Band", price: 299, image: "/cozyash.jpg" })

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen bg-cover bg-center flex items-center justify-center text-center px-6 overflow-hidden"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?q=80&w=2800&auto=format&fit=crop')" }}>
        <div className="absolute inset-0 opacity-30">
          <img src="https://www.transparenttextures.com/patterns/lace.png" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-cream/90"></div>

        <div className="relative z-10 max-w-5xl">
          <img 
            src="/logo.webp" 
            alt="Stitchlets" 
            className="w-48 md:w-72 mx-auto mb-12 rounded-full shadow-2xl border-12 border-white"
          />
          <h1 className="text-6xl md:text-9xl font-bold text-gray-900 mb-6 tracking-tight">STITCHLETS</h1>
          <p className="text-3xl md:text-5xl font-handwriting text-rose-800 italic mb-6">Hand-made heirlooms brushed with vintage quiet</p>
          <p className="text-lg md:text-2xl text-gray-700 mb-12 max-w-3xl mx-auto">Made in small batches, designed to be cherished.</p>
          <Link to="/shop" className="inline-block bg-rose-200 hover:bg-rose-300 text-rose-900 px-16 py-7 rounded-full text-2xl font-bold shadow-2xl border-4 border-rose-400 transition hover:scale-105">
            Enter the Parlour
          </Link>
        </div>
      </section>

      {/* MARSHMALLOW HEADBAND */}
      <section className="py-20 md:py-32 bg-cream">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="group">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl rotate-1 group-hover:rotate-0 transition">
              <img src="/marshmellow.jpg" alt="Marshmallow Headband" className="w-full rounded-2xl shadow-xl" />
              <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white/95 px-8 py-3 rounded-full shadow-lg">
                <p className="font-handwriting text-pink-700 text-lg">limited edition</p>
              </div>
            </div>
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-5xl md:text-7xl font-handwriting text-rose-800 mb-6">Marshmallow Headband</h2>
            <p className="text-5xl md:text-6xl font-bold text-gray-900 mb-8">₹299</p>
            <div className="text-lg md:text-xl text-gray-700 leading-relaxed space-y-5 mb-10">
              <p>Cloud-soft chenille yarn, like a cotton candy dream.</p>
              <p>Crocheted by hand — fluffy, stretchy, and soft as a cloud.</p>
              <p>It keeps your hair comfy and out of the way while giving you that cute, cozy look.</p>
              <p className="italic text-rose-700 text-xl md:text-2xl">Think warm pastel mornings and sweet little moments.</p>
            </div>
            <button onClick={handleAddMarshmallow} className="w-full bg-rose-200 hover:bg-rose-300 text-rose-900 py-6 rounded-full text-xl font-bold shadow-2xl border-4 border-rose-400 transition hover:scale-105">
              Add to Basket
            </button>
          </div>
        </div>
      </section>

      {/* THE MAKER – LOGO BIG & VISIBLE */}
      <section className="py-20 md:py-32 bg-rose-50">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-7xl font-handwriting text-rose-800 mb-16">The Maker</h2>
          <div className="w-64 h-64 md:w-80 md:h-80 mx-auto mb-16 rounded-full shadow-2xl border-12 border-white overflow-hidden bg-white">
            <img src="/logo.webp" alt="Stitchlets" className="w-full h-full object-cover" />
          </div>
          <div className="text-lg md:text-2xl text-gray-800 max-w-4xl mx-auto space-y-8 leading-relaxed">
            <p><strong className="font-handwriting text-rose-700 text-2xl md:text-3xl">Stitchlets</strong> is a handcrafted studio dedicated to creating soft heirlooms for everyday life.</p>
            <p>Every product begins with a simple thread and a quiet moment — stitched carefully, shaped slowly, and finished with timeless charm.</p>
            <p>We craft in small batches, using plush yarns and classic techniques to bring you pieces that feel warm, personal, and enduring.</p>
            <p className="italic text-rose-700 text-xl md:text-2xl">Stitchlets is a reminder that handmade things still matter — they carry stories, comfort, and the gentle beauty of slow craft.</p>
          </div>
        </div>
      </section>

      {/* SIGNATURE BANDS – 3 BANDS */}
      <section className="py-20 md:py-32 bg-cream">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-7xl font-handwriting text-rose-800 mb-16">Stitchlets Signature Bands</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="group">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden transition hover:scale-105">
                <img src="/marshmellow.jpg" alt="" className="w-full h-96 object-cover" />
                <div className="p-10">
                  <h3 className="text-3xl font-handwriting text-rose-800 mb-4">Marshmallow Band</h3>
                  <p className="text-4xl font-bold mb-6">₹299</p>
                  <button onClick={handleAddMarshmallow} className="w-full bg-rose-200 hover:bg-rose-300 py-5 rounded-full text-xl font-bold">Add to Basket</button>
                </div>
              </div>
            </div>

            <div className="group">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden transition hover:scale-105">
                <img src="/peachpuff.jpg" alt="" className="w-full h-96 object-cover" />
                <div className="p-10">
                  <h3 className="text-3xl font-handwriting text-rose-800 mb-4">Peach Puff Band</h3>
                  <p className="text-4xl font-bold mb-6">₹299</p>
                  <button onClick={handleAddPeachPuff} className="w-full bg-rose-200 hover:bg-rose-300 py-5 rounded-full text-xl font-bold">Add to Basket</button>
                </div>
              </div>
            </div>

            <div className="group">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden transition hover:scale-105">
                <img src="/cozyash.jpg" alt="" className="w-full h-96 object-cover" />
                <div className="p-10">
                  <h3 className="text-3xl font-handwriting text-rose-800 mb-4">Cozy Ash Band</h3>
                  <p className="text-4xl font-bold mb-6">₹299</p>
                  <button onClick={handleAddCozyAsh} className="w-full bg-rose-200 hover:bg-rose-300 py-5 rounded-full text-xl font-bold">Add to Basket</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FROM THE PARLOUR */}
      <section className="py-20 md:py-32 bg-rose-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-7xl font-handwriting text-rose-800 mb-6">From the Parlour</h2>
          <p className="text-xl md:text-2xl mb-12">@stitchlets.in</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[1,2,3,4,5,6,7,8].map(i => (
              <a key={i} href="https://instagram.com/stitchlets.in" target="_blank" className="group">
                <div className="bg-white p-6 rounded-3xl shadow-2xl rotate-3 group-hover:rotate-0 transition">
                  <div className="bg-gray-100 border-4 border-dashed border-rose-200 rounded-2xl h-64"></div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}