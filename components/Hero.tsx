import { ArrowDownRight, Download, Mail, MapPin } from "lucide-react";
import {
  SiGithub,
  SiLinkedin,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiGit,
  SiFigma,
} from "react-icons/si";
import Sculpture from "./Sculpture";

const stack = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Express", icon: SiExpress },
  { name: "Git", icon: SiGit },
  { name: "Figma", icon: SiFigma },
];

export default function Hero() {
  return (
    <section id="home">
      <div className="container hero">
        <div className="intro">
          <div className="availability">Available for work</div>
          <h1>
            <span>Mirze</span>{" "}
            <span>
              Mirzeyev<b>.</b>
            </span>
          </h1>
          <div className="role">Full-Stack Developer</div>
          <p>
            I build ERP systems, online stores and education platforms with React, Next.js and
            Node.js.
          </p>
          <div className="actions">
            <a className="button primary" href="#work">
              View work <ArrowDownRight size={19} />
            </a>
            <a
              className="button secondary"
              href="/Mirzeyev%20Mirze.pdf"
              download="Mirze_Mirzeyev_CV.pdf"
            >
              Download CV <Download size={17} />
            </a>
          </div>
          <div className="socials">
            <a
              href="https://github.com/Mirze099"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <SiGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/mirze-mirzeyev-ab33b0393/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <SiLinkedin />
            </a>
            <a href="mailto:mir2005mirzeyev@gmail.com" aria-label="Email Mirze">
              <Mail size={21} />
            </a>
            <span>
              <MapPin size={15} /> Baku, Azerbaijan
            </span>
          </div>
        </div>
        <Sculpture />
      </div>
      <div className="marquee" aria-label="Technology stack">
        <div className="belt">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1}>
              {stack.map(({ name, icon: Icon }) => (
                <span key={name}>
                  <Icon />
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
