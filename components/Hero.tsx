"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Code,
  Sparkles,
  Rocket,
  Zap,
} from "lucide-react";

interface TechStack {
  name: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  color: string;
}

interface Stat {
  value: string;
  label: string;
}

const Hero = () => {
  const techStack: TechStack[] = [
    { name: "React", icon: Code, color: "from-cyan-400 to-blue-500" },
    { name: "Next.js", icon: Rocket, color: "from-gray-600 to-gray-400" },
    { name: "TypeScript", icon: Zap, color: "from-blue-500 to-indigo-600" },
    { name: "Tailwind", icon: Sparkles, color: "from-teal-400 to-cyan-500" },
  ];

  const stats: Stat[] = [
    { value: "10+", label: "Projects" },
    { value: "3+", label: "Years Experience" },
    { value: "5+", label: "Happy Clients" },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 overflow-hidden"
    >
      {/* Background gradient blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 -left-40 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-20 -right-40 w-80 h-80 bg-purple-600/20 rounded-full blur-[100px] animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px]" />

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='60' height='60' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='%233B82F6' stroke-opacity='0.03' stroke-width='1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23grid)'/%3E%3C/svg%3E")`,
              backgroundRepeat: "repeat",
            }}
          />
        </div>
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Badge */}
        {/* <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6 sm:mb-8"
        >
          <Sparkles size={14} className="text-blue-400" />
          <span className="text-xs sm:text-sm text-blue-400 font-medium">
            Available for work
          </span>
        </motion.div> */}

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
        >
          <span className="text-white">Hi, I'm </span>
          <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent bg-300% animate-gradient">
            Mirza
          </span>
        </motion.h1>

        {/* Animated typing effect text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="mt-3 sm:mt-4"
        >
          <h2 className="text-xl sm:text-2xl md:text-3xl text-gray-300">
            Full Stack Developer
          </h2>
        </motion.div>

        {/* SUBTITLE */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto px-4"
        >
          I build modern, scalable and high-performance web applications using
          <span className="text-blue-400 font-medium"> React </span>and
          <span className="text-cyan-400 font-medium"> Next.js</span>.
          Passionate about clean UI and great user experience.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4"
        >
          {/* PRIMARY */}
          <motion.a
            href="#work"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative px-6 sm:px-8 py-2.5 sm:py-3 rounded-full text-white font-semibold overflow-hidden group w-full sm:w-auto text-center cursor-pointer"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 transition-transform duration-500 group-hover:scale-110" />
            <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative z-10 flex items-center justify-center gap-2">
              View Projects
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </span>
          </motion.a>

          {/* SECONDARY */}
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 sm:px-8 py-2.5 sm:py-3 rounded-full border border-white/10 text-gray-300 font-semibold backdrop-blur-md hover:bg-white/5 hover:border-white/20 transition-all duration-300 w-full sm:w-auto text-center cursor-pointer"
          >
            Contact Me
          </motion.a>
        </motion.div>

        {/* TECH STACK */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-12 sm:mt-16 flex flex-wrap justify-center gap-2 sm:gap-3 px-4"
        >
          {techStack.map((tech, idx) => (
            <motion.span
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + idx * 0.1 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium text-gray-300 bg-gradient-to-r ${tech.color} bg-opacity-10 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all cursor-pointer flex items-center gap-1.5 sm:gap-2`}
            >
              <tech.icon size={14} className="sm:w-4 sm:h-4" />
              {tech.name}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* SCROLL DOWN INDICATOR */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.7 }}
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 sm:w-7 sm:h-11 border border-white/20 rounded-full flex items-start justify-center p-1.5">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-1.5 h-1.5 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
          />
        </div>
        <ChevronDown
          size={16}
          className="text-gray-500 absolute -bottom-5 left-1/2 -translate-x-1/2 animate-bounce"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
