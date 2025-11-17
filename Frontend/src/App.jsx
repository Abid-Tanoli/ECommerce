// App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/client/Index";
import Cart from "./pages/client/Cart";
import Login from "./pages/Login";
import AppLayout from "./components/global/AppLayout";
import Product from "./pages/client/Product";
import Index from "./pages/client/Index"
import Register from "./pages/Register";
import CheckoutPage from "./pages/client/CheckoutPage";
import OrderSuccess from "./pages/client/OrderSuccess";
import ProductDetails from "./pages/client/ProductDetails";

const App = () => {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product" element={<Product />} />
        <Route path="/Index" element={<Index />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/order-success" element={<OrderSuccess />} />


      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />


    </Routes>
  );
};

export default App;
