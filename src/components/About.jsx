
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"
          alt="Modern sustainable workspace"
        />

        <div className="about-image-label">
          <strong>SUNNEX</strong>
          <span>Powering Tomorrow, Today.</span>
        </div>
      </div>

      <div className="about-content">
        <span className="about-eyebrow">WHO WE ARE</span>

        <h2>
          A brighter future
          <br />
          starts with <span>better energy.</span>
        </h2>

        <p className="about-description">
          Energy is at the heart of everything we do.
          SUNNEX is built around a simple idea: making
          reliable, smarter and cleaner energy solutions
          accessible to homes and businesses.
        </p>

        <div className="about-points">
          <div>
            <CheckCircle2 />
            <span>Thoughtful solar system design</span>
          </div>

          <div>
            <CheckCircle2 />
            <span>Reliable energy storage solutions</span>
          </div>

          <div>
            <CheckCircle2 />
            <span>Smarter power for homes and businesses</span>
          </div>
        </div>

        <a href="#services" className="about-button">
          Discover SUNNEX <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}

export default About;
