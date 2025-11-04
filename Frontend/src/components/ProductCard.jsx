import React from "react";

const ProductCard = ({ image, title, category, brand, amount, description }) => {
  return (
    <div className="w-80 bg-blue-200 border border-gray-200 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 dark:bg-gray-800 dark:border-gray-700 mt-5 mb-8">
      <img
        className="rounded-t-lg w-full h-56 object-cover"
        src={image}
        alt={title}
      />
      <div className="p-5">
        <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white">
          {title}
        </h5>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
          <span className="font-semibold text-gray-700 dark:text-gray-300">Category:</span> {category}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
          <span className="font-semibold text-gray-700 dark:text-gray-300">Brand:</span> {brand}
        </p>
        <p className="text-sm text-gray-800 dark:text-gray-200 mb-3 line-clamp-3">
          {description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-blue-600 dark:text-blue-400">
            ${amount}
          </span>
          
          <button className="inline-flex items-center px-3 py-2 text-sm font-medium text-white mt-25 bg-blue-600 rounded-lg hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:hover:bg-blue-500 dark:focus:ring-blue-800 transition">
            Read more
            <svg
              className="w-3.5 h-3.5 ms-2"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 14 10"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 5h12m0 0L9 1m4 4L9 9"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
