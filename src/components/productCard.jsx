
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {

  const { addToCart } = useCart();

  return (
    <article className="product-card">

      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />

        <h3>{product.title}</h3>
      </Link>

      <p className="price">${product.price.toFixed(2)}</p>

      <p className="rating">
        ⭐ {product.rating?.rate ?? "N/A"}
      </p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>

    </article>
  );
}

export default ProductCard;
