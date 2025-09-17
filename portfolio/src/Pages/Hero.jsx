import { motion } from "framer-motion";

export default function Hero() {
  const codeLines = [
    "const developer = {",
    "  name: 'Your Name',",
    "  skills: 'Full Stack',",
    "  passion: 'Innovation',",
    "};",
    "// Let's build something amazing"
  ];

  return (
    <section id="hero" className="bg-black text-white min-h-screen flex items-center justify-center px-6">
      <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl w-full">
        
        {/* Left Content */}
        <div>
          {/* Animated Heading */}
          <motion.h1
            className="text-5xl md:text-6xl font-bold leading-tight"
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Hi, <br /> I'm{" Software Developer"}
            <motion.span
              className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Rushikesh Kushare
            </motion.span>
          </motion.h1>

          {/* Animated Paragraph */}
          <motion.p
            className="mt-6 text-lg text-gray-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            Full Stack Software Developer specializing in cutting-edge web
            technologies and innovative solutions.
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="mt-8 flex gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            <motion.a
              href="#projects"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 font-semibold shadow-lg hover:opacity-90 transition"
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px #00ffff" }}
              whileTap={{ scale: 0.95 }}
            >
              View Projects
            </motion.a>
            <motion.a
              href="#contact"
              className="px-6 py-3 rounded-full border border-cyan-400 text-cyan-400 font-semibold hover:bg-cyan-400 hover:text-black transition"
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px #00ffff" }}
              whileTap={{ scale: 0.95 }}
            >
            My Resume
            </motion.a>
          </motion.div>
        </div>

        {/* Right Code Card */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
          className="bg-gray-900 rounded-xl border border-cyan-400 shadow-lg p-6 font-mono text-sm relative"
        >
          {/* Fake window buttons */}
          <div className="flex gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-purple-500"></span>
            <span className="w-3 h-3 rounded-full bg-cyan-400"></span>
            <span className="w-3 h-3 rounded-full bg-white"></span>
          </div>

          {/* Animated Code block */}
          <pre className="text-left text-gray-300">
            <code>
              {codeLines.map((line, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 2 + index * 0.2, duration: 0.6 }}
                >
                  {line}
                </motion.div>
              ))}
            </code>
          </pre>
        </motion.div>
      </div>
    </section>
  );
}
