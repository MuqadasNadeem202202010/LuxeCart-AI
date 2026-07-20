import { useState } from "react";
import Navbar from "../components/Navbar";

function Orders() {
  const orders =
    JSON.parse(localStorage.getItem("orders")) || [];

  const [showModal, setShowModal] = useState(false);
  const [reason, setReason] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 p-4 md:p-10">
        <h1 className="text-white text-3xl md:text-5xl font-bold text-center mb-10">
          📦 My Orders
        </h1>

        {orders.length === 0 ? (
          <h2 className="text-white text-center text-2xl">
            No Orders Yet
          </h2>
        ) : (
          orders.map((order, index) => (
            <div
              key={index}
              className="bg-slate-900 p-4 md:p-6 rounded-3xl mb-6"
            >
              <h2 className="text-white text-xl md:text-2xl font-bold mb-2 break-words">
                Order {index + 1} | #{order.orderId}
              </h2>

              <p className="text-gray-300 mb-2">
                Customer: {order.name}
              </p>

              <p className="text-green-400 font-semibold mb-3">
                Total: Rs. {(order.total || 0).toLocaleString()}
              </p>

              <p className="text-yellow-400 mb-4">
                Status: Processing ✅
              </p>

              <button
                onClick={() => {
                  setSelectedOrder({
                    order,
                    index,
                  });
                  setShowModal(true);
                }}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl mb-4 w-full md:w-auto"
              >
                🗑️ Cancel Order
              </button>

              <div className="space-y-2">
                {order.cart?.map((item, i) => (
                  <div
                    key={i}
                    className="flex flex-col md:flex-row items-center gap-4 bg-slate-800 p-3 rounded-xl"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 md:w-16 md:h-16 object-contain bg-white rounded-lg p-1"
                    />

                    <div className="text-center md:text-left">
                      <h3 className="text-white font-bold">
                        {item.name}
                      </h3>

                      <p className="text-green-400">
                        Rs. {(item.price || 0).toLocaleString()}
                      </p>

                      <p className="text-gray-400">
                        Qty: {item.quantity || 1}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}

        {showModal && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-slate-900 p-5 md:p-6 rounded-3xl w-full max-w-md mx-4">
              <h2 className="text-white text-2xl font-bold mb-4">
                Cancel Order
              </h2>

              {reason === "__submitted__" ? (
                <p className="text-green-400 mb-5 text-center">
                  ✅ Thank You! Your cancellation request has been submitted.
                </p>
              ) : (
                <textarea
                  value={reason}
                  onChange={(e) =>
                    setReason(e.target.value)
                  }
                  placeholder="Enter cancellation reason..."
                  className="w-full h-32 p-3 rounded-xl bg-slate-800 text-white mb-4"
                />
              )}

              {reason !== "__submitted__" && (
                <div className="flex flex-col md:flex-row gap-3">
                  <button
                    onClick={() => {
                      if (!reason.trim()) {
                        alert(
                          "Please enter a reason"
                        );
                        return;
                      }

                      fetch(
                        "http://localhost:5000/api/orders/cancel-order",
                        {
                          method: "POST",
                          headers: {
                            "Content-Type": "application/json",
                          },
                          body: JSON.stringify({
                            orderId:
                              selectedOrder.order.orderId,
                            reason,
                          }),
                        }
                      );

                      const updatedOrders =
                        orders.filter(
                          (_, i) =>
                            i !== selectedOrder.index
                        );

                      localStorage.setItem(
                        "orders",
                        JSON.stringify(updatedOrders)
                      );

                      setReason("__submitted__");

                      setTimeout(() => {
                        window.location.reload();
                      }, 2000);
                    }}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl"
                  >
                    Submit
                  </button>

                  <button
                    onClick={() => {
                      setShowModal(false);
                      setReason("");
                    }}
                    className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-xl"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Orders;