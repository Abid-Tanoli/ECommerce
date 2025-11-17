import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { getProductById, getRelatedProducts } from "../services/productApi";
import { addToCart } from "../services/cartApi";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getProductById(id);
        setProduct(res);

        const relatedRes = await getRelatedProducts(id);
        setRelated(relatedRes);
      } catch (error) {
        console.error("Error fetching product details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    try {
      await addToCart(product._id, 1);
      alert(`${product.name} added to cart successfully!`);
    } catch (error) {
      console.error("Add to cart error:", error);
      alert("Failed to add item. Please login or try again.");
    }
  };

  if (loading)
    return <p className="text-center mt-10 text-gray-700 dark:text-gray-300">Loading product details...</p>;
  if (!product)
    return <p className="text-center mt-10 text-gray-700 dark:text-gray-300">Product not found.</p>;

  return (
    <>
    <div className="bg-gray-50 dark:bg-gray-900 w-400 h-160 text-gray-900 dark:text-white py-10 px-4 md:px-20 mt-15">
      {/* Product Main Section */}
      <div className="flex flex-col md:flex-row gap-10 items-start">
        {/* Product Image */}
        <div className="md:w-1/2">
          <img
            src={product.image}
            alt={product.name}
            className="w-full object-cover rounded-xl shadow-lg"
          />
        </div>

        {/* Product Info */}
        <div className="flex-1 flex flex-col gap-4">
          <h1 className="text-4xl font-bold">{product.name}</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Category: <span className="font-medium">{product.category}</span>
          </p>
          {product.brand && (
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Brand: <span className="font-medium">{product.brand}</span>
            </p>
          )}
          <p className="mt-4 text-gray-700 dark:text-gray-300">{product.description}</p>
          <h2 className="text-3xl font-semibold text-blue-600 mt-4">Rs. {product.price}</h2>

          <button
            onClick={handleAddToCart}
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 text-lg font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:hover:bg-blue-500 dark:focus:ring-blue-800 transition"
          >
            Add to Cart
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>


          {/* Related Products */}
      {related.length > 0 && (
        <div className="w-400 mt-16">
          <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-15">
            {related.map((item) => (
              <div
                key={item._id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition duration-300 p-4 flex flex-col items-center"
              >
                <img
                  src={item.image || "https://via.placeholder.com/300"}
                  alt={item.name}
                  className="w-full h-40 object-cover rounded-lg mb-3"
                />
                <h3 className="text-lg font-semibold text-blue-700 mb-1 text-center">{item.name}</h3>
                <p className="text-gray-600 dark:text-gray-400 font-medium mb-3">Rs. {item.price}</p>
                <button
                  onClick={() => navigate(`/product/${item._id}`)}
                  className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default ProductDetails;
