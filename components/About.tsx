"use client";

import { motion } from "framer-motion";
import {
  UserIcon,
  CodeBracketIcon,
  RocketLaunchIcon,
  CommandLineIcon,
  CpuChipIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import { Download } from "lucide-react";

const About = () => {
  const skills = [
    {
      name: "React",
      icon: CodeBracketIcon,
      color: "from-cyan-400 to-blue-500",
    },
    {
      name: "Next.js",
      icon: RocketLaunchIcon,
      color: "from-gray-600 to-gray-400",
    },
    {
      name: "TypeScript",
      icon: CommandLineIcon,
      color: "from-blue-500 to-indigo-600",
    },
    {
      name: "Node.js",
      icon: GlobeAltIcon,
      color: "from-green-500 to-emerald-600",
    },
    {
      name: "Tailwind",
      icon: CpuChipIcon,
      color: "from-teal-400 to-cyan-500",
    },
  ];

  const stats = [
    { label: "Completed Projects", value: "10+", icon: CodeBracketIcon },
    { label: "Experience", value: "3+ Years", icon: UserIcon },
    { label: "Happy Clients", value: "5+", icon: RocketLaunchIcon },
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen w-full overflow-hidden"
    >
      {/* Full screen background - Contact section-dakı kimi */}
      <div className="absolute inset-0 -z-10">
        {/* Base dark gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#0f0f1a] to-[#0a0a0f]" />

        {/* Animated gradient blobs */}
        <div className="absolute top-20 -left-40 w-80 h-80 bg-indigo-600/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-20 -right-40 w-80 h-80 bg-purple-600/20 rounded-full blur-[100px] animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px]" />

        {/* Grid pattern overlay - eyni grid */}
        <div className="absolute inset-0 opacity-30">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='60' height='60' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='%238185fa' stroke-opacity='0.05' stroke-width='1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23grid)'/%3E%3C/svg%3E")`,
              backgroundRepeat: "repeat",
            }}
          />
        </div>
      </div>

      <div className="relative z-10 px-6 md:px-20 py-16 sm:py-20 md:py-24 lg:py-28">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center mb-12 sm:mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="inline-block mb-4 sm:mb-6"
          >
            <div className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-indigo-500/10 border border-indigo-500/30 inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-indigo-500 animate-pulse" />
              <span className="text-xs sm:text-sm text-indigo-400 font-medium">
                About Me
              </span>
            </div>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white via-indigo-300 to-purple-400 bg-clip-text text-transparent px-4">
            About <span className="text-indigo-500">Me</span>
          </h1>

          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed px-4">
            I'm a MERN stack developer focused on building modern,
            high-performance, and user-friendly web applications with clean and
            scalable architecture.
          </p>
        </motion.div>

        {/* Content */}
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-start">
            {/* LEFT */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-1000" />

                <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 sm:p-8">
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 mx-auto mb-4 sm:mb-6 rounded-full overflow-hidden border-2 border-indigo-500/50">
                    <Image
                      src="/profile.jpeg"
                      alt="Profile Image"
                      fill
                      className="object-cover"
                    />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold text-center mb-2">
                    Who am I?
                  </h3>

                  <p className="text-gray-400 text-center leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
                    I am an Information Technology student specializing in
                    frontend development, passionate about creating clean UI,
                    smooth user experiences, and scalable web applications.
                  </p>

                  <p className="text-gray-400 text-center leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
                    I have experience working on real-world projects, building
                    responsive layouts, implementing multi-language systems, and
                    writing clean, maintainable code using modern technologies
                    like React and Next.js.
                  </p>

                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex justify-between py-2 border-b border-white/10">
                      <span className="text-gray-400 text-sm sm:text-base">
                        Name
                      </span>
                      <span className="font-medium text-sm sm:text-base">
                        Mirza
                      </span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-white/10">
                      <span className="text-gray-400 text-sm sm:text-base">
                        Experience
                      </span>
                      <span className="font-medium text-sm sm:text-base">
                        3+ Years
                      </span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-white/10">
                      <span className="text-gray-400 text-sm sm:text-base">
                        Location
                      </span>
                      <span className="font-medium text-sm sm:text-base">
                        Azerbaijan
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-5 sm:space-y-6"
            >
              {/* Goal */}
              <div className="bg-white/5 rounded-2xl p-5 sm:p-6 border border-white/10 backdrop-blur-sm">
                <h3 className="text-lg sm:text-xl font-semibold mb-3 flex items-center gap-2">
                  <span className="w-1 h-5 sm:h-6 bg-indigo-500 rounded-full" />
                  My Goal
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                  My goal is to build visually appealing and high-performance
                  applications that provide real value to users. I aim to grow
                  as a developer by working on real-world projects and
                  eventually build and scale my own tech products.
                </p>
              </div>

              {/* Tech */}
              <div className="bg-white/5 rounded-2xl p-5 sm:p-6 border border-white/10 backdrop-blur-sm">
                <h3 className="text-lg sm:text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="w-1 h-5 sm:h-6 bg-indigo-500 rounded-full" />
                  Technologies I Use
                </h3>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {skills.map((skill, idx) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-white/10 border border-white/10 flex items-center gap-2 hover:bg-white/20 transition"
                    >
                      <skill.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-400" />
                      <span className="text-xs sm:text-sm font-medium">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
                <motion.a
                  href="/Mirzeyev Mirze.pdf"
                  download
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-600 rounded-lg font-medium transition flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <Download size={16} className="sm:w-[18px] sm:h-[18px]" />
                  <span>Download CV</span>
                </motion.a>

                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 sm:px-6 py-2.5 sm:py-3 border border-indigo-500/50 hover:border-indigo-500 rounded-lg font-medium transition flex items-center justify-center text-sm sm:text-base bg-white/5 hover:bg-white/10"
                >
                  Contact Me
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 sm:mt-16"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                Education
              </h3>
              <p className="text-gray-400 text-sm sm:text-base mt-2">
                My academic and professional journey
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
              {/* University */}
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />

                <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-5 sm:p-6 border border-white/10 group-hover:border-indigo-500/40 transition">
                  <span className="text-xs text-indigo-400">2022 — 2026</span>

                  <h4 className="text-lg sm:text-xl font-semibold mt-2">
                    Information Technologies
                  </h4>

                  <p className="text-gray-400 text-sm mt-1">
                    Azerbaijan Technical University
                  </p>

                  <p className="text-sm text-gray-500 mt-3">Bachelor Degree</p>
                </div>
              </div>

              {/* Code Academy */}
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />

                <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-5 sm:p-6 border border-white/10 group-hover:border-cyan-500/40 transition">
                  <span className="text-xs text-cyan-400">2022 — 2023</span>

                  <h4 className="text-lg sm:text-xl font-semibold mt-2">
                    Software Development
                  </h4>

                  <p className="text-gray-400 text-sm mt-1">Code Academy</p>

                  <p className="text-sm text-gray-500 mt-3">Honour Diploma</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mt-12 sm:mt-20"
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                className="bg-white/5 rounded-2xl p-5 sm:p-6 border border-white/10 text-center backdrop-blur-sm hover:bg-white/10 transition"
              >
                <stat.icon className="w-8 h-8 sm:w-10 sm:h-10 text-indigo-400 mx-auto mb-3 sm:mb-4" />
                <h3 className="text-3xl sm:text-4xl font-bold text-indigo-400 mb-1 sm:mb-2">
                  {stat.value}
                </h3>
                <p className="text-gray-400 text-sm sm:text-base">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Quote */}
          <div className="mt-12 sm:mt-20 text-center">
            <div className="inline-block p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm max-w-2xl">
              <p className="text-gray-400 italic text-base sm:text-lg">
                "I don't just build interfaces — I craft experiences that users
                enjoy."
              </p>
              <div className="mt-3 sm:mt-4 w-10 sm:w-12 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
