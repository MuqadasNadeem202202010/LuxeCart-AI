import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "../components/Navbar";

import iphone14 from "../assets/iphone14.jpg";
import iphone15 from "../assets/iphone15.jpg";
import iphone16 from "../assets/iphone16.jpg";
import iphone17 from "../assets/iphone17.jpg";
import s24ultra from "../assets/s24ultra.jpg";
import pixel6 from "../assets/pixel6.jpg";
import macbookair from "../assets/macbookair.jpg";
import macbookpro from "../assets/macbookpro.jpg";
import airpodspro from "../assets/airpodspro.jpg";
import sonyheadphones from "../assets/sonyheadphones.jpg";
import applewatch from "../assets/applewatch.jpg";
import galaxywatch from "../assets/galaxywatch.jpg";

function Shop() {
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState("All");

  const products = [
    {
      id: 1,
      name: "iPhone 15",
      price: 250000,
      category: "Mobile",
      image: iphone15,
      description:
        "Apple iPhone 15 with A16 Bionic chip, dynamic island and advanced camera system.",
    },
    {
      id: 2,
      name: "iPhone 14",
      price: 220000,
      category: "Mobile",
      image: iphone14,
      description:
        "Apple iPhone 14 with powerful performance, dual camera and premium design.",
    },
    {
      id: 3,
      name: "Samsung S24 Ultra",
      price: 280000,
      category: "Mobile",
      image: s24ultra,
      description:
        "Samsung flagship smartphone with AI features, S Pen and 200MP camera.",
    },
    {
      id: 4,
      name: "MacBook Air",
      price: 350000,
      category: "Laptop",
      image: macbookair,
      description:
        "Ultra thin Apple laptop powered by M3 chip with all day battery life.",
    },
    {
      id: 5,
      name: "MacBook Pro",
      price: 450000,
      category: "Laptop",
      image: macbookpro,
      description:
        "Professional Apple laptop for developers, designers and creators.",
    },
    {
      id: 6,
      name: "AirPods Pro",
      price: 75000,
      category: "Audio",
      image: airpodspro,
      description:
        "Premium wireless earbuds with active noise cancellation and spatial audio.",
    },
    {
      id: 7,
      name: "Sony Headphones",
      price: 65000,
      category: "Audio",
      image: sonyheadphones,
      description:
        "Industry leading noise cancelling headphones with deep bass and long battery life.",
    },
    {
      id: 8,
      name: "Apple Watch",
      price: 95000,
      category: "Watch",
      image: applewatch,
      description:
        "Smart watch with fitness tracking, notifications and health monitoring.",
    },
    {
      id: 9,
      name: "Galaxy Watch",
      price: 85000,
      category: "Watch",
      image: galaxywatch,
      description:
        "Samsung smart watch with health tracking and premium design.",
    },
    {
      id: 10,
      name: "Google Pixel 6",
      price: 180000,
      category: "Mobile",
      image: pixel6,
      description:
        "Google smartphone with excellent camera performance and clean Android experience.",
    },
    {
      id: 11,
      name: "iPhone 16",
      price: 290000,
      category: "Mobile",
      image: iphone16,
      description:
        "Latest Apple iPhone with improved performance, advanced camera and modern design.",
    },
    {
      id: 12,
      name: "iPhone 17",
      price: 340000,
      category: "Mobile",
      image: iphone17,
      description:
        "Next generation iPhone with powerful processor, premium design and upgraded features.",
    },
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 p-4 md:p-10">
        <h1 className="text-white text-3xl md:text-6xl font-bold text-center mb-10 md:mb-14">
          Shop Products
        </h1>

        {/* Category Buttons */}
        <div className="flex justify-center gap-2 md:gap-4 mb-10 flex-wrap">
          <button
            onClick={() => setSelectedCategory("All")}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 md:px-6 py-2 rounded-xl text-sm md:text-base"
          >
            All
          </button>

          <button
            onClick={() => setSelectedCategory("Mobile")}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 md:px-6 py-2 rounded-xl text-sm md:text-base"
          >
            Mobile
          </button>

          <button
            onClick={() => setSelectedCategory("Laptop")}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 md:px-6 py-2 rounded-xl text-sm md:text-base"
          >
            Laptop
          </button>

          <button
            onClick={() => setSelectedCategory("Audio")}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 md:px-6 py-2 rounded-xl text-sm md:text-base"
          >
            Audio
          </button>

          <button
            onClick={() => setSelectedCategory("Watch")}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 md:px-6 py-2 rounded-xl text-sm md:text-base"
          >
            Watch
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 justify-items-center">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-slate-900 p-5 md:p-6 rounded-3xl shadow-2xl w-full max-w-sm hover:scale-105 transition duration-300"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-56 md:h-72 object-contain bg-white rounded-2xl p-2"
              />

              <h2 className="text-white text-xl md:text-2xl font-bold mt-4">
                {product.name}
              </h2>

              <p className="text-green-400 text-lg">
                Rs. {product.price.toLocaleString()}
              </p>

              <p className="text-gray-400">
                {product.category}
              </p>

              <button
                onClick={() =>
                  navigate("/product-details", {
                    state: product,
                  })
                }
                className="w-full mt-5 bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-2xl font-semibold transition"
              >
                View Product
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Shop;