import Navbar from "../components/Navbar";

function Wishlist() {
  const wishlist =
    JSON.parse(localStorage.getItem("wishlist")) || [];

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 p-4 md:p-10">
        <h1 className="text-white text-3xl md:text-5xl font-bold text-center mb-10">
          ❤️ My Wishlist
        </h1>

        {wishlist.length === 0 ? (
          <h2 className="text-white text-center text-2xl">
            No Wishlist Items
          </h2>
        ) : (
          <div className="max-w-5xl mx-auto">
            {wishlist.map((item, index) => (
              <div
                key={index}
                className="bg-slate-900 p-5 rounded-3xl mb-5 flex flex-col md:flex-row items-center justify-between gap-5"
              >
                <div className="flex flex-col md:flex-row items-center gap-5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 md:w-32 md:h-32 object-contain bg-white rounded-2xl p-2"
                  />

                  <div className="flex flex-col items-center md:items-start">
                    <h2 className="text-white text-xl md:text-2xl font-bold text-center md:text-left">
                      {item.name}
                    </h2>

                    <p className="text-green-400 text-center md:text-left">
                      Rs. {item.price.toLocaleString()}
                    </p>

                    <p className="text-gray-400 text-center md:text-left">
                      {item.category}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
                  <button
                    onClick={() => {
                      const cart =
                        JSON.parse(localStorage.getItem("cart")) || [];

                      cart.push({
                        ...item,
                        quantity: 1,
                      });

                      localStorage.setItem(
                        "cart",
                        JSON.stringify(cart)
                      );

                      window.location.href = "/cart";
                    }}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl w-full md:w-auto"
                  >
                    🛒 Add To Cart
                  </button>

                  <button
                    onClick={() => {
                      const updatedWishlist =
                        wishlist.filter(
                          (_, i) => i !== index
                        );

                      localStorage.setItem(
                        "wishlist",
                        JSON.stringify(updatedWishlist)
                      );

                      window.location.reload();
                    }}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl w-full md:w-auto"
                  >
                    ✕ Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Wishlist;