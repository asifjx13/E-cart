
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Cart from './pages/Cart'
import View from './pages/View'
import Wishlist from './pages/Wishlist'
import Pnf from './pages/Pnf'
import Footer from './Components/Footer'
import Home from './pages/Home'
function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/:id/view" element={<View />} />
          <Route path="/*" element={<Pnf />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;