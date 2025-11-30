import { Link } from 'react-router-dom'

export default function Orders() {
  // This will show real orders after payment is done (we’ll connect later)
  const hasOrders = false  // Change to true when you have real orders

  return (
    <div className="py-20 md:py-32 bg-cream min-h-screen">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h1 className="text-6xl md:text-8xl font-handwriting text-rose-800 mb-16">Your Orders ♡</h1>

        {hasOrders ? (
          /* === REAL ORDERS WILL APPEAR HERE LATER === */
          <div className="space-y-12">
            {/* Example order – delete when real data comes */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-left">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                <div>
                  <p className="text-2xl font-handwriting text-rose-800">Order #1001</p>
                  <p className="text-gray-600">Placed on 26 Nov 2025</p>
                </div>
                <div className="mt-4 md:mt-0">
                  <span className="inline-block bg-green-100 text-green-800 px-6 py-3 rounded-full font-medium">Delivered</span>
                </div>
              </div>
              <div className="grid md:grid-cols-4 gap-6 items-center">
                <img src="/marshmellow.jpg" alt="Marshmallow Headband" className="w-full rounded-2xl shadow-lg" />
                <div className="md:col-span-2">
                  <h3 className="text-xl font-handwriting text-rose-800">Marshmallow Headband</h3>
                  <p className="text-gray-700">Qty: 1 × ₹299</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">₹377</p>
                  <p className="text-sm text-gray-600">incl. shipping + fees</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* === EMPTY STATE – GORGEOUS & ENCOURAGING === */
          <div className="bg-white/80 rounded-3xl shadow-2xl p-12 md:p-20 max-w-3xl mx-auto">
            <div className="w-48 h-48 mx-auto mb-10 bg-rose-50 rounded-full flex items-center justify-center">
              <span className="text-8xl">Heart</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-handwriting text-rose-800 mb-6">
              No orders yet — but your first one is waiting!
            </h2>
            <p className="text-xl text-gray-700 mb-10 max-w-2xl mx-auto">
              Once you place your first order, you’ll see all your crochet treasures here — with tracking, love notes, and a little magic from the parlour.
            </p>
            <Link to="/shop" className="inline-block bg-rose-200 hover:bg-rose-300 text-rose-900 px-16 py-7 rounded-full text-2xl font-bold shadow-2xl border-4 border-rose-400 transition transform hover:scale-105">
              Start Shopping ♡
            </Link>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-rose-100 rounded-full flex items-center justify-center text-4xl">Package</div>
                <p className="font-handwriting text-rose-800 text-xl">Free Shipping</p>
                <p className="text-sm text-gray-600">On orders above ₹799</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-rose-100 rounded-full flex items-center justify-center text-4xl">Arrow Counterclockwise</div>
                <p className="font-handwriting text-rose-800 text-xl">7-Day Returns</p>
                <p className="text-sm text-gray-600">Love it or send it back</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-rose-100 rounded-full flex items-center justify-center text-4xl">Heart</div>
                <p className="font-handwriting text-rose-800 text-xl">Made with Love</p>
                <p className="text-sm text-gray-600">Every stitch, just for you</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}