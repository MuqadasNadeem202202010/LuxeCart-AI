import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";


import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";

import Wishlist from "./pages/Wishlist";
import Orders from "./pages/Orders";
import About from "./pages/About";
import Contact from "./pages/Contact";



function App() {


  const isLoggedIn =
    localStorage.getItem("isLoggedIn") === "true";



  return (

    <BrowserRouter>


      <Routes>


        <Route 
          path="/" 
          element={<Home />} 
        />



        <Route 
          path="/login" 
          element={<Login />} 
        />



        <Route 
          path="/signup" 
          element={<Signup />} 
        />



        <Route 
          path="/dashboard" 
          element={<Dashboard />} 
        />



        <Route
          path="/shop"
          element={
            isLoggedIn ? (
              <Shop />
            ) : (
              <Navigate to="/login" />
            )
          }
        />



        <Route
          path="/product-details"
          element={<ProductDetails />}
        />



        <Route
          path="/cart"
          element={<Cart />}
        />



        <Route
          path="/checkout"
          element={<Checkout />}
        />



        <Route
          path="/order-success"
          element={<OrderSuccess />}
        />



        <Route
          path="/wishlist"
          element={<Wishlist />}
        />



        <Route
          path="/orders"
          element={<Orders />}
        />



        <Route
          path="/about"
          element={<About />}
        />



        <Route
          path="/contact"
          element={<Contact />}
        />



      </Routes>


    </BrowserRouter>

  );
}


export default App;