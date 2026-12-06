
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {

  const { cartCount } = useCart();

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        ShopEase
      </Link>

      <nav>
        <Link to="/">Home</Link>

        <Link to="/cart" className="cart-link">
          🛒 Cart
          <span className="cart-badge">{cartCount}</span>
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
