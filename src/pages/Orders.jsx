import React, { useEffect, useState } from "react";
import axios from "axios";
import { backUrl } from "../App";
import toast from "react-hot-toast";
import { assets } from "../assets/assets";
import { GoPackageDependents } from "react-icons/go";

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    if (!token) {
      return null;
    }
    try {
      const res = await axios.post(
        backUrl + "/api/order/list",
        {},
        { headers: { token } }
      );
      if (res.data.success) {
        setOrders(res.data.orders);
        console.log(res.data.orders);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const statusHandler = async (e, orderId) => {
    try {
      const res = await axios.post(
        backUrl + "/api/order/status",
        { orderId, status: e.target.value },
        { headers: { token } }
      );
      if (res.data.success) {
        await fetchAllOrders();
        toast.success("Status updated successfully");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, [token]);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Order Page</h3>

      <div className="space-y-4">
        {orders.map((order, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className="w-15 h-15  mt-10 mr-2 bg-gray-100 rounded-lg flex items-center justify-center">
                <GoPackageDependents className=" text-3xl"/>
                </div>
              </div>

              {/* Items */}
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-2">Items:</h4>
                {order.items.map((item, index) => {
                  if (index === order.items.length - 1) {
                    return (
                      <p key={index} className="text-sm text-gray-700">
                        {item.name} X {item.quantity}{" "}
                        <span className="text-gray-500">({item.size})</span>
                      </p>
                    );
                  } else {
                    return (
                      <p key={index} className="text-sm text-gray-700">
                        {item.name} X {item.quantity}{" "}
                        <span className="text-gray-500">({item.size})</span>,
                      </p>
                    );
                  }
                })}
              </div>

              {/* Customer Info */}
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-2">Customer:</h4>
                <p className="text-sm text-gray-700 font-medium">
                  {order.address.firstName + " " + order.address.lastName}
                </p>
                <div className="text-sm text-gray-600 mt-1">
                  <p>{order.address.street + ","}</p>
                  <p>
                    {order.address.city +
                      ", " +
                      order.address.state +
                      ", " +
                      order.address.country +
                      ", " +
                      order.address.zipcode}
                  </p>
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  {order.address.phone}
                </p>
              </div>

              {/* Order Details */}
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-2">Details:</h4>
                <p className="text-sm text-gray-700">
                  Items: {order.items.length}
                </p>
                <p className="text-sm text-gray-700">
                  Method: {order.paymentMethod}
                </p>
                <p className="text-sm text-gray-700">
                  Payment: {order.payment ? "Done" : "Pending"}
                </p>
                <p className="text-sm text-gray-700">
                  Date: {new Date(order.date).toLocaleDateString()}
                </p>
                <p className="text-sm font-semibold text-gray-900 mt-1">
                  {order.amount} EG
                </p>
              </div>

              {/* Status */}
              <div className="flex-shrink-0 lg:w-48">
                <h4 className="font-semibold text-gray-900 mb-2">Status:</h4>
                <select onChange={(e)=>statusHandler(e,order._id)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  defaultValue={order.status}
                >
                  <option value="Order Placed">Order Placed</option>
                  <option value="Packing">Packing</option>
                  <option value="Shipping">Shipping</option>
                  <option value="Out for delivery">Out for delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
