import React, { useState, useMemo, useCallback } from "react";
import "./ShoppingCart.css";

function ShoppingCart() {
const [products] = useState([
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    image: "assets.item/laptopimage.jpeg",
  },
  {
    id: 2,
    name: "Phone",
    price: 20000,
    image: "assets.item/mobile.jpeg",
  },
  {
    id: 3,
    name: "Mouse",
    price: 3000,
    image: "assets.item/mouse.jpeg",
  },
  {
    id: 4,
    name: "Keyboard",
    price: 1500,
    image: "assets.item/keyboard.jpeg",
  },
]);

  const [cart, setCart] = useState([]);

  const addToCart = useCallback((product) => {
    setCart((prevCart) => [...prevCart, product]);
  }, []);

  const removeFromCart = useCallback((index) => {
    setCart((prevCart) =>
      prevCart.filter((_, i) => i !== index)
    );
  }, []);

  const totalPrice = useMemo(() => {
    return cart.reduce((total, item) => total + item.price, 0);
  }, [cart]);

  return (
    <div className="container">
      <h1 className="title">🛒 Shopping Cart</h1>

      <div className="products">
        {products.map((product) => (
          <div key={product.id} className="product-card">
          <img
  src={product.image}
  alt={product.name}
/>

            <div className="product-info">
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>

              <button
                className="add-btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-section">
        <h2 className="cart-title">Cart Items</h2>

        {cart.length === 0 ? (
          <p className="empty">Your cart is empty 😔</p>
        ) : (
          cart.map((item, index) => (
            <div key={index} className="cart-item">
              <div>
                <h4>{item.name}</h4>
                <p>₹{item.price}</p>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(index)}
              >
                Remove
              </button>
            </div>
          ))
        )}

        <h2 className="total">
          Total: ₹{totalPrice.toLocaleString()}
        </h2>
      </div>
    </div>
  );
}

export default ShoppingCart;