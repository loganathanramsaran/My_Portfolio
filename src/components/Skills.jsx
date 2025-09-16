import React from "react";

export default function Skills() {
  const skills = [
    "HTML", "CSS", "JavaScript", "React", "Node.js",
    "Express", "MongoDB", "TailwindCSS", "Git/GitHub"
  ];

  return (
    <section id="skills" className="py-20 text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-12">✨ My Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-blue-950 shadow-xl rounded-xl py-8 px-4 text-lg font-semibold hover:scale-105 hover:shadow-2xl hover:bg-gradient-to-r hover:from-blue-800 hover:to-purple-800 transition duration-300"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
