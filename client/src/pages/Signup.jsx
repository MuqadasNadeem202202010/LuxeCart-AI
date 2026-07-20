import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Signup() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);


  const handleSignup = async () => {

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


    try {

      const response = await fetch(
        "http://localhost:5000/api/users/signup",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
          }),
        }
      );


      const data = await response.json();


      setMessage(data.message);


      if (response.ok) {

        setIsSuccess(true);


        localStorage.setItem(
          "user",
          JSON.stringify({
            name,
            email,
          })
        );


        localStorage.setItem(
          "isLoggedIn",
          "true"
        );


        window.location.href = "/shop";


      } else {

        setIsSuccess(false);

      }


    } catch (error) {

      setMessage("Something went wrong");
      setIsSuccess(false);

    }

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
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            autoComplete="new-password"
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 rounded-xl mb-4 bg-slate-800 text-white outline-none"
          />


          <input
            type={showPassword ? "text" : "password"}
            placeholder="Confirm Password"
            value={confirmPassword}
            autoComplete="new-password"
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full p-4 rounded-xl mb-3 bg-slate-800 text-white outline-none"
          />


          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="text-purple-400 hover:text-purple-300 mb-4"
          >
            {showPassword ? "Hide Password" : "Show Password"}
          </button>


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