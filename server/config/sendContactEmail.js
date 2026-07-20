const nodemailer = require("nodemailer");

const sendContactEmail = async (name, email, message) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    subject: "📩 New Contact Message",
    text: `
Customer Name:
${name}

Customer Email:
${email}

Message:
${message}
`,
  });
};

module.exports = sendContactEmail;