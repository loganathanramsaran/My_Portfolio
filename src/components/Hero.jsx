import React from "react";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center px-6  text-white relative">
      <div className="relative z-10 max-w-3xl">
        <h1 className="text-5xl md:text-7xl font-extrabold drop-shadow-lg">
          Hi, I’m a <span className="text-yellow-300">Full Stack Developer</span>
        </h1>
        <p className="mt-6 text-lg md:text-2xl text-gray-200">
          Building <span className="font-semibold">modern web apps</span> with MERN, TailwindCSS, and scalable backend systems 🚀
        </p>
        <a
          href="#projects"
          className="mt-8 inline-block px-8 py-3 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-lg font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition-transform duration-300"
        >
          View My Work
        </a>
      </div>
    </section>
  );
}
