import React, { useEffect, useState } from "react";
import { getCart, addToCart, removeFromCart } from "../../services/cartApi";

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const data = await getCart();
      setCart(data.items || []);
    } catch (error) {
      console.error("❌ Failed to load cart:", error.message);
    }
  };

  const handleAdd = async () => {
    try {
      await addToCart("PRODUCT_ID", 1);
      await fetchCart();
    } catch (error) {
      console.error("❌ Failed to add item:", error.message);
    }
  };

  const handleRemove = async (itemId) => {
    try {
      await removeFromCart(itemId);
      await fetchCart();
    } catch (error) {
      console.error("❌ Failed to remove item:", error.message);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cart.map((item) => (
          <div key={item._id} className="flex items-center justify-between border-b py-2">
            <span>
              {item.product?.name || "Unnamed Product"} — {item.quantity}
            </span>
            <button
              onClick={() => handleRemove(item._id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Remove
            </button>
          </div>
        ))
      )}

      <button
        onClick={handleAdd}
        className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
      >
        Add Item
      </button>
    </div>
  );
};

export default Cart;
