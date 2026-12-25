import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'

import Products from './pages/Products'

const Rotas = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/product/:id" element={<Products />} />
    <Route />
  </Routes>
)

export default Rotas
