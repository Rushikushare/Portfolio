import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function About() {
  const timeline = [
    {
      date: "2021 - 2025",
      title: "MVP KBTCOE",
      subtitle: "Bachelor of Engineering in IT",
    },
    {
      date: "2024",
      title: "Internship",
      subtitle: "Fullstack Developer at Alhansat Solutions",
    },
    {
      date: "Aug 2025 - Present",
      title: "Current Job",
      subtitle: "Software Developer at Pointmatrix IT Services",
    },
  ];

  const [projects, setProjects] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setProjects((prev) => (prev < 10 ? prev + 1 : 10));
    }, 150);
    return () => clearInterval(interval);
  }, []);

  const skills = [
    {
      icon: "🟦",
      title: "Java Development",
      desc: "Professional development of applications using Java.",
    },
    {
      icon: "💻",
      title: "MERN Stack",
      desc: "Building full-stack applications with MongoDB, Express, React, Node.js.",
    },
    {
      icon: "☁️",
      title: "Cloud Technologies",
      desc: "Deploying and managing apps on cloud platforms like AWS and Azure.",
    },
    {
      icon: "⚡",
      title: "Next.js / SSR",
      desc: "High-performance server-side rendered web apps.",
    },
  ];

  return (
    <section  id="about" className="bg-black text-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-4 text-cyan-400"
        >
          About Me
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5 }}
          className="h-1 w-16 mb-8 rounded origin-left bg-gradient-to-r from-cyan-400 to-purple-600"
        />

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-6 text-gray-300"
        >
          Passionate Fullstack Developer with expertise in Java, MERN stack (MongoDB, Express, React, Node.js), Next.js, and Cloud technologies. Skilled at building robust, scalable web applications, integrating REST APIs, and implementing responsive UI/UX.
        </motion.p>

        {/* Completed Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mb-12 text-center"
        >
          
        </motion.div>

        {/* Skills */}
        <motion.h3
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.6, duration: 0.8 }}
  className="text-3xl font-semibold mb-6 text-cyan-400 text-center"
>
  What I'm Doing
</motion.h3>


        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05}}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              // transition={{ del * idx, duration: 0.6 }}
              className="bg-gray-900 rounded-lg p-6 flex items-start gap-4 border border-cyan-400 transition shadow-lg"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-tr from-cyan-400 to-purple-600 text-black rounded-full text-2xl font-bold shadow-xl">
                {skill.icon}
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-1 text-purple-600">{skill.title}</h4>
                <p className="text-gray-300">{skill.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Timeline with Animated Line */}
     <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 1, duration: 3 }}
>
  <h3 className="text-3xl font-semibold mb-6 text-cyan-400 text-center">Timeline</h3>

  <div className="relative mt-6 mb-16">
    {/* Animated Line */}
    <motion.div
      initial={{ width: 0 }}
      whileInView={{ width: "100%" }}       // animate every time in view
      viewport={{ amount: 0.2 }}            // triggers when 20% visible
      transition={{ duration: 4, ease: "easeInOut" }}
      className="absolute left-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded"
    />

    <div className="flex justify-between relative">
      {timeline.map((item, idx) => (
        <div key={idx} className="relative flex flex-col items-center text-center w-1/3">
          {/* Circles - static animation */}
          <motion.div
            initial={{ scale: 0, y: -10 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ delay: 0.5 + idx * 0.5, type: "spring", stiffness: 300 }}
            className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-600 shadow-lg"
          />
          {/* Text - static animation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + idx * 0.5, duration: 0.6 }}
            className="mt-6"
          >
            <h4 className="font-semibold text-purple-600">{item.title}</h4>
            <p className="text-gray-300 text-sm">{item.subtitle}</p>
            <span className="text-gray-500 text-xs">{item.date}</span>
          </motion.div>
        </div>
      ))}
    </div>
  </div>
</motion.div>
</div>
            
          
      
    </section>
  );
}
