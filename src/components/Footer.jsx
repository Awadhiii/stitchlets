import { Link } from 'react-router-dom'
import { Heart, Instagram } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-pastelPink/30 py-12 mt-24 border-t-2 border-pastelPink/20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <div className="flex justify-center gap-8 mb-6 text-lg">
          <Link to="/about" className="hover:text-pink-600">About</Link>
          <Link to="/contact" className="hover:text-pink-600">Contact</Link>
          <Link to="/faq" className="hover:text-pink-600">FAQ</Link>
          <Link to="/orders" className="hover:text-pink-600">My Orders</Link>
        </div>
        <div className="flex justify-center gap-6 mb-6">
          <a href="https://instagram.com/stitchlets.in" target="_blank" className="hover:text-pink-600"><Instagram size={28} /></a>
        </div>
        <p className="text-pink-800">© 2025 Stitchlets ♡ Handmade in India</p>
        <p className="text-sm mt-2 flex items-center justify-center gap-1">
          Made with <Heart className="w-4 h-4 fill-pink-600 text-pink-600" /> for cozy souls
        </p>
      </div>
    </footer>
  )
}