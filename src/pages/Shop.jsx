import { useContext, useState } from 'react'
import { CartContext } from '../App'

export default function Shop() {
  const { addToCart } = useContext(CartContext)
  const [selectedMaterial, setSelectedMaterial] = useState('all')
  const [selectedStyle, setSelectedStyle] = useState('all')
  const [selectedVibe, setSelectedVibe] = useState('all')

  const products = [
    {
      id: 1,
      name: "Marshmallow Band",
      price: 299,
      image: "/marshmellow.jpg",
      material: "chenille",
      style: "classic",
      vibe: "pastel",
      limited: true
    },
    {
      id: 2,
      name: "Peach Puff Band",
      price: 299,
      image: "/peachpuff.jpg",
      material: "chenille",
      style: "classic",
      vibe: "pastel",
      limited: true
    },
    {
      id: 3,
      name: "Cozy Ash Band",
      price: 299,
      image: "/cozyash.jpg",
      material: "wool-blend",
      style: "cozy",
      vibe: "gothic",
      limited: true
    }
  ]

  // PERFECT FILTER — BOTH CHENILLE BANDS SHOW WHEN SELECTED
  const filteredProducts = products.filter(p => {
    const matchMaterial = selectedMaterial === 'all' || p.material === selectedMaterial
    const matchStyle = selectedStyle === 'all' || p.style === selectedStyle
    const matchVibe = selectedVibe === 'all' || p.vibe === selectedVibe
    return matchMaterial && matchStyle && matchVibe
  })

  return (
    <>
      {/* HERO */}
      <section className="relative py-32 bg-cover bg-center text-center"
        style={{ backgroundImage: "linear-gradient(rgba(250,247,242,0.9), rgba(250,247,242,0.9)), url('https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?q=80&w=2800')" }}>
        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <h1 className="text-6xl md:text-8xl font-handwriting text-rose-800 mb-6">Stitchlets Signature Bands</h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Every band is crocheted by hand in small batches using the softest yarns.<br/>
            New colours and wools arrive with each season.
          </p>
        </div>
      </section>

      {/* FILTERS + GRID */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* LEFT FILTERS */}
            <div className="space-y-10">
              <div className="bg-white rounded-3xl shadow-2xl p-8 border-4 border-rose-100">
                <h3 className="font-handwriting text-3xl text-rose-800 mb-6">By Material</h3>
                <label className="flex items-center gap-3 mb-4 cursor-pointer">
                  <input type="radio" name="mat" value="all" checked={selectedMaterial === 'all'} onChange={e => setSelectedMaterial(e.target.value)} className="w-5 h-5 text-rose-600" />
                  <span>All</span>
                </label>
                <label className="flex items-center gap-3 mb-4 cursor-pointer">
                  <input type="radio" name="mat" value="chenille" checked={selectedMaterial === 'chenille'} onChange={e => setSelectedMaterial(e.target.value)} className="w-5 h-5 text-rose-600" />
                  <span>Chenille Bands</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="radio" name="mat" value="wool-blend" checked={selectedMaterial === 'wool-blend'} onChange={e => setSelectedMaterial(e.target.value)} className="w-5 h-5 text-rose-600" />
                  <span>Wool Blend</span>
                </label>
              </div>

              <div className="bg-white rounded-3xl shadow-2xl p-8 border-4 border-rose-100">
                <h3 className="font-handwriting text-3xl text-rose-800 mb-6">By Vibe</h3>
                <label className="flex items-center gap-3 mb-4 cursor-pointer">
                  <input type="radio" name="vibe" value="all" checked={selectedVibe === 'all'} onChange={e => setSelectedVibe(e.target.value)} className="w-5 h-5 text-rose-600" />
                  <span>All</span>
                </label>
                <label className="flex items-center gap-3 mb-4 cursor-pointer">
                  <input type="radio" name="vibe" value="pastel" checked={selectedVibe === 'pastel'} onChange={e => setSelectedVibe(e.target.value)} className="w-5 h-5 text-rose-600" />
                  <span>Pastel Softgirl</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="radio" name="vibe" value="gothic" checked={selectedVibe === 'gothic'} onChange={e => setSelectedVibe(e.target.value)} className="w-5 h-5 text-rose-600" />
                  <span>Gothic Cozy</span>
                </label>
              </div>

              <div className="bg-rose-50 rounded-3xl p-10 text-center shadow-xl">
                <p className="font-handwriting text-3xl text-rose-800 mb-4">Men’s Bands</p>
                <p className="text-gray-700">Black • Navy • Forest • Rust</p>
                <p className="text-2xl font-handwriting text-rose-700 mt-6">Coming Soon</p>
              </div>
            </div>

            {/* PRODUCTS */}
            <div className="lg:col-span-3">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                {filteredProducts.map(p => (
                  <div key={p.id} className="group">
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden transition hover:scale-105">
                      <div className="relative">
                        <img src={p.image} alt={p.name} className="w-full h-96 object-cover" />
                        {p.limited && (
                          <div className="absolute top-4 right-4 bg-rose-100 text-rose-900 px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                            Limited Edition
                          </div>
                        )}
                      </div>
                      <div className="p-10 text-center">
                        <h3 className="text-3xl font-handwriting text-rose-800 mb-4">{p.name}</h3>
                        <p className="text-4xl font-bold mb-6">₹{p.price}</p>
                        <button onClick={() => addToCart(p)} className="w-full bg-rose-200 hover:bg-rose-300 py-5 rounded-full text-xl font-bold">
                          Add to Basket
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Coming Soon */}
                {[...Array(Math.max(0, 6 - filteredProducts.length))].map((_, i) => (
                  <div key={i} className="bg-white/70 rounded-3xl shadow-2xl border-4 border-dashed border-rose-200 flex items-center justify-center p-10">
                    <p className="text-3xl font-handwriting text-rose-700">Coming Soon</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}