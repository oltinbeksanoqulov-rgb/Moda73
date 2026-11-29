import ProductCard from "../components/ProductCard";

export default function Favorites({ products, favorites, onFavorite, onAdd }) {
  const favoriteProducts = products.filter((product) =>
    favorites.includes(product.id),
  );

  return (
    <main className="container page">
      <h1>Sevimlilar</h1>

      <div className="products-grid">
        {favoriteProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAdd={onAdd}
            onFavorite={onFavorite}
            isFavorite={true}
          />
        ))}
      </div>

      {favoriteProducts.length === 0 && <p>Sevimli mahsulotlar mavjud emas.</p>}
    </main>
  );
}
