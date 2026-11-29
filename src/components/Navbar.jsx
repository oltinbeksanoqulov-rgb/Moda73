
import { Link } from "react-router-dom";
import { ShoppingBag, Heart } from "lucide-react";

export default function Navbar({
  cartCount,
  favoriteCount,
  darkMode,
  setDarkMode
}) {
  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <img src="https://i.postimg.cc/dL48ZYst/image-3e96ad34-removebg-preview.png" alt="Moda73 logo" />
      </Link>

      <nav>
        <Link to="/">Bosh sahifa</Link>
        <Link to="/catalog">Katalog</Link>
        <Link to="/about">Biz haqimizda</Link>
        <Link to="/contact">Aloqa</Link>
      </nav>

      <div className="nav-icons">
        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
          type="button"
        >
          {darkMode ? "☀️ Kun" : "🌑 Tun"}
        </button>

        <Link to="/favorites">
          <Heart size={20} />
          <span>{favoriteCount}</span>
        </Link>

        <Link to="/cart">
          <ShoppingBag size={20} />
          <span>{cartCount}</span>
        </Link>
      </div>
    </header>
  );
}
