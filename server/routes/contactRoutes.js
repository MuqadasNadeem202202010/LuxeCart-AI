const express = require("express");
const sendContactEmail = require("../config/sendContactEmail");

const router = express.Router();

router.post("/send-message", async (req, res) => {
  try {
    const {
      name,
      email,
      message,
    } = req.body;

    await sendContactEmail(
      name,
      email,
      message
    );

    res.status(200).json({
      message: "Message Sent Successfully ✅",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
});

module.exports = router;