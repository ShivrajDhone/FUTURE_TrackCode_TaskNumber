import React from "react";
import "./Resume.css";

const Resume = () => {
  return (
    <div className="resume-wrapper">
      {/* Header Section */}
      <header className="resume-header text-center">
        <h1>Shivraj Dhone</h1>
        <h4>Front-End Developer | AI Enthusiast</h4>
        <p className="lead">
          Email: <a href="mailto:shivrajdhone777@gmail.com">shivrajdhone777@gmail.com</a> | Phone: 9322242561
        </p>
      </header>

      {/* About Section */}
      <section className="about-section container text-center my-5">
        <h2>About Me</h2>
        <p>
          Motivated and detail-oriented front-end developer with expertise in React.js, JavaScript,
          HTML, CSS, and a passion for AI and Prompt Engineering. Quick learner and strong
          communicator, eager to build user-friendly interfaces and full-stack projects.
        </p>
      </section>

      {/* Skills Section */}
      <section className="skills-section container my-5">
        <h2 className="text-center mb-4">Skills</h2>
        <div className="row">
          {[
            { name: "HTML / CSS", value: 95 },
            { name: "JavaScript", value: 90 },
            { name: "React.js", value: 85 },
            { name: "Bootstrap", value: 80 },
            { name: "AI Knowledge", value: 75 },
            { name: "Prompt Engineering", value: 70 },
          ].map((skill, index) => (
            <div className="col-md-6 mb-3" key={index}>
              <h6>{skill.name}</h6>
              <div className="progress">
                <div
                  className="progress-bar"
                  role="progressbar"
                  style={{ width: `${skill.value}%` }}
                >
                  {skill.value}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects-section container my-5">
        <h2 className="text-center mb-4">Projects</h2>
        <div className="row">
          {[
            "E-commerce Website",
            "Car Rental Website",
            "Weather App",
            "Junior School Website",
            "Personal Portfolio Website",
          ].map((project, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card project-card">
                <div className="card-body">
                  <h5 className="card-title">{project}</h5>
                  <p className="card-text">A modern web project built with React and Bootstrap.</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-3">
        <p>&copy; 2025 Shivraj Dhone | All Rights Reserved</p>
      </footer>
    </div>
  );
};

export default Resume;
