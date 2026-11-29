import { useState } from "react";

import ProductCard from "../components/ProductCard";

export default function Catalog({ products, favorites, onFavorite, onAdd }) {
  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("Barchasi");

  const categories = [
    "Barchasi",
    "Futbolka",
    "Hudi",
    "Kurtka",
    "Ko‘ylak",
    "Shim",
  ];

  const filteredProducts = products.filter((product) => {
    const searchMatch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const categoryMatch =
      category === "Barchasi" || product.category === category;

    return searchMatch && categoryMatch;
  });

  return (
    <main className="container page">
      <h1>Katalog</h1>

      <input
        className="search-input"
        type="text"
        placeholder="Mahsulot qidirish..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="categories">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "category active" : "category"}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAdd={onAdd}
            onFavorite={onFavorite}
            isFavorite={favorites.includes(product.id)}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && <p>Mahsulot topilmadi.</p>}
    </main>
  );
}
