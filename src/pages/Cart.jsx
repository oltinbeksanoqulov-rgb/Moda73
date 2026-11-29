export default function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="container page">
      <h1>Savatcha</h1>

      {cart.length === 0 && <p>Savatchangiz hozircha bo‘sh.</p>}

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.name} />

          <div>
            <h3>{item.name}</h3>

            <p>
              {item.price.toLocaleString("uz-UZ")}
              {" so‘m"}
            </p>

            <p>Miqdor: {item.quantity}</p>
          </div>

          <button onClick={() => removeFromCart(item.id)}>O‘chirish</button>
        </div>
      ))}

      <h2>
        Jami: {total.toLocaleString("uz-UZ")}
        {" so‘m"}
      </h2>
    </main>
  );
}
