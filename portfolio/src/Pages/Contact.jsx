import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Github, Linkedin } from "lucide-react";
import emailjs from "emailjs-com"; // Make sure to install emailjs-com: npm i emailjs-com

export default function Contact() {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID", // replace with your EmailJS service ID
        "YOUR_TEMPLATE_ID", // replace with your EmailJS template ID
        formRef.current,
        "YOUR_PUBLIC_KEY" // replace with your EmailJS public key
      )
      .then(
        (result) => {
          setSuccess(true);
          setLoading(false);
          formRef.current.reset();
        },
        (error) => {
          setSuccess(false);
          setLoading(false);
          console.error(error.text);
        }
      );
  };

  return (
    <section id="contact" className="bg-black text-white py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <h2 className="text-5xl font-bold leading-tight bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
            Let’s Talk <br /> About Your Next Project
          </h2>
          <p className="text-gray-400">
            Whether you have a great idea, a collaboration, or just want to say hi — 
            my inbox is always open. Let’s build something extraordinary together.
          </p>

          {/* Contact Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="text-cyan-400" />
              <span className="text-gray-300">rushikeshkushare01@email.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="text-cyan-400" />
              <span className="text-gray-300">+91 8010153291</span>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex gap-6 pt-4">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-gray-900 border border-cyan-400/40 hover:scale-110 hover:bg-cyan-500/20 transition"
            >
              <Github size={28} className="text-cyan-400" />
            </a>
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-gray-900 border border-cyan-400/40 hover:scale-110 hover:bg-purple-500/20 transition"
            >
              <Linkedin size={28} className="text-cyan-400" />
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE FORM */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative p-8 rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-gray-900 to-black shadow-xl"
        >
          <h3 className="text-2xl font-semibold text-cyan-400 mb-6">Send Me a Message</h3>

          <form ref={formRef} onSubmit={sendEmail} className="space-y-5">
            {/* Name */}
            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-cyan-400 transition"
            />

            {/* Email */}
            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-cyan-400 transition"
            />

            {/* Message */}
            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              required
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-cyan-400 transition"
            ></textarea>

            {/* Button */}
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 15px rgba(34,211,238,0.6)" }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-cyan-400 to-purple-600 text-white font-semibold rounded-lg shadow-lg disabled:opacity-50"
            >
              {loading ? "Sending..." : "✉️ Send Message"}
            </motion.button>

            {/* Success/Error Message */}
            {success === true && <p className="text-green-400 mt-2">Message sent successfully!</p>}
            {success === false && <p className="text-red-500 mt-2">Failed to send message. Try again.</p>}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
