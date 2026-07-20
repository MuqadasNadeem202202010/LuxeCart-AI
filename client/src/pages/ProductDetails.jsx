import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import Navbar from "../components/Navbar";

function ProductDetails() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const [cartMessage, setCartMessage] = useState(false);
  const [wishlistMessage, setWishlistMessage] = useState(false);

  if (!state) {
    return (
      <>
        <Navbar />

        <div className="min-h-screen bg-slate-950 flex items-center justify-center">
          <h1 className="text-white text-2xl md:text-4xl font-bold text-center">
            No Product Selected
          </h1>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 md:p-10">
        <div className="bg-slate-900 p-5 md:p-8 rounded-3xl max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 relative">
          <button
            onClick={() => navigate("/shop")}
            className="absolute top-3 right-3 text-white text-2xl md:text-3xl hover:text-red-400"
          >
            ✕
          </button>

          <img
            src={state.image}
            alt={state.name}
            className="w-full h-64 md:h-auto object-contain rounded-2xl bg-white p-4"
          />

          <div>
            <h1 className="text-white text-2xl md:text-4xl font-bold mb-4">
              {state.name}
            </h1>

            <p className="text-green-400 text-xl md:text-2xl mb-4">
              Rs. {state.price.toLocaleString()}
            </p>

            <p className="text-gray-300 mb-4">
              Category: {state.category}
            </p>

            <p className="text-gray-300 mb-6">
              {state.description}
            </p>

            {cartMessage && (
              <div className="mb-4 p-4 bg-green-600 rounded-2xl text-white text-center">
                🎉 Product Added To Cart Successfully 🛒
              </div>
            )}

            {wishlistMessage && (
              <div className="mb-4 p-4 bg-pink-600 rounded-2xl text-white text-center">
                ❤️ Added To Wishlist Successfully
              </div>
            )}

            <div className="flex flex-col md:flex-row gap-3">
              <button
                onClick={() => {
                  const cart =
                    JSON.parse(localStorage.getItem("cart")) || [];

                  cart.push({
                    ...state,
                    quantity: 1,
                  });

                  localStorage.setItem(
                    "cart",
                    JSON.stringify(cart)
                  );

                  setCartMessage(true);

                  setTimeout(() => {
                    setCartMessage(false);
                    navigate("/cart");
                  }, 1500);
                }}
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-2xl w-full md:w-auto"
              >
                Add To Cart
              </button>

              <button
                onClick={() => {
                  const wishlist =
                    JSON.parse(localStorage.getItem("wishlist")) || [];

                  wishlist.push(state);

                  localStorage.setItem(
                    "wishlist",
                    JSON.stringify(wishlist)
                  );

                  setWishlistMessage(true);

                  setTimeout(() => {
                    setWishlistMessage(false);
                  }, 2000);
                }}
                className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-2xl w-full md:w-auto"
              >
                ❤️ Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductDetails;