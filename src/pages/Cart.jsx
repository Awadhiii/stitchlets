import { useContext } from 'react'
import { CartContext } from '../App'
import { Link } from 'react-router-dom'

export default function Cart() {
  const { cart, setCart } = useContext(CartContext)

  const updateQty = (id, change) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, qty: Math.max(1, item.qty + change) } : item
    ).filter(item => item.qty > 0))
  }

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0)
  const shipping = subtotal >= 799 ? 0 : 79
  const platformFee = 19
  const total = subtotal + shipping + platformFee

  if (cart.length === 0) return (
    <div className="py-40 text-center bg-cream min-h-screen">
      <h1 className="text-6xl md:text-8xl font-handwriting text-rose-800 mb-8">Your Basket is Empty ♡</h1>
      <Link to="/shop" className="inline-block bg-rose-200 hover:bg-rose-300 px-12 py-6 rounded-full text-2xl font-bold shadow-xl">
        Continue Shopping →
      </Link>
    </div>
  )

  return (
    <div className="py-20 md:py-32 bg-cream min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-6xl md:text-8xl font-handwriting text-rose-800 text-center mb-16">Your Basket ♡</h1>

        {/* Items */}
        {cart.map(item => (
          <div key={item.id} className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 mb-8 flex flex-col md:flex-row gap-6 items-center">
            <img src={item.image} alt={item.name} className="w-32 h-32 object-cover rounded-2xl shadow-lg" />
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-handwriting text-rose-800">{item.name}</h3>
              <p className="text-2xl font-bold mt-2">₹{item.price}</p>
            </div>
            <div className="flex items-center gap-4">
              <button onClick={() => updateQty(item.id, -1)} className="w-12 h-12 bg-rose-100 hover:bg-rose-200 rounded-full text-2xl">−</button>
              <span className="text-2xl font-bold w-16 text-center">{item.qty}</span>
              <button onClick={() => updateQty(item.id, +1)} className="w-12 h-12 bg-rose-100 hover:bg-rose-200 rounded-full text-2xl">+</button>
            </div>
            <p className="text-2xl font-bold w-28 text-right">₹{item.price * item.qty}</p>
          </div>
        ))}

        {/* Order Summary */}
        <div className="bg-rose-50 rounded-3xl shadow-2xl p-8 md:p-12 mt-12">
          <h2 className="text-4xl font-handwriting text-rose-800 mb-8 text-center">Order Summary</h2>

          <div className="space-y-5 text-xl text-gray-800">
            <div className="flex justify-between"><span>Subtotal</span><span className="font-bold">₹{subtotal}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? "FREE" : "₹79"}</span></div>
            <div className="flex justify-between"><span>Platform Fee</span><span>₹{platformFee}</span></div>
            {subtotal >= 799 && <p className="text-rose-700 text-center italic">Yay! Free shipping unlocked ♡</p>}
            
            <div className="border-t-4 border-dashed border-rose-200 pt-5">
              <div className="flex justify-between text-3xl font-bold">
                <span>Total</span>
                <span className="text-rose-800">₹{total}</span>
              </div>
            </div>
          </div>

          {/* Promo code (future-ready) */}
          <div className="mt-10 flex gap-4">
            <input type="text" placeholder="Promo code" className="flex-1 px-6 py-4 rounded-full border-2 border-rose-200 focus:outline-none focus:border-rose-400" />
            <button className="bg-rose-200 hover:bg-rose-300 px-8 py-4 rounded-full font-bold">Apply</button>
          </div>

          <Link to="/checkout"
            className="block text-center mt-10 bg-rose-300 hover:bg-rose-400 text-white py-7 rounded-full text-2xl md:text-3xl font-bold shadow-2xl transition transform hover:scale-105">
            Proceed to Checkout →
          </Link>
        </div>

        <p className="text-center text-gray-600 mt-10 text-sm">
          Secure checkout • 7-day returns • Made-to-order with love ♡
        </p>
      </div>
    </div>
  )
}