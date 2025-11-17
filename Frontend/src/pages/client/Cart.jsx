// Cart.jsx
import React, { useEffect, useState } from "react";
import { getCart, addToCart, removeFromCart } from "../services/cartApi";
import { useNavigate } from "react-router-dom";
import CartItem from "../../components/CartItems";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const data = await getCart();
      const items = Array.isArray(data) ? data[0]?.items : data.items;
      setCart(items || []);
    } catch (error) {
      console.error("❌ Failed to load cart:", error);
    }
  };

  const handleIncrease = async (productId) => {
    const updatedCart = cart.map((item) => {
      if (item.product._id === productId && item.qty < item.product.stock) {
        addToCart(productId, 1);
        return { ...item, qty: item.qty + 1 };
      }
      return item;
    });
    setCart(updatedCart);
  };

  const handleDecrease = async (productId) => {
    const updatedCart = cart.map((item) => {
      if (item.product._id === productId) {
        if (item.qty === 1) {
          removeFromCart(productId);
          return null;
        } else {
          addToCart(productId, -1);
          return { ...item, qty: item.qty - 1 };
        }
      }
      return item;
    }).filter(Boolean);
    setCart(updatedCart);
  };

  const handleRemove = async (productId) => {
    await removeFromCart(productId);
    setCart(cart.filter((item) => item.product._id !== productId));
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">🛒 Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cart.map((item) => (
          <CartItem
            key={item.product._id}
            item={item}
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
            onRemove={handleRemove}
          />
        ))
      )}

      <div className="mt-6 text-right text-lg font-bold">Total: Rs {totalPrice}</div>

      <div className="flex justify-between mt-6">
        <button onClick={() => setCart([])} className="bg-red-600 text-white px-4 py-2 rounded">Empty Cart</button>
        <button onClick={() => navigate("/checkout")} className="bg-blue-600 text-white px-4 py-2 rounded">Checkout</button>
      </div>
    </div>
  );
};

export default Cart;
