import iphone17 from "../assets/iphone17.jpg";
import macbookpro from "../assets/macbookpro.jpg";
import applewatch from "../assets/applewatch.jpg";
import airpodspro from "../assets/airpodspro.jpg";

function FeaturedProducts() {
  const products = [
    {
      name: "iPhone 17",
      image: iphone17,
      price: "Rs. 320,000",
    },
    {
      name: "MacBook Pro",
      image: macbookpro,
      price: "Rs. 450,000",
    },
    {
      name: "Apple Watch",
      image: applewatch,
      price: "Rs. 95,000",
    },
    {
      name: "AirPods Pro",
      image: airpodspro,
      price: "Rs. 65,000",
    },
  ];

  return (
    <section className="bg-slate-950 py-20">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-white text-4xl font-bold text-center mb-12">
          Featured Products
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          {products.map((product, index) => (
            <div
              key={index}
              className="bg-slate-900 rounded-3xl p-5 text-center"
            >
              {product.image}

              <h3 className="text-white text-xl font-bold mb-2">
                {product.name}
              </h3>

              <p className="text-green-400 mb-4">
                {product.price}
              </p>

              <button className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-xl">
                View Product
              </button>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default FeaturedProducts;