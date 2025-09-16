import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-6">📩 Contact Me</h2>
        <p className="mb-8 text-lg">Let’s collaborate on something amazing!</p>
        <form className="grid gap-6 max-w-lg mx-auto bg-white/10 backdrop-blur-md p-8 rounded-xl shadow-lg">
          <input
            type="text"
            placeholder="Your Name"
            className="p-4 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-yellow-300 outline-none transition"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-4 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-yellow-300 outline-none transition"
          />
          <textarea
            placeholder="Your Message"
            rows="4"
            className="p-4 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-yellow-300 outline-none transition"
          ></textarea>
          <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-3 rounded-lg font-semibold shadow-md hover:scale-105 hover:shadow-xl transition">
            Send Message 🚀
          </button>
        </form>
      </div>
    </section>
  );
}
