import { useState } from "react";
import Navbar from "../components/Navbar";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 text-white px-4 md:px-6 py-10 md:py-16">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold text-center mb-6">
            Contact Us
          </h1>

          <p className="text-center text-gray-300 text-sm md:text-base mb-12">
            Have questions or need assistance? We're always here to help.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900 p-5 md:p-8 rounded-3xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">
                Get In Touch
              </h2>

              <p className="mb-4 text-base md:text-lg">
                📧 support@luxecartai.com
              </p>

              <p className="mb-4 text-base md:text-lg">
                📱 +92 312 3456789
              </p>

              <p className="text-base md:text-lg">
                📍 Islamabad, Pakistan
              </p>

              <div className="mt-8">
                <h3 className="text-lg md:text-xl font-bold mb-3">
                  Why Contact Us?
                </h3>

                <p className="text-gray-300 mb-2">
                  ✅ Order Tracking
                </p>

                <p className="text-gray-300 mb-2">
                  ✅ Product Information
                </p>

                <p className="text-gray-300 mb-2">
                  ✅ Returns & Refunds
                </p>

                <p className="text-gray-300">
                  ✅ Customer Support
                </p>
              </div>
            </div>

            <div className="bg-slate-900 p-5 md:p-8 rounded-3xl">
              {success && (
                <div className="bg-green-600 text-white p-4 rounded-xl mb-4 text-center">
                  ✅ Message Sent Successfully
                </div>
              )}

              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-4 mb-4 rounded-xl bg-slate-800 text-white"
              />

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-4 mb-4 rounded-xl bg-slate-800 text-white"
              />

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write Your Message"
                className="w-full h-40 p-4 mb-4 rounded-xl bg-slate-800 text-white"
              />

              <button
                onClick={async () => {
                  if (!name || !email || !message) {
                    alert("Please fill all fields");
                    return;
                  }

                  try {
                    const response = await fetch(
                      "http://localhost:5000/api/contact/send-message",
                      {
                        method: "POST",
                        headers: {
                          "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                          name,
                          email,
                          message,
                        }),
                      }
                    );

                    const data = await response.json();

                    if (response.ok) {
                      setSuccess(true);
                      setName("");
                      setEmail("");
                      setMessage("");

                      setTimeout(() => {
                        setSuccess(false);
                      }, 3000);
                    } else {
                      alert(data.message);
                    }
                  } catch (error) {
                    console.log(error);
                    alert("Failed to send message");
                  }
                }}
                className="w-full bg-purple-600 hover:bg-purple-700 py-4 rounded-xl font-semibold"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;