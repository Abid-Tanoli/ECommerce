// App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/client/Index";
import Cart from "./pages/client/Cart";
import Login from "./pages/Login";
import AppLayout from "./components/global/AppLayout";
import Product from "./pages/client/Product";
import Index from "./pages/client/Index"
import Register from "./pages/Register";

const App = () => {
  return (
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product" element={<Product />} />
          <Route path="/Index" element={<Index />} />
          
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        

      </Routes>
  );
};

export default App;
