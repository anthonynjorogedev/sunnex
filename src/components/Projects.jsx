
import { ArrowUpRight, MapPin } from "lucide-react";
import "./Projects.css";

const projects = [
  {
    number: "01",
    category: "RESIDENTIAL",
    title: "Modern Home Solar System",
    location: "Nairobi, Kenya",
    capacity: "8.5 kW SYSTEM",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "02",
    category: "COMMERCIAL",
    title: "Business Energy Installation",
    location: "Mombasa, Kenya",
    capacity: "25 kW SYSTEM",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "03",
    category: "ENERGY STORAGE",
    title: "Smart Battery Storage",
    location: "Kiambu, Kenya",
    capacity: "15 kWh STORAGE",
    image:
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1200&q=85",
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-heading">
        <div>
          <span className="projects-eyebrow">
            OUR WORK
          </span>

          <h2>
            Designed for impact.
            <br />
            <span>Built for tomorrow.</span>
          </h2>
        </div>

        <p>
          Explore a selection of SUNNEX concept installations
          demonstrating how smarter energy can transform
          homes and businesses.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-image">
              <img src={project.image} alt={project.title} />

              <span className="project-number">
                {project.number}
              </span>

              <span className="project-capacity">
                {project.capacity}
              </span>
            </div>

            <div className="project-info">
              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <div className="project-bottom">
                <span className="project-location">
                  <MapPin size={15} />
                  {project.location}
                </span>

                <a href="#contact" aria-label={`Enquire about ${project.title}`}>
                  <ArrowUpRight size={20} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
