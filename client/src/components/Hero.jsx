import heroImage from "../assets/hero.jpg";

function Hero() {
  return (
    <section className="bg-slate-950 text-white min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">

        <div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            Discover Luxury Fashion
          </h1>

          <p className="text-gray-300 text-lg mb-8">
            Shop premium fashion with AI powered recommendations
            and a world-class shopping experience.
          </p>

          <div className="flex gap-4">
            <button className="bg-purple-600 hover:bg-purple-700 px-8 py-4 rounded-xl font-semibold">
              Shop Collection
            </button>

            <button className="border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-black transition">
              Explore
            </button>
          </div>
        </div>

        <div>
  <img
    src={heroImage}
    alt="Luxury Fashion"
    className="w-[380px] h-[500px] object-cover rounded-3xl shadow-2xl border border-purple-500 mx-auto"
  />
</div>

      </div>
    </section>
  );
}

export default Hero;