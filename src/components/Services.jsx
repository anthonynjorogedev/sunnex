
import {
  Sun,
  BatteryCharging,
  Building2,
  ArrowUpRight,
} from "lucide-react";

import "./Services.css";

const services = [
  {
    number: "01",
    icon: Sun,
    tag: "SOLAR GENERATION",
    title: "Solar Panel Installation",
    description:
      "Turn sunlight into dependable electricity with solar systems designed around your property's energy needs.",
    features: ["Residential systems", "Solar system design"],
  },
  {
    number: "02",
    icon: BatteryCharging,
    tag: "ENERGY STORAGE",
    title: "Battery Storage Systems",
    description:
      "Keep your energy within reach. Store excess solar power and use it when you need backup or uninterrupted electricity.",
    features: ["Backup power", "Smart energy storage"],
  },
  {
    number: "03",
    icon: Building2,
    tag: "BUSINESS ENERGY",
    title: "Commercial Solar Solutions",
    description:
      "Explore scalable solar solutions designed to help businesses improve energy independence and manage operating costs.",
    features: ["Business installations", "Scalable systems"],
  },
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-heading">
        <div>
          <span className="services-eyebrow">OUR EXPERTISE</span>

          <h2>
            Powering every step
            <br />
            towards <span>better energy.</span>
          </h2>
        </div>

        <p>
          Every property has different energy needs.
          Discover solutions designed to generate,
          store and manage power more intelligently.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <article className="service-card" key={service.number}>
              <div className="service-card-top">
                <span>{service.number}</span>
                <Icon size={32} strokeWidth={1.5} />
              </div>

              <span className="service-tag">{service.tag}</span>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <div className="service-features">
                {service.features.map((feature) => (
                  <span key={feature}>
                    <span className="service-feature-dot"></span>
                    {feature}
                  </span>
                ))}
              </div>

              <a href="#contact" className="service-link">
                Discuss your needs <ArrowUpRight size={18} />
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Services;
