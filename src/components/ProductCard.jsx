import { Link } from "react-router-dom";

import { ShoppingBag, Heart } from "lucide-react";

export default function ProductCard({ product, onAdd, onFavorite, isFavorite,}) {
  return (
    <div className="product-card">
      <div className="product-image">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} />
        </Link>

        <span className="product-tag">{product.tag}</span>

        <button className="favorite-btn" onClick={() => onFavorite(product.id)}>
          <Heart size={20} fill={isFavorite ? "purple" : "none"} />
        </button>
      </div>

      <div className="product-info">
        <p>{product.category}</p>

        <h3>{product.name}</h3>

        <div className="product-bottom">
          <strong>
            {product.price.toLocaleString("uz-UZ")}
            {" so‘m"}
          </strong>

          <button className="add-btn" onClick={() => onAdd(product)}>
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
