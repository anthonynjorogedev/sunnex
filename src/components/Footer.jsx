
import { Sun, ArrowUpRight } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="sunnex-footer">
      <div className="footer-container">

        <div className="footer-brand">
          <div className="footer-logo">
            <Sun size={30} />
            <span>SUNNEX</span>
          </div>

          <p>
            Smarter energy. Brighter living.
            Discover a cleaner and more sustainable
            way to power your future.
          </p>
        </div>

        <div className="footer-links">
          <h4>COMPANY</h4>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#projects">Our Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-links">
          <h4>SOLUTIONS</h4>
          <a href="#services">Solar Installation</a>
          <a href="#services">Battery Storage</a>
          <a href="#services">Commercial Solar</a>
          <a href="#contact">Get a Quote</a>
        </div>

        <div className="footer-contact">
          <span>LET'S BUILD A BRIGHTER FUTURE</span>

          <h3>Ready to power your world?</h3>

          <a href="#contact">
            Talk to SUNNEX <ArrowUpRight size={18} />
          </a>
        </div>

      </div>

      <div className="footer-copyright">
        <p>© {new Date().getFullYear()} SUNNEX. All rights reserved.</p>
        <p>POWERING TOMORROW, TODAY.</p>
      </div>
    </footer>
  );
}

export default Footer;
