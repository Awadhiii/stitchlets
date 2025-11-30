import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="block group">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden transition transform hover:scale-105">
        <img src={product.image} alt={product.name} className="w-full h-80 object-cover" />
        <div className="p-6 text-center">
          <h3 className="text-xl font-medium text-gray-800">{product.name}</h3>
          <p className="text-2xl font-handwriting text-pink-600 mt-2">₹{product.price}</p>
        </div>
      </div>
    </Link>
  )
}