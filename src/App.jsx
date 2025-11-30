import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { createContext, useState, useEffect } from 'react'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductPage from './pages/ProductPage'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import About from './pages/About'
import Contact from './pages/Contact'
import Orders from './pages/Orders'
import FAQ from './pages/FAQ'

export const CartContext = createContext()

function App() {
  // THIS IS THE MAGIC — basket remembers forever
  const [cart, setCart] = useState([])

  // When site opens → load cart from phone/laptop memory
  useEffect(() => {
    const savedCart = localStorage.getItem('stitchlets-basket')
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  // Every time cart changes → save it to memory
  useEffect(() => {
    localStorage.setItem('stitchlets-basket', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id)
      if (exists) {
        return prev.map(item => 
          item.id === product.id ? {...item, qty: item.qty + 1} : item
        )
      }
      return [...prev, {...product, qty: 1}]
    })
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, setCart }}>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/faq" element={<FAQ />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </CartContext.Provider>
  )
}

export default App