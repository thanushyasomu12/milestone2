
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetails() {

  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();
        setProduct(data);

      } catch (err) {
        setError("Unable to load product details.");
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();

  }, [id]);

  if (loading) {
    return <h2 className="message">Loading product...</h2>;
  }

  if (error || !product) {
    return (
      <div className="message">
        <h2>{error || "Product not found"}</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <main className="details-page">

      <img src={product.image} alt={product.title} />

      <div className="details-content">

        <p className="category">{product.category}</p>

        <h1>{product.title}</h1>

        <h2>${product.price.toFixed(2)}</h2>

        <p>⭐ {product.rating?.rate} / 5</p>

        <h3>Description</h3>

        <p>{product.description}</p>

        <button onClick={() => addToCart(product)}>
          Add to Cart 🛒
        </button>

        <br /><br />

        <Link to="/">← Continue Shopping</Link>

      </div>

    </main>
  );
}

export default ProductDetails;
