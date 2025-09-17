import React from "react";
import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      title: "KumbhAssist",
      desc: "Android Application to help visitors navigate the Kumbh Mela with maps, crowd updates, and safety alerts.",
      tech: ["React Native", "MERN Stack", "Socket.io"],
      image: "kumbh.png",
      link: "#",
    },
    
    {
      title: "Doctor Appointment System",
      desc: "Online booking system with doctor availability, patient records, and notifications.",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      image: "doctor.png",
      link: "https://github.com/Rushikushare/Hospital-managment-System",
    },
   
    {
      title: "Gem Chat (Gemini-like)",
      desc: "AI chat assistant inspired by Gemini, enabling natural conversations with real-time responses.",
      tech: ["React", "Node.js", "Gemini API", "Socket.IO"],
      image: "gemchat.png",
      link: "https://github.com/Rushikushare/GemChat",
    },
    {
      title: "Expense Tracker",
      desc: "Personal finance manager to track expenses, set budgets, and visualize spending trends.",
      tech: ["Next.js", "Chart.js"],
      image: "expense.png",
      link: "https://github.com/Rushikushare/Expense_Tracker",
    }, {
      title: "Google Docs Backend",
      desc: "Collaborative document editing backend with WebSocket sync and CRDT/OT conflict resolution.",
      tech: [
        "Java 17+",
        "Spring Boot",
        "Spring WebSocket (STOMP)",
        "CRDT/OT",
        "MongoDB",
        "Redis",
        "AWS S3",
      ],
      image: "worl.jpg",
      link: "#",
    },
    {
      title: "BookMyShow Backend",
      desc: "Scalable ticket booking backend: seat-locking, payments, microservices and async processing.",
      tech: [
        "Java 17+",
        "Spring Boot (Microservices)",
        "MySQL",
        "Redis (Seat-locking)",
        "Kafka",
        "Razorpay",
      ],
      image: "worl.jpg",
      link: "#",
    }
  ];

  return (
    <section  id="projects" className="bg-black text-white py-16 px-6 overflow-x-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-4 text-cyan-400"
        >
          My Projects
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5 }}
          className="h-1 w-16 mb-12 rounded origin-left bg-gradient-to-r from-cyan-400 to-purple-600"
        />

        <div className="flex flex-wrap gap-8 justify-center">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05, rotateX: 5, rotateY: 5 }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: idx * 0.2,
                duration: 0.6,
                type: "spring",
                stiffness: 200,
              }}
              className="relative w-80 h-[400px] bg-gray-900/20 backdrop-blur-md rounded-2xl border border-cyan-400 shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:shadow-[0_0_40px_rgba(160,32,240,0.5)] transition-all cursor-pointer overflow-hidden"
            >
              {/* Project Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-40 object-cover rounded-t-2xl"
              />

              {/* Content */}
              <div className="p-4 flex flex-col h-[240px] justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-purple-600 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-sm mb-3">{project.desc}</p>
                </div>
                <div className="flex flex-col">
                  <p className="text-cyan-400 text-xs mb-2">
                    Tech:{" "}
                    {Array.isArray(project.tech)
                      ? project.tech.join(", ")
                      : project.tech}
                  </p>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white text-sm font-medium hover:text-cyan-400 transition"
                  >
                    View Project →
                  </a>
                </div>
              </div>

              {/* Animated glow */}
              <motion.div
                className="absolute inset-0 rounded-2xl border border-transparent pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                style={{
                  boxShadow:
                    "0 0 20px rgba(0,255,255,0.5), 0 0 40px rgba(160,32,240,0.7)",
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
