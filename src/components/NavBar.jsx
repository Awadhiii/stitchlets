import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { useContext } from 'react'
import { CartContext } from '../App'

export default function NavBar() {
  const { cart } = useContext(CartContext)

  // FIXED: Handle case when qty is undefined
  const totalItems = cart.reduce((sum, item) => sum + (item.qty || 1), 0)

  return (
    <nav className="bg-white shadow-xl sticky top-0 z-50 border-b-4 border-pastelPink">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3">
          <img 
            src="/logo.webp" 
            alt="Stitchlets" 
            className="w-14 h-14 rounded-full shadow-lg border-4 border-pink-200"
            onError={(e) => { 
              e.target.onerror = null; 
              e.target.src = "https://files.catbox.moe/0n9q8j.png" 
            }}
          />
          <span className="text-5xl font-handwriting text-pink-600 drop-shadow-md">
            Stitchlets
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-10 text-lg font-medium">
          <Link to="/" className="hover:text-pink-600 transition">Home</Link>
          <Link to="/shop" className="hover:text-pink-600 transition">Shop</Link>
          <Link to="/about" className="hover:text-pink-600 transition">About</Link>
          <Link to="/contact" className="hover:text-pink-600 transition">Contact</Link>
          
          <Link to="/cart" className="relative">
            <ShoppingBag className="w-8 h-8" />
            {totalItems > 0 && (
              <span className="absolute -top-3 -right-3 bg-pink-500 text-white text-xs font-bold rounded-full w-7 h-7 flex items-center justify-center animate-pulse">
                {totalItems}
              </span>
            )}
          </Link>
        </div>

        {/* MOBILE — ONLY BASKET */}
        <div className="md:hidden">
          <Link to="/cart" className="relative">
            <ShoppingBag className="w-9 h-9 text-pink-700" />
            {totalItems > 0 && (
              <span className="absolute -top-3 -right-3 bg-pink-500 text-white text-xs font-bold rounded-full w-7 h-7 flex items-center justify-center animate-pulse">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  )
}