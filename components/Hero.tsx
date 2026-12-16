import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";
import Sculpture from "./Sculpture";

export default function Hero() {
  return (
    <section className="container hero" id="home">
      <div className="intro">
        <div className="availability">Available for work</div>
        <h1>
          Mirze
          <br />
          Mirzeyev<span>.</span>
        </h1>
        <div className="role">Full-Stack Developer</div>
        <p>
          I build ERP systems, online stores and education platforms with React, Next.js and
          Node.js.
        </p>
        <div className="actions">
          <a className="button primary" href="#work">
            View work <ArrowDown size={18} />
          </a>
          <a
            className="button secondary"
            href="/Mirzeyev%20Mirze.pdf"
            download="Mirze_Mirzeyev_CV.pdf"
          >
            Download CV <Download size={17} />
          </a>
        </div>
      </div>
      <Sculpture />
      <div className="hero-footer">
        <span>
          <MapPin size={16} /> Baku, Azerbaijan
        </span>
        <div>
          <a href="https://github.com/Mirze099" target="_blank" rel="noopener noreferrer">
            GitHub <ArrowUpRight size={15} />
          </a>
          <a
            href="https://www.linkedin.com/in/mirze-mirzeyev-ab33b0393/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
