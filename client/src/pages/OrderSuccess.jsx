import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function OrderSuccess() {
  const orderId = Math.floor(Math.random() * 1000000);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
        <div className="bg-slate-900 p-10 rounded-3xl text-center max-w-2xl w-full">

          <div className="text-8xl mb-6">
            🎉
          </div>


          <h1 className="text-green-400 text-5xl font-bold mb-4">
            Order Placed Successfully!
          </h1>


          <p className="text-white text-xl mb-3">
            Order ID: #{orderId}
          </p>


          <p className="text-green-400 text-lg mb-6">
            Estimated Delivery: 2 - 4 Business Days 🚚
          </p>


          <p className="text-gray-300 text-lg mb-8">
            Thank you for shopping with LuxeCart AI.
            Your order has been received and is being processed.
          </p>


          <div className="text-7xl mb-8">
            📦 🛒 🚚
          </div>


          <Link
            to="/shop"
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-2xl"
          >
            Continue Shopping
          </Link>


        </div>
      </div>
    </>
  );
}

export default OrderSuccess;