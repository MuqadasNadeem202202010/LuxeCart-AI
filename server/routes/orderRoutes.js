const express = require("express");
const sendOrderEmail = require("../config/sendOrderEmail");

const router = express.Router();


// PLACE ORDER
router.post("/place-order", async (req, res) => {
  try {

    const {
      name,
      email,
      phone,
      address,
      city,
      cart,
    } = req.body;



    await sendOrderEmail(
      name,
      email,
      phone,
      address,
      city,
      cart
    );



    res.status(200).json({
      message: "Order Placed Successfully ✅",
    });



  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
});





// CANCEL ORDER
router.post("/cancel-order", async (req, res) => {

  try {

    const {
      orderId,
      reason,
    } = req.body;



    await sendOrderEmail(

      "ORDER CANCELLED",

      "Cancellation Request",

      "",

      "",

      "",

      [

        {
          name: `Order ID: ${orderId}`,
          price: 0,
        },


        {
          name: `Reason: ${reason}`,
          price: 0,
        },

      ]

    );



    res.status(200).json({

      message: "Cancellation Email Sent ✅",

    });



  } catch (error) {


    res.status(500).json({

      message: error.message,

    });


  }

});




module.exports = router;