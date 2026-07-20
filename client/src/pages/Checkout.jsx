import { useState } from "react";
import Navbar from "../components/Navbar";


function Checkout() {


  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");

  const [loading, setLoading] = useState(false);




  const handleOrder = async () => {

    setLoading(true);


    try {


      const cart =
        JSON.parse(localStorage.getItem("cart")) || [];



      const response = await fetch(
        "http://localhost:5000/api/orders/place-order",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name,
            email,
            phone,
            address,
            city,
            cart,
          }),

        }
      );



      const data = await response.json();




      if (response.ok) {


        setLoading(false);



        const orders =
          JSON.parse(localStorage.getItem("orders")) || [];




        orders.push({

          orderId: Math.floor(
            Math.random() * 1000000
          ),

          name,

          email,

          phone,

          address,

          city,

          cart,


          total: cart.reduce(
            (sum, item) =>
              sum +
              item.price *
                (item.quantity || 1),
            0
          ),

        });




        localStorage.setItem(
          "orders",
          JSON.stringify(orders)
        );




        localStorage.removeItem("cart");




        window.location.href =
          "/order-success";



      } else {


        setLoading(false);

        alert(data.message);


      }



    } catch (error) {


      setLoading(false);

      console.log(error);

      alert("Something went wrong");


    }


  };






  return (

    <>

      <Navbar />



      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 md:p-10">



        <div className="bg-slate-900 p-5 md:p-8 rounded-3xl w-full max-w-lg">



          <h1 className="text-white text-3xl md:text-4xl font-bold text-center mb-8">
            Checkout
          </h1>





          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="w-full p-4 rounded-xl mb-4 bg-slate-800 text-white"
          />





          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full p-4 rounded-xl mb-4 bg-slate-800 text-white"
          />





          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value)
            }
            className="w-full p-4 rounded-xl mb-4 bg-slate-800 text-white"
          />





          <input
            type="text"
            placeholder="Address"
            value={address}
            onChange={(e) =>
              setAddress(e.target.value)
            }
            className="w-full p-4 rounded-xl mb-4 bg-slate-800 text-white"
          />





          <input
            type="text"
            placeholder="City"
            value={city}
            onChange={(e) =>
              setCity(e.target.value)
            }
            className="w-full p-4 rounded-xl mb-6 bg-slate-800 text-white"
          />






          <button
            onClick={handleOrder}
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-500 text-white py-4 rounded-xl"
          >

            {
              loading
                ? "📦 Processing Order..."
                : "Place Order"
            }

          </button>




        </div>




      </div>



    </>

  );

}


export default Checkout;