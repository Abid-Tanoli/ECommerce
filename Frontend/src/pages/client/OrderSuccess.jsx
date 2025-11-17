import React from "react";
import { useLocation } from "react-router-dom";

const OrderSuccess = () => {
  const { state } = useLocation();
  const order = state?.order;

  return (
    <div className="text-center mt-10">
      <h1 className="text-3xl font-bold text-green-600">✅ Order Successful!</h1>
      {order ? (
        <>
          <p className="mt-4">Order ID: {order._id}</p>
          <p>Total Price: Rs. {order.totalPrice}</p>
        </>
      ) : (
        <p>No order data found.</p>
      )}
    </div>
  );
};

export default OrderSuccess;
