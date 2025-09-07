import { API_URL } from "../../api";

const Cart = ({
  cartItems,
  add,
  remove,
  removeFromCart,
  onCheckout,
  onClose,
}) => {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCartImageError = (e) => {
    if (!e.target.src.includes("placeholder")) {
      e.target.src =
        "https://via.placeholder.com/80x80/DEB887/8B4513?text=Atta";
    }
  };

  return (
    <div className="cart-overlay">
      <div className="cart">
        <div className="cart-header">
          <h2>Shopping Cart</h2>
          <button onClick={onClose} className="close-btn">
            ×
          </button>
        </div>
        <div className="cart-items">
          {cartItems.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            cartItems.map((item) => (
              <div key={item._id} className="cart-item">
                <img
                  src={`${API_URL.replace("/api", "")}/uploads/${item.image}`}
                  alt={item.name}
                  onError={handleCartImageError}
                />
                <div className="item-details">
                  <h4>{item.name}</h4>
                  <p>
                    ₹{item.price} × {item.quantity}
                  </p>
                </div>
                <div className="quantity-controls">
                  <button onClick={() => remove(item._id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => add(item._id)}>+</button>
                </div>
                <button
                  onClick={() => removeFromCart(item._id)}
                  className="remove-btn"
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>
        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="total">Total: ₹{total.toFixed(2)}</div>
            <button onClick={onCheckout} className="checkout-btn">
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
