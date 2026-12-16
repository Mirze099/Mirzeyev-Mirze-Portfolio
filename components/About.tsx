import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="container section about">
      <div>
        <h2>
          About me<span>.</span>
        </h2>
        <Image src="/profile.jpeg" width={420} height={340} alt="Mirze Mirzeyev" />
      </div>
      <div>
        <p>
          I’m Mirze, a full-stack developer based in Baku. I work across the MERN stack, with a
          focus on frontend development. At Imperia Groups, I built reusable React interfaces and
          REST APIs for client projects.
        </p>
        <p>
          My day-to-day tools include TypeScript, Next.js, Tailwind CSS, Node.js, Express and
          MongoDB.
        </p>
        <dl>
          <div>
            <dt>React / Full-Stack Developer</dt>
            <dd>Imperia Groups · Mar 2025 – Nov 2026</dd>
          </div>
          <div>
            <dt>MSc in Cryptocurrency and Blockchain Technologies</dt>
            <dd>Azerbaijan Technical University · 2026 – Present</dd>
          </div>
          <div>
            <dt>Bachelor’s in Information Technology</dt>
            <dd>Azerbaijan Technical University · 2022 – 2026</dd>
          </div>
          <div>
            <dt>Software Development · Honour Diploma</dt>
            <dd>Code Academy · 2025</dd>
          </div>
        </dl>
        <a
          className="text-link"
          href="/Mirzeyev%20Mirze.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          View CV <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}
