import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Home.css";
import shivraj from "../assets/shivraj.png";
import AOS from "aos";
import "aos/dist/aos.css";

const Home = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  return (
    <section className="home-section d-flex align-items-center" id="home">
      <div className="container">
        <div className="row align-items-center">
          {/* Left Content */}
          <div className="col-md-6" data-aos="fade-right">
            <h1 className="fw-bold display-4">
              Creative <span className="text-primary">Web Developer</span>
            </h1>
            <p className="lead text-muted mb-4">
             Creative Web Developer crafting responsive, fast, and modern websites using the latest technologies.
            </p>

            {/* Stats */}
            <div className="d-flex mb-4" data-aos="zoom-in" data-aos-delay="200">
              <div className="me-4 text-center">
                <h3 className="text-primary fw-bold">150</h3>
                <p className="small text-muted">Projects Completed</p>
              </div>
              <div className="me-4 text-center">
                <h3 className="text-primary fw-bold">5</h3>
                <p className="small text-muted">Years Experience</p>
              </div>
              <div className="text-center">
                <h3 className="text-primary fw-bold">98</h3>
                <p className="small text-muted">Happy Clients</p>
              </div>
            </div>

            {/* Buttons */}
            <div data-aos="fade-up" data-aos-delay="400">
              <a href="#projects" className="btn btn-primary btn-lg me-3">
                View My Work
              </a>
              <a href="#contact" className="btn btn-outline-primary btn-lg">
                Get In Touch
              </a>
            </div>

            {/* Social Icons */}
            <div className="d-flex gap-3 mt-4" data-aos="fade-up" data-aos-delay="600">
              <a href="#" className="social-icon">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="bi bi-github"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="bi bi-instagram"></i>
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="col-md-6 text-center position-relative" data-aos="fade-left">
            <img
              src={shivraj}
              alt="Profile"
              className="img-fluid rounded-circle hero-img"
            />
            {/* Floating Labels */}
            <div className="floating-label uiux" data-aos="zoom-in" data-aos-delay="200">
              🎨 UI/UX Design
            </div>
            <div className="floating-label dev" data-aos="zoom-in" data-aos-delay="400">
              💻 Development
            </div>
            <div className="floating-label ideas" data-aos="zoom-in" data-aos-delay="600">
              ⚡ Creative Ideas
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
