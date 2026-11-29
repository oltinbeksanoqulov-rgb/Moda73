import { Link } from "react-router-dom";

import ProductCard from "../components/ProductCard";

export default function Home({ products, favorites, onFavorite, onAdd }) {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="hero-label">MODA73 COLLECTION</p>

          <h1>
            O‘z uslubingni
            <br />
            <span>namoyon et.</span>
          </h1>

          <p>Har kuni uchun zamonaviy va qulay kiyimlar.</p>

          <Link to="/catalog" className="main-btn">
            Katalogni ko‘rish
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="https://i.postimg.cc/fy9j2pKB/MODA73-sən-uji-aldyndagy-stil'.png"
            alt="Moda73 fashion"
          />
        </div>
      </section>

      <section className="container">
        <div className="section-title">
          <div>
            <p>YANGI KOLLEKSIYA</p>

            <h2>Ommabop mahsulotlar</h2>
          </div>

          <Link to="/catalog">Barchasini ko‘r →</Link>
        </div>

        <div className="products-grid">
          {products.slice(0, 4).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={onAdd}
              onFavorite={onFavorite}
              isFavorite={favorites.includes(product.id)}
            />
          ))}
        </div>
      </section>
    </>
  );
}
