// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/client/Index";
import Cart from "./pages/client/Cart";
import Login from "./pages/Login";
import AppLayout from "./components/global/AppLayout";
import Product from "./pages/client/Product";
import SignUp from "./pages/SignUp";
import Index from "./pages/client/Index"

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
        <Route path="/signup" element={<SignUp />} />
        

      </Routes>
  );
};

export default App;
