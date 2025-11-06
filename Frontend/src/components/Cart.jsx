import React, { useEffect, useState } from "react";
import { getCart, addToCart, removeFromCart, clearCart } from "../api/cartAPI";

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const data = await getCart();
      setCart(data.items || []);
    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };

  const handleAdd = async (productId) => {
    await addToCart(productId, 1);
    fetchCart();
  };

  const handleRemove = async (productId) => {
    await removeFromCart(productId);
    fetchCart();
  };

  const handleClear = async () => {
    await clearCart();
    setCart([]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Your Cart</h1>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item) => (
          <div key={item.product._id} style={{ marginBottom: "10px" }}>
            <strong>{item.product.name}</strong> — Qty: {item.quantity}
            <button onClick={() => handleRemove(item.product._id)}>❌</button>
          </div>
        ))
      )}

      <button onClick={() => handleAdd("PRODUCT_ID_HERE")}>Add Item</button>
      <button onClick={handleClear}>Clear Cart</button>
    </div>
  );
};

export default Cart;
