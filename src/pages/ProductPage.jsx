import { useParams, Link } from 'react-router-dom'
import { useContext } from 'react'
import { CartContext } from '../App'

export default function ProductPage() {
  const { addToCart } = useContext(CartContext)
  const { id } = useParams()

  // This is your Marshmallow Headband – add more products later
  const product = {
    id: 1,
    name: "Marshmallow Headband",
    price: 299,
    image: "/marshmellow.jpg",
    description: "Cloud-soft chenille yarn, like a cotton candy dream. Crocheted by hand — fluffy, stretchy, and soft as a cloud. It keeps your hair comfy and out of the way while giving you that cute, cozy look. Think warm pastel mornings and sweet little moments.",
    features: [
      "Ultra-soft premium chenille yarn",
      "One size fits all — stretchy & comfortable",
      "Hand-crocheted in small batches",
      "Limited edition — only a few left this season",
      "Made with love in India"
    ],
    care: "Hand wash gently in cold water • Air dry flat • Stays fluffy forever ♡"
  }

  const handleAdd = () => {
    addToCart(product)
  }

  return (
    <div className="py-20 md:py-32 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <Link to="/shop" className="inline-block mb-10 text-rose-700 hover:text-rose-900 font-medium">
          ← Back to Shop
        </Link>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Product Images */}
          <div className="space-y-8">
            <div className="relative group">
              <div className="bg-white p-10 rounded-3xl shadow-2xl rotate-1 group-hover:rotate-0 transition-transform">
                <img src={product.image} alt={product.name} className="w-full rounded-2xl shadow-xl" />
                <div className="absolute top-6 right-6 bg-rose-100 text-rose-900 px-6 py-3 rounded-full font-handwriting text-lg shadow-lg">
                  limited edition
                </div>
              </div>
            </div>
            {/* Extra photos placeholder */}
            <div className="grid grid-cols-3 gap-4">
              {[1,2,3].map(i => (
                <div key={i} className="bg-white/70 rounded-2xl border-4 border-dashed border-rose-200 h-32 flex items-center justify-center">
                  <p className="text-4xl">Camera</p>
                </div>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="sticky top-24">
            <h1 className="text-6xl md:text-8xl font-handwriting text-rose-800 mb-6">{product.name}</h1>
            <p className="text-5xl md:text-6xl font-bold text-gray-900 mb-8">₹{product.price}</p>

            <div className="text-lg md:text-xl text-gray-700 leading-relaxed space-y-6 mb-10">
              <p>{product.description}</p>
            </div>

            <div className="space-y-4 mb-10">
              {product.features.map((feature, i) => (
                <p key={i} className="flex items-center gap-3 text-gray-700">
                  <span className="text-2xl">Sparkles</span> {feature}
                </p>
              ))}
            </div>

            <div className="bg-rose-50 rounded-3xl p-8 mb-10">
              <p className="font-handwriting text-rose-800 text-xl mb-2">Care Instructions</p>
              <p className="text-gray-700">{product.care}</p>
            </div>

            <button onClick={handleAdd}
              className="w-full bg-rose-200 hover:bg-rose-300 text-rose-900 py-7 rounded-full text-2xl md:text-3xl font-bold shadow-2xl border-4 border-rose-400 transition transform hover:scale-105">
              Add to Basket
            </button>

            <div className="mt-10 text-center space-y-3 text-gray-600">
              <p>Free shipping on orders above ₹799</p>
              <p>7-day returns • Made-to-order with love</p>
              <p>Secure checkout powered by Razorpay</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}