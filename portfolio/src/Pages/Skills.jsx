import React from "react";
import { motion } from "framer-motion";

export default function Skills() {
  const categories = [
    {
      title: "MERN Stack",
      level: 85,
      subskills: ["React.js", "Next.js", "Node.js",  "Express.js", "MongoDB"],
    },
    {
      title: "Java Fullstack",
      level: 88,
      subskills: ["Java", "Spring Boot", "Hibernate", "Spring Security","Hibernate","spring Ai","Jdbc", "HTML5/CSS3/Tailwind", "JavaScript", "TypeScript"],
    },
    {
      title: "DevOps",
      level: 80,
      subskills: ["Docker", "Kafka", "Git/GitHub", "CI/CD"],
    },
    {
      title: "Cloud",
      level: 78,
      subskills: ["AWS S3", "AWS"],
    },
  ];

  return (
    <section id="skills" className="bg-black text-white py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-cyan-400 mb-12 text-center">
          Skills
        </h2>

        <div className="space-y-10">
          {categories.map((cat, idx) => (
            <div key={idx}>
              {/* Category name + percent */}
              <div className="flex justify-between mb-2">
                <h3 className="text-lg font-semibold text-purple-400">
                  {cat.title}
                </h3>
                
              </div>

              {/* Subskills (inline tags) */}
              <div className="mb-2 flex flex-wrap gap-2 text-xs text-gray-400">
                {cat.subskills.map((s, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 bg-gray-800 rounded-full border border-cyan-500/40"
                  >
                    {s}
                  </span>
                ))}
              </div>

              {/* Single bar per category */}
              <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${cat.level}%` }}
                  transition={{ duration: 1, delay: idx * 0.3 }}
                  viewport={{ once: true }}
                  className="h-3 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
