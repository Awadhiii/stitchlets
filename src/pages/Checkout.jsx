import { useContext } from 'react'
import { CartContext } from '../App'

export default function Checkout() {
  const { cart } = useContext(CartContext)
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const shipping = subtotal >= 600 ? 0 : 80
  const platformFee = 6
  const total = subtotal + shipping + platformFee

  const loadRazorpay = () => {
    const script = document.createElement('script')
    script.src = "https://checkout.razorpay.com/v1/checkout.js"
    script.onload = () => {
      const options = {
        key: "rzp_test_YourKeyHere", // ← change to your real key later
        amount: total * 100,
        currency: "INR",
        name: "Stitchlets",
        description: "Handcrafted with love",
        image: "/logo.webp",
        handler: () => {
          alert("Payment successful! Your order is on the way ♡")
        },
        prefill: { name: "", email: "", contact: "" },
        notes: { address: "Handmade in India" },
        theme: { color: "#F8C8DC" }
      }
      new window.Razorpay(options).open()
    }
    document.body.appendChild(script)
  }

  return (
    <div className="py-32 bg-cream min-h-screen">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h1 className="text-7xl font-handwriting text-rose-800 text-center mb-16">Checkout</h1>

        <div className="bg-white rounded-3xl shadow-2xl p-12">
          <div className="space-y-6 text-xl mb-12">
            <div className="flex justify-between"><span>Subtotal</span><span className="font-bold">₹{subtotal}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span className={shipping === 0 ? "text-green-600" : ""}>
              {shipping === 0 ? "FREE (above ₹600)" : "₹80"}
            </span></div>
            <div className="flex justify-between"><span>Platform Fee</span><span>₹6</span></div>
            <div className="border-t-4 border-rose-100 pt-6 text-3xl font-bold flex justify-between">
              <span>Total</span>
              <span className="text-rose-800">₹{total}</span>
            </div>
          </div>

          <button onClick={loadRazorpay}
            className="w-full bg-rose-300 hover:bg-rose-400 text-white py-8 rounded-full text-3xl font-bold shadow-2xl transition transform hover:scale-105">
            Pay ₹{total} with UPI / Card
          </button>

          <p className="text-gray-600 mt-8 text-center">
            No Cash on Delivery • Free shipping above ₹600 • Secured by Razorpay
          </p>
        </div>
      </div>
    </div>
  )
}