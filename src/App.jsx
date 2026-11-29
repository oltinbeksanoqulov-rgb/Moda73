
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { products } from "./data/products";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Favorites from "./pages/Favorites";
import About from "./pages/About";
import Contact from "./pages/Contact";

export default function App() {
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);

  // Kun va tun rejimi
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") !== "light";
  });

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
    document.body.classList.toggle("light", !darkMode);

    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  function addToCart(product) {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function toggleFavorite(id) {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((item) => item !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  }

  return (
    <>
      <Navbar
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        favoriteCount={favorites.length}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              products={products}
              favorites={favorites}
              onFavorite={toggleFavorite}
              onAdd={addToCart}
            />
          }
        />

        <Route
          path="/catalog"
          element={
            <Catalog
              products={products}
              favorites={favorites}
              onFavorite={toggleFavorite}
              onAdd={addToCart}
            />
          }
        />

        <Route path="/product/:id" element={<Product onAdd={addToCart} />} />

        <Route
          path="/cart"
          element={<Cart cart={cart} removeFromCart={removeFromCart} />}
        />

        <Route
          path="/favorites"
          element={
            <Favorites
              products={products}
              favorites={favorites}
              onFavorite={toggleFavorite}
              onAdd={addToCart}
            />
          }
        />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  );
}
