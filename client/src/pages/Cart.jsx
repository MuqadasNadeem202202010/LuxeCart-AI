import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";


function Cart() {

  const navigate = useNavigate();


  const cart =
    JSON.parse(localStorage.getItem("cart")) || [];



  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * (item.quantity || 1),
    0
  );



  return (
    <>

      <Navbar />



      <div className="min-h-screen bg-slate-950 p-4 md:p-10">



        <h1 className="text-white text-3xl md:text-5xl font-bold text-center mb-10">
          Shopping Cart
        </h1>




        <div className="max-w-5xl mx-auto">



          {cart.length === 0 ? (


            <h2 className="text-white text-center text-2xl">
              Cart Is Empty
            </h2>



          ) : (


            <>


              {cart.map((item, index) => (


                <div
                  key={index}
                  className="bg-slate-900 p-5 rounded-3xl mb-5 flex flex-col md:flex-row items-center justify-between gap-5"
                >




                  <div className="flex items-center gap-5 w-full">



                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 md:w-32 md:h-32 object-contain bg-white rounded-2xl p-2"
                    />





                    <div>



                      <h2 className="text-white text-xl md:text-2xl font-bold">
                        {item.name}
                      </h2>





                      <p className="text-green-400">
                        Rs. {(item.price * (item.quantity || 1)).toLocaleString()}
                      </p>






                      <div className="flex items-center gap-4 mt-3">





                        <button
                          onClick={() => {


                            const updatedCart = [...cart];



                            if ((updatedCart[index].quantity || 1) > 1) {

                              updatedCart[index].quantity -= 1;

                            }



                            localStorage.setItem(
                              "cart",
                              JSON.stringify(updatedCart)
                            );



                            window.location.reload();


                          }}
                          className="bg-red-600 text-white px-3 py-1 rounded-lg"
                        >
                          -
                        </button>






                        <span className="text-white text-xl">
                          {item.quantity || 1}
                        </span>






                        <button
                          onClick={() => {


                            const updatedCart = [...cart];



                            updatedCart[index].quantity =
                              (updatedCart[index].quantity || 1) + 1;



                            localStorage.setItem(
                              "cart",
                              JSON.stringify(updatedCart)
                            );



                            window.location.reload();



                          }}
                          className="bg-green-600 text-white px-3 py-1 rounded-lg"
                        >
                          +
                        </button>




                      </div>



                    </div>




                  </div>






                  <button
                    onClick={() => {


                      const updatedCart = cart.filter(
                        (_, i) => i !== index
                      );



                      localStorage.setItem(
                        "cart",
                        JSON.stringify(updatedCart)
                      );



                      window.location.reload();



                    }}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl w-full md:w-auto"
                  >
                    ✕ Remove
                  </button>





                </div>



              ))}







              <div className="bg-slate-900 p-6 rounded-3xl">





                <h2 className="text-white text-2xl md:text-3xl font-bold mb-4">
                  Total: Rs. {total.toLocaleString()}
                </h2>






                <button
                  onClick={() => navigate("/checkout")}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-2xl w-full md:w-auto"
                >
                  Proceed To Checkout
                </button>





              </div>





            </>



          )}



        </div>



      </div>



    </>
  );
}


export default Cart;