const nodemailer = require("nodemailer");

const sendOrderEmail = async (
  name,
  email,
  phone,
  address,
  city,
  cart
) => {

  const products = cart
    .map(
      (item) =>
        `${item.name} - Rs. ${item.price}`
    )
    .join("\n");


  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );


  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "noorsibgha445@gmail.com",
      pass: "agccyxrfbgkoxkjr",
    },
  });


  const mailOptions = {
    from: "noorsibgha445@gmail.com",
    to: "noorsibgha445@gmail.com",
    subject: "New Order Received 🛒",

    text: `
🛒 NEW ORDER RECEIVED

━━━━━━━━━━━━━━━━━━

👤 Customer Name:
${name}

📧 Email:
${email}

📱 Phone:
${phone}

🏠 Address:
${address}

🌍 City:
${city}

━━━━━━━━━━━━━━━━━━

📦 Products Ordered:

${products}

━━━━━━━━━━━━━━━━━━

💰 Total Amount:
Rs. ${total}

━━━━━━━━━━━━━━━━━━

LuxeCart AI
`,
  };


  await transporter.sendMail(mailOptions);
};


module.exports = sendOrderEmail;