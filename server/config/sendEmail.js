const nodemailer = require("nodemailer");

const sendEmail = async (name, email) => {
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
    subject: "New User Registration",
    text: `
New User Registered

Name: ${name}
Email: ${email}
    `,
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;