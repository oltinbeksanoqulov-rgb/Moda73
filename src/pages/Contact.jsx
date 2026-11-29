import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");

  const [phone, setPhone] = useState("");

  const [message, setMessage] = useState("");

  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (!name || !phone) {
      return;
    }

    const messages = JSON.parse(localStorage.getItem("messages") || "[]");

    messages.push({
      name,
      phone,
      message,
    });

    localStorage.setItem("messages", JSON.stringify(messages));

    setSent(true);

    setName("");
    setPhone("");
    setMessage("");
  }

  return (
    <main className="container page">
      <h1>Biz bilan bog‘laning</h1>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Ismingiz"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="tel"
          placeholder="Telefon raqamingiz"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <textarea
          placeholder="Xabaringiz"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button className="main-btn" type="submit">
          Xabar yuborish
        </button>
      </form>

      {sent && <p className="success">Xabaringiz saqlandi!</p>}
    </main>
  );
}
