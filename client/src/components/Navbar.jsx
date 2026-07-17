import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-slate-950 text-white px-8 py-5 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        <h1 className="text-4xl font-extrabold text-purple-500">
          LuxeCart AI
        </h1>

        <ul className="flex gap-8 text-lg">
          <li>
            <Link to="/" className="hover:text-purple-400">
              Home
            </Link>
          </li>

          <li>
            <Link to="/" className="hover:text-purple-400">
              Shop
            </Link>
          </li>

          <li>
            <Link to="/" className="hover:text-purple-400">
              About
            </Link>
          </li>

          <li>
            <Link to="/" className="hover:text-purple-400">
              Contact
            </Link>
          </li>
        </ul>

        <div className="flex gap-4 items-center">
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
        </div>

      </div>
    </nav>
  );
}

export default Navbar;