"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Code2, GraduationCap, PanelsTopLeft } from "lucide-react";

const categories = ["All", "Platforms", "Websites", "Templates"] as const;
type Project = {
  title: string;
  category: Exclude<(typeof categories)[number], "All">;
  description: string;
  tech: string[];
  live: string;
  code?: string;
  codeLabel?: string;
  image?: string;
  cover?: "tebila" | "berde" | "omni";
};

const projects: Project[] = [
  {
    title: "Tebila ERP",
    category: "Platforms",
    description:
      "A customizable ERP where teams track operations in custom tables, monitor dashboards and ask AI questions about their data.",
    tech: ["Next.js", "ERP", "AI"],
    live: "https://tebila.com",
    cover: "tebila",
  },
  {
    title: "Bərdə Hazırlıq Kursları",
    category: "Platforms",
    description:
      "An education platform where students explore courses, check practice exam results and follow school announcements.",
    tech: ["React", "Node.js", "MongoDB"],
    live: "https://www.berdehazirliqkurslari.com",
    cover: "berde",
  },
  {
    title: "OmniVision Bərdə",
    category: "Websites",
    description:
      "A multilingual catalog for browsing security cameras and requesting a quote for a home or business.",
    tech: ["Next.js", "Product catalog"],
    live: "https://omnivisionberde.az",
    cover: "omni",
  },
  {
    title: "SumTekstil",
    category: "Platforms",
    description:
      "An online store for industrial workwear and safety equipment. I built the product catalog and the API behind it.",
    tech: ["React", "Node.js", "MongoDB"],
    live: "https://sumtekstil.az/",
    code: "https://github.com/Sakiff/sumsafety",
    image: "/sumtekstil.png",
  },
  {
    title: "Imperia Groups",
    category: "Websites",
    description:
      "A corporate site showcasing the agency’s services, client projects and ways to get in touch.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    live: "https://imperiagroups.az/",
    code: "https://github.com/Sakiff/ImperiaTech",
    image: "/imperia.png",
  },
  {
    title: "Mercedes ML Club Azerbaijan",
    category: "Websites",
    description:
      "A community site for ML owners to explore club vehicles, find other members and follow events.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    live: "https://mercedes-ml-club-azerbaijan.vercel.app/",
    code: "https://github.com/Mirze099/Mercedes-ML-club-Azerbaijan",
    image: "/mlclub.png",
  },
  {
    title: "Dev Events",
    category: "Templates",
    description: "An event discovery template for developer meetups, hackathons and conferences.",
    tech: ["Next.js", "MongoDB", "Cloudinary"],
    live: "https://devevents-mocha.vercel.app/",
    code: "https://github.com/Mirze099/Dev-events-Nextjs16-Project",
    image: "/devevents.png",
  },
  {
    title: "BizPro Media",
    category: "Templates",
    description: "A responsive media agency template built with HTML and CSS.",
    tech: ["HTML", "CSS"],
    live: "https://bizpromedia.netlify.app/",
    code: "https://github.com/Mirze099?tab=repositories",
    codeLabel: "GitHub",
    image: "/bizpro.png",
  },
];

function Cover({ project }: { project: Project }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt=""
        fill
        sizes="(max-width: 720px) 92vw, (max-width: 1280px) 44vw, 564px"
      />
    );
  }
  switch (project.cover) {
    case "tebila":
      return (
        <div className="tebila-mark">
          <PanelsTopLeft />
          tebila
        </div>
      );
    case "berde":
      return (
        <div className="berde-mark">
          <GraduationCap />
          <div>
            BƏRDƏ<small>Hazırlıq Kursları</small>
          </div>
        </div>
      );
    case "omni":
      return (
        <div className="omni-mark">
          <i />
          OmniVision
        </div>
      );
  }
}

export default function Work() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const visible = projects.filter((project) => filter === "All" || project.category === filter);
  return (
    <section id="work" className="container section">
      <div className="section-head">
        <h2>
          Selected work<span>.</span>
        </h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map((category) => (
            <button
              key={category}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="projects">
        {visible.map((project) => (
          <article key={project.title}>
            <a href={project.live} target="_blank" rel="noopener noreferrer">
              <div className={"preview " + (project.cover ?? "screen")} aria-hidden="true">
                <Cover project={project} />
              </div>
              <h3>
                {project.title}
                <ArrowUpRight />
              </h3>
            </a>
            <p>{project.description}</p>
            <div className="tools">
              {project.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
              {project.code && (
                <a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={project.title + " " + (project.codeLabel ?? "source code")}
                >
                  <Code2 size={16} /> {project.codeLabel ?? "Code"}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
