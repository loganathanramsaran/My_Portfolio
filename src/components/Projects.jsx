import React from "react";

export default function Projects() {
  const projects = [
    {
      name: "Vehicle Rental App",
      description: "A MERN-based app for booking and listing vehicles with Razorpay integration.",
      link: "https://github.com/loganathanramsaran/Vehicle_Rental_App",
    },
    {
      name: "Notes App",
      description: "A modern React note app with pin, archive, trash, search, theming, and localStorage support.",
      link: "https://github.com/loganathanramsaran/Notes_Apk",
    },
    {
      name: "Kanban Board App",
      description: "A sleek, responsive Kanban board built with React, Tailwind CSS, and react-beautiful-dnd.",
      link: "https://github.com/loganathanramsaran/Kanban_Board_APK",
    },
    {
      name: "Movie App",
      description: "A sleek, responsive Layout Movie Watch app built with React, Tailwind CSS, and react-beautiful-dnd.",
      link: "https://github.com/loganathanramsaran/Movie-Search-App",
    },
    {
      name: "Portfolio Website",
      description: "Personal portfolio built using React and TailwindCSS.",
      link: "#",
    },
  ];

  return (
    <section id="projects" className="py-16 text-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-8">Projects</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-blue-950 shadow-lg rounded-lg p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-3">{project.name}</h3>
              <p className="text-gray-400 mb-4">{project.description}</p>
              <a href={project.link} className="text-blue-600 font-medium hover:underline">View Project</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
