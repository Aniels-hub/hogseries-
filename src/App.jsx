import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CartProvider } from './pages/CartContext';
import Layout from './pages/Layout';
import Home from './pages/Home';
import About from './pages/About'
import Contact from './pages/Contact'
import Menu from './pages/Menu'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

const App = () => {
  return (
    <CartProvider>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<Home />} />
          <Route path='About' element={<About />} />
          <Route path='Contact' element={<Contact />} />
          <Route path='Menu' element={<Menu />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </CartProvider>
    
  );
}

export default App