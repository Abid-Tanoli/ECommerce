import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../../components/ProductCard";

const Product = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        setProducts(res.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="flex flex-wrap justify-center gap-6 p-6 bg-gray-50 dark:bg-gray-900">
      {products.length > 0 ? (
        products.map((product) => (
          <ProductCard
            key={product._id}
            image={product.image}
            title={product.name}
            category={product.category}
            brand={product.brand }
            amount={product.price}
            description={product.description}
          />
        ))
      ) : (
        <p className="text-gray-600 dark:text-gray-300 text-lg">
          Loading products...
        </p>
      )}
    </div>
  );
};

export default Product;
