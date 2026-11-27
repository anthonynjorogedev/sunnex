
import Navbar from "./components/Navbar";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import { ArrowRight, ArrowUpRight } from "lucide-react";

import "./App.css";

function App() {
  return (
    <main>
      <Navbar />

      {/* HERO SECTION */}
      <section id="home" className="welcome-section">
        <div className="welcome-content">

          <span className="welcome-label">
            <span className="welcome-label-line"></span>
            POWERING TOMORROW, TODAY
          </span>

          <h1>
            Energy for a
            <br />
            <span>brighter future.</span>
          </h1>

          <p>
            Smarter solar solutions for homes and businesses.
            Take control of your energy with reliable,
            cleaner and more sustainable power.
          </p>

          <div className="welcome-actions">
            <a href="#services" className="welcome-button">
              Explore Solutions
              <ArrowRight size={18} />
            </a>

            <a href="#contact" className="welcome-secondary">
              Request a Quote
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="welcome-bottom">
            <span>RESIDENTIAL ENERGY</span>
            <span>COMMERCIAL SOLUTIONS</span>
            <span>SMART ENERGY STORAGE</span>
          </div>

        </div>
      </section>

      <About />
      <Services />
      <Projects />
      <Contact />
      <Footer />

    </main>
  );
}

export default App;
