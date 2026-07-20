import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  const navClass =
    "bg-slate-800 hover:bg-purple-600 hover:text-white text-white px-3 py-3 rounded-xl transition duration-300";

  return (
    <nav className="bg-slate-950 text-white px-4 md:px-8 py-5 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Brand Logo */}
        <Link
          to="/"
          className="text-3xl md:text-4xl font-extrabold text-purple-500"
        >
          LuxeCart AI
        </Link>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl hover:text-purple-400 transition"
        >
          ☰
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-lg">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "bg-purple-600 text-white px-3 py-2 rounded-xl"
                  : navClass
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/shop"
              className={({ isActive }) =>
                isActive
                  ? "bg-purple-600 text-white px-3 py-2 rounded-xl"
                  : navClass
              }
            >
              Shop
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "bg-purple-600 text-white px-3 py-2 rounded-xl"
                  : navClass
              }
            >
              About
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? "bg-purple-600 text-white px-3 py-2 rounded-xl"
                  : navClass
              }
            >
              Contact
            </NavLink>
          </li>
        </ul>

        {/* Action Icons & Auth Buttons */}
        <div className="hidden md:flex gap-4 items-center">
          <Link
            to="/wishlist"
            className="hover:text-purple-400 transition"
          >
            ❤️ Wishlist ({wishlist.length})
          </Link>

          <Link
            to="/orders"
            className="hover:text-purple-400 transition"
          >
            📦 Orders ({orders.length})
          </Link>

          <Link
            to="/cart"
            className="hover:text-purple-400 transition"
          >
            🛒 Cart ({cart.length})
          </Link>

          {isLoggedIn ? (
            <button
              onClick={() => {
                localStorage.removeItem("user");
                localStorage.removeItem("isLoggedIn");
                window.location.href = "/login";
              }}
              className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-xl"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="hover:text-purple-400"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="bg-purple-600 hover:bg-purple-700 px-5 py-2 rounded-xl"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="md:hidden mt-6 flex flex-col gap-3 text-center bg-slate-900 p-4 rounded-2xl shadow-xl">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className={navClass}
          >
            Home
          </Link>

          <Link
            to="/shop"
            onClick={() => setMenuOpen(false)}
            className={navClass}
          >
            Shop
          </Link>

          <Link
            to="/about"
            onClick={() => setMenuOpen(false)}
            className={navClass}
          >
            About
          </Link>

          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className={navClass}
          >
            Contact
          </Link>

          <Link
            to="/wishlist"
            onClick={() => setMenuOpen(false)}
            className={navClass}
          >
            ❤️ Wishlist ({wishlist.length})
          </Link>

          <Link
            to="/orders"
            onClick={() => setMenuOpen(false)}
            className={navClass}
          >
            📦 Orders ({orders.length})
          </Link>

          <Link
            to="/cart"
            onClick={() => setMenuOpen(false)}
            className={navClass}
          >
            🛒 Cart ({cart.length})
          </Link>

          {isLoggedIn ? (
            <button
              onClick={() => {
                localStorage.removeItem("user");
                localStorage.removeItem("isLoggedIn");
                window.location.href = "/login";
              }}
              className="bg-red-600 hover:bg-red-700 px-4 py-3 rounded-xl"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="hover:text-purple-400"
              >
                Login
              </Link>

              <Link
                to="/signup"
                onClick={() => setMenuOpen(false)}
                className="bg-purple-600 hover:bg-purple-700 px-4 py-3 rounded-xl"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;