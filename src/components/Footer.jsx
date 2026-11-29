import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <Link to="/" className="logo">
          Moda<span>73</span>
        </Link>

        <p>O‘z uslubingni namoyon et.</p>

        <p>© 2026 Moda73</p>
      </div>
    </footer>
  );
}
