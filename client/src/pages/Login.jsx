import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (email === "" || password === "") {
      setMessage("Please fill all fields");
      setIsSuccess(false);
      return;
    }

    setMessage("Login Successful ✅");
    setIsSuccess(true);

    console.log("Email:", email);
    console.log("Password:", password);
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
        <div className="bg-slate-900 p-10 rounded-3xl w-full max-w-md shadow-2xl">

          <h1 className="text-white text-4xl font-bold mb-8 text-center">
            Login
          </h1>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-4 rounded-xl mb-4 bg-slate-800 text-white outline-none"
          />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 rounded-xl mb-2 bg-slate-800 text-white outline-none"
          />

          <button
            onClick={() => setShowPassword(!showPassword)}
            className="text-purple-400 mb-4"
          >
            {showPassword ? "Hide Password" : "Show Password"}
          </button>

          <button
            onClick={handleLogin}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-xl mb-4"
          >
            Login
          </button>

          <p
            className={`text-center mb-4 ${
              isSuccess ? "text-green-400" : "text-red-400"
            }`}
          >
            {message}
          </p>

          <p className="text-center text-gray-400">
            Don't have an account?

            <Link
              to="/signup"
              className="text-purple-500 ml-2 hover:text-purple-400"
            >
              Sign Up
            </Link>
          </p>

        </div>
      </div>
    </>
  );
}

export default Login;