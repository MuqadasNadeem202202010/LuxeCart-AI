import Navbar from "../components/Navbar";

function About() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 text-white px-4 sm:px-6 py-10 md:py-16">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold text-center mb-4 md:mb-6">
            About LuxeCart AI
          </h1>

          <p className="text-gray-300 text-base md:text-lg text-center max-w-3xl mx-auto mb-10 md:mb-16">
            LuxeCart AI is a modern e-commerce platform designed to provide
            customers with premium products, secure shopping, fast delivery,
            and an intelligent online shopping experience.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-10 md:mb-16">
            <div className="bg-slate-900 p-5 md:p-6 rounded-3xl text-center border border-slate-800/50">
              <h2 className="text-3xl md:text-4xl mb-2 md:mb-3">📦</h2>
              <h3 className="text-lg md:text-xl font-bold">1000+</h3>
              <p className="text-gray-400 text-sm md:text-base">
                Orders Completed
              </p>
            </div>

            <div className="bg-slate-900 p-5 md:p-6 rounded-3xl text-center border border-slate-800/50">
              <h2 className="text-3xl md:text-4xl mb-2 md:mb-3">❤️</h2>
              <h3 className="text-lg md:text-xl font-bold">500+</h3>
              <p className="text-gray-400 text-sm md:text-base">
                Happy Customers
              </p>
            </div>

            <div className="bg-slate-900 p-5 md:p-6 rounded-3xl text-center border border-slate-800/50">
              <h2 className="text-3xl md:text-4xl mb-2 md:mb-3">⭐</h2>
              <h3 className="text-lg md:text-xl font-bold">4.9</h3>
              <p className="text-gray-400 text-sm md:text-base">
                Customer Rating
              </p>
            </div>

            <div className="bg-slate-900 p-5 md:p-6 rounded-3xl text-center border border-slate-800/50">
              <h2 className="text-3xl md:text-4xl mb-2 md:mb-3">🚚</h2>
              <h3 className="text-lg md:text-xl font-bold">Fast</h3>
              <p className="text-gray-400 text-sm md:text-base">
                Delivery Service
              </p>
            </div>
          </div>

          <div className="bg-slate-900 p-6 md:p-10 rounded-3xl border border-slate-800/50">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">
              Our Mission
            </h2>

            <p className="text-gray-300 leading-7 md:leading-8 text-base md:text-lg">
              Our mission is to make online shopping simple, secure, and
              enjoyable. We aim to provide high-quality products, excellent
              customer support, and innovative shopping solutions powered by
              modern technology.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default About;