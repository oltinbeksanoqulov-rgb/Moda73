import { useParams } from "react-router-dom";

import { products } from "../data/products";

export default function Product({ onAdd }) {
  const { id } = useParams();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return <h2>Mahsulot topilmadi</h2>;
  }

  return (
    <main className="container detail-page">
      <img src={product.image} alt={product.name} />

      <div className="detail-div">
        <p>{product.category}</p>

        <h1>{product.name}</h1>

        <h2>
          {product.price.toLocaleString("uz-UZ")}
          {" so‘m"}
        </h2>

        <p>Moda73 kolleksiyasidan zamonaviy va qulay mahsulot.</p>

        <button className="main-btn" onClick={() => onAdd(product)}>
          Savatchaga qo‘shish
        </button>
      </div>
    </main>
  );
}
