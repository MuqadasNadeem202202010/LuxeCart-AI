import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("isLoggedIn");

    navigate("/login");
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
        <div className="bg-slate-900 p-10 rounded-3xl shadow-2xl w-full max-w-lg text-center">

          <h1 className="text-white text-5xl font-bold mb-6">
            Welcome, {user?.name} 👋
          </h1>

          <p className="text-gray-300 text-lg mb-2">
            Email: {user?.email}
          </p>

          <p className="text-green-400 mb-8">
            Successfully Logged In ✅
          </p>

          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-xl"
          >
            Logout
          </button>

        </div>
      </div>
    </>
  );
}

export default Dashboard;