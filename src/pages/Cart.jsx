
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {

  const {
    cart,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart
  } = useCart();

  if (cart.length === 0) {
    return (
      <main className="empty-cart">
        <h1>🛒 Your Cart is Empty!</h1>
        <p>You haven't added any products yet.</p>
        <Link to="/">Continue Shopping</Link>
      </main>
    );
  }

  return (
    <main className="cart-page">

      <h1>Shopping Cart</h1>

      <section className="cart-items">

        {cart.map(item => (

          <article className="cart-item" key={item.id}>

            <img src={item.image} alt={item.title} />

            <div className="cart-info">

              <h3>{item.title}</h3>

              <p>${item.price.toFixed(2)}</p>

              <div className="quantity-controls">

                <button
                  onClick={() => decreaseQuantity(item.id)}
                  aria-label={`Decrease quantity of ${item.title}`}
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => increaseQuantity(item.id)}
                  aria-label={`Increase quantity of ${item.title}`}
                >
                  +
                </button>

              </div>

              <p>
                Item Total: ${(item.price * item.quantity).toFixed(2)}
              </p>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>

            </div>

          </article>

        ))}

      </section>

      <section className="cart-summary">

        <h2>Grand Total</h2>

        <h2>${cartTotal.toFixed(2)}</h2>

        <Link to="/">Continue Shopping</Link>

      </section>

    </main>
  );
}

export default Cart;
