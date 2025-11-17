import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createOrder } from "../services/orderApi";
import { getCart, addToCart, removeFromCart } from "../services/cartApi";
import CartItem from "../../components/CartItems";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [shippingAddress, setShippingAddress] = useState({ address: "", city: "", postalCode: "", country: "" });
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");

  const [subtotal, setSubtotal] = useState(0);
  const [shipping, setShipping] = useState(0);
  const [tax, setTax] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const data = await getCart();
      const items = Array.isArray(data) ? data[0]?.items : data.items;
      setCart(items || []);
      calculateTotals(items || []);
    } catch (err) {
      console.error(err);
    }
  };

  const calculateTotals = (items) => {
    const newSubtotal = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
    const newShipping = newSubtotal > 5000 ? 0 : 200;
    const newTax = parseFloat((newSubtotal * 0.1).toFixed(2));
    const newTotal = newSubtotal + newShipping + newTax;
    setSubtotal(newSubtotal);
    setShipping(newShipping);
    setTax(newTax);
    setTotal(newTotal);
  };

  const handleIncrease = (productId) => {
    const updatedCart = cart.map((item) => {
      if (item.product._id === productId && item.qty < item.product.stock) {
        addToCart(productId, 1);
        return { ...item, qty: item.qty + 1 };
      }
      return item;
    });
    setCart(updatedCart);
    calculateTotals(updatedCart);
  };

  const handleDecrease = (productId) => {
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
    calculateTotals(updatedCart);
  };

  const handleRemove = (productId) => {
    removeFromCart(productId);
    const updatedCart = cart.filter((i) => i.product._id !== productId);
    setCart(updatedCart);
    calculateTotals(updatedCart);
  };

  const handleChange = (e) => setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cart.length) return alert("Cart is empty!");
    try {
      const res = await createOrder({ shippingAddress, paymentMethod });
      alert("✅ Order placed successfully!");
      navigate("/order-success", { state: { order: res } });
    } catch (err) {
      console.error(err);
      alert("Order failed. Please try again.");
    }
  };

  return (
    <div className="w-200 p-6 mt-10 bg-gray-100 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Checkout</h2>

      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-2">Your Cart</h3>
        {cart.length === 0 ? <p>Cart is empty</p> : (
          <div className="space-y-2 border p-4 rounded bg-white">
            {cart.map(item => (
              <CartItem
                key={item.product._id}
                item={item}
                onIncrease={handleIncrease}
                onDecrease={handleDecrease}
                onRemove={handleRemove}
              />
            ))}

            <div className="mt-4 border-t pt-2 space-y-1">
              <div className="flex justify-between"><span>Subtotal:</span><span>Rs {subtotal}</span></div>
              <div className="flex justify-between"><span>Shipping:</span><span>Rs {shipping}</span></div>
              <div className="flex justify-between"><span>Tax (10%):</span><span>Rs {tax}</span></div>
              <div className="flex justify-between font-bold text-lg"><span>Total:</span><span>Rs {total}</span></div>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Shipping inputs */}
        {["address","city","postalCode","country"].map(field => (
          <div key={field}>
            <label className="block mb-1 font-semibold">{field.charAt(0).toUpperCase() + field.slice(1)}</label>
            <input type="text" name={field} value={shippingAddress[field]} onChange={handleChange} required className="w-full border p-2 rounded" />
          </div>
        ))}

        <div>
          <label className="block mb-1 font-semibold">Payment Method</label>
          <select value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)} className="w-full border p-2 rounded">
            <option value="Cash on Delivery">Cash on Delivery</option>
            <option value="Credit Card">Credit Card</option>
          </select>
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700 transition" disabled={cart.length === 0}>Place Order</button>
      </form>
    </div>
  );
};

export default CheckoutPage;
