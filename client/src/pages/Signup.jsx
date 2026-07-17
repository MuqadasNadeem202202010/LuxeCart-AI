import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSignup = () => {
    if (
      name === "" ||
      email === "" ||
      password === "" ||
      confirmPassword === ""
    ) {
      setMessage("Please fill all fields");
      setIsSuccess(false);
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      setIsSuccess(false);
      return;
    }

    setMessage("Account Created Successfully ✅");
    setIsSuccess(true);

    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Confirm Password:", confirmPassword);
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
        <div className="bg-slate-900 p-10 rounded-3xl w-full max-w-md shadow-2xl">

          <h1 className="text-white text-4xl font-bold mb-8 text-center">
            Create Account
          </h1>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-4 rounded-xl mb-4 bg-slate-800 text-white outline-none"
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-4 rounded-xl mb-4 bg-slate-800 text-white outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 rounded-xl mb-4 bg-slate-800 text-white outline-none"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full p-4 rounded-xl mb-4 bg-slate-800 text-white outline-none"
          />

          <button
            onClick={handleSignup}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-xl mb-4"
          >
            Create Account
          </button>

          <p
            className={`text-center mb-4 ${
              isSuccess ? "text-green-400" : "text-red-400"
            }`}
          >
            {message}
          </p>

          <p className="text-center text-gray-400">
            Already have an account?

            <Link
              to="/login"
              className="text-purple-500 ml-2 hover:text-purple-400"
            >
              Login
            </Link>
          </p>

        </div>
      </div>
    </>
  );
}

export default Signup;