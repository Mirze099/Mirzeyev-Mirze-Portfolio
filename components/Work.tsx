"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLinkIcon, EyeIcon } from "lucide-react";

interface Project {
  title: string;
  description: string;
  image: string;
  tech: string[];
  live?: string;
  code?: string;
}

const projects: Project[] = [
  {
    title: "Sum Tesktil MMC",
    description:
      "A full-stack corporate website built for Sum Tekstil, focused on product presentation and brand identity. The project demonstrates backend development skills through API design, data handling, and server-side logic powering a responsive user interface.",
    image: "/sumtekstil.png",
    tech: ["React", "Node.js", "MongoDB", "Tailwind"],
    live: "https://sumtekstil.az/",
    code: "https://github.com/Sakiff/sumsafety",
  },
  {
    title: "Imperia Groups MMC",
    description:
      "A modern corporate website developed for Imperia Group, an IT solutions provider. The project focuses entirely on frontend development, delivering a clean, responsive, and visually engaging user interface to clearly present the company's services and expertise.",
    image: "/imperia.png",
    tech: ["React", "Tailwind", "Framer Motion", "EmailJS"],
    live: "https://imperiagroups.az/",
    code: "https://github.com/Sakiff/ImperiaTech",
  },
  {
    title: "Mercedes ML Club Azerbaijan",
    description:
      "A modern community and automotive platform developed for Mercedes-Benz ML-Class enthusiasts in Azerbaijan. The website brings together W163, W164, and W166 owners, featuring a vehicle catalog, member listings, club events, and information about the Mercedes-Benz ML-Class community.",
    image: "/mlclub.png",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    live: "https://mercedes-ml-club-azerbaijan.vercel.app/",
    code: "https://github.com/Mirze099/Mercedes-ML-club-Azerbaijan",
  },
  {
    title: "Dev Events for Developers",
    description:
      "DevEvent is a modern web application designed as a central hub for developers to discover and explore tech-focused events such as hackathons, meetups, and conferences.",
    image: "/devevents.png",
    tech: [
      "Template",
      "Next.js 16",
      "Tailwind",
      "Cloudinary",
      "MongoDB",
      "Rest API",
    ],
    live: "https://devevents-mocha.vercel.app/",
    code: "https://github.com/Mirze099/Dev-events-Nextjs16-Project",
  },
  {
    title: "BizPro Media",
    description:
      "The BizPro Media template website is a frontend-only project built with HTML and CSS. It demonstrates responsive design, structured layouts, and attention to visual detail for showcasing media content effectively.",
    image: "/bizpro.png",
    tech: ["Template", "HTML5", "CSS3", "Responsive Design"],
    live: "https://bizpromedia.netlify.app/",
    code: "https://github.com/Mirze099?tab=repositories",
  },
];

const Work = () => {
  return (
    <section id="work" className="px-6 py-24 max-w-7xl mx-auto">
      {/* TITLE SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, type: "spring" }}
          className="inline-block mb-6"
        >
          <div className="px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/30 inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            <span className="text-sm text-indigo-400 font-medium">
              Portfolio
            </span>
          </div>
        </motion.div>

        <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white via-indigo-300 to-purple-400 bg-clip-text text-transparent">
          My <span className="text-indigo-500">Projects</span>
        </h2>

        <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          A selection of projects I've worked on. Each project demonstrates
          skills in modern web development and clean UI/UX design.
        </p>
      </motion.div>

      {/* PROJECT GRID */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((proj, idx) => (
          <motion.div
            key={proj.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className="group relative"
          >
            <div className="relative bg-[#111827]/50 backdrop-blur-sm rounded-2xl border border-gray-800 overflow-hidden hover:border-indigo-500/50 transition-all duration-300 h-full flex flex-col">
              {/* IMAGE CONTAINER */}
              <div className="relative h-56 overflow-hidden bg-gradient-to-br from-indigo-500/10 to-purple-500/10">
                <Image
                  src={proj.image}
                  alt={proj.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src =
                      "https://placehold.co/600x400/1a1a1a/3B82F6?text=Project+Image";
                  }}
                />
                {/* OVERLAY ON HOVER */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {/* QUICK VIEW BUTTON */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-black/50 backdrop-blur-md rounded-full p-3">
                    <EyeIcon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>

              {/* CARD CONTENT */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                  {proj.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
                  {proj.description}
                </p>

                {/* TECH TAGS */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {proj.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2.5 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-300 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* ACTION BUTTONS */}
                <div className="flex gap-3 pt-2 border-t border-gray-800">
                  {proj.live && proj.live !== "#" && (
                    <motion.a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white text-sm font-medium transition flex items-center justify-center gap-2"
                    >
                      <ExternalLinkIcon className="w-4 h-4" />
                      Live Demo
                    </motion.a>
                  )}

                  {proj.code && proj.code !== "#" && (
                    <motion.a
                      href={proj.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 px-4 py-2 border border-indigo-500/50 hover:border-indigo-500 rounded-lg text-indigo-400 text-sm font-medium transition flex items-center justify-center gap-2"
                    >
                      {/* <GithubIcon className="w-4 h-4" /> */}
                      Source Code
                    </motion.a>
                  )}

                  {(!proj.live || proj.live === "#") &&
                    (!proj.code || proj.code === "#") && (
                      <div className="flex-1 px-4 py-2 bg-gray-800/50 rounded-lg text-gray-500 text-sm font-medium text-center">
                        Coming Soon
                      </div>
                    )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Work;
