import React from "react";

export default function Footer() {
  return (
    <footer className="text-gray-300 py-6 text-center relative border-t-4 border-gray-700">
      <p>© {new Date().getFullYear()} MyPortfolio. Built with ❤️ & TailwindCSS</p>
    </footer>
  );
}
