import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Skills.css"; // We'll style extra details here
import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaBootstrap, FaDatabase } from "react-icons/fa";
import { SiJquery, SiMysql, SiOpenai } from "react-icons/si";

const Skills = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  const skills = [
    { name: "HTML", icon: <FaHtml5 className="text-danger" />, level: 95 },
    { name: "CSS", icon: <FaCss3Alt className="text-primary" />, level: 90 },
    { name: "JavaScript", icon: <FaJsSquare className="text-warning" />, level: 85 },
    { name: "Bootstrap", icon: <FaBootstrap className="text-purple" />, level: 90 },
    { name: "jQuery", icon: <SiJquery className="text-info" />, level: 80 },
    { name: "React JS", icon: <FaReact className="text-cyan" />, level: 85 },
    { name: "MySQL Database", icon: <SiMysql className="text-success" />, level: 80 },
    { name: "Prompt Engineering", icon: <SiOpenai className="text-secondary" />, level: 75 },
    { name: "AI Knowledge & Problem Solving", icon: <FaDatabase className="text-dark" />, level: 70 },
  ];

  return (
    <section className="skills-section py-5" id="skills">
      <div className="container">
        <h2 className="text-center mb-4" data-aos="fade-up">
          My <span className="text-primary">Skills</span>
        </h2>
        <p className="text-center text-muted mb-5" data-aos="fade-up" data-aos-delay="100">
          A blend of technical expertise and AI-driven problem-solving skills.
        </p>

        <div className="row">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="col-md-6 mb-4"
              data-aos="fade-right"
              data-aos-delay={index * 100}
            >
              <div className="d-flex align-items-center mb-2">
                <span className="me-3 fs-3">{skill.icon}</span>
                <h5 className="mb-0">{skill.name}</h5>
              </div>
              <div className="progress" style={{ height: "8px" }}>
                <div
                  className="progress-bar bg-primary"
                  role="progressbar"
                  style={{ width: `${skill.level}%` }}
                  aria-valuenow={skill.level}
                  aria-valuemin="0"
                  aria-valuemax="100"
                ></div>
              </div>
              <small className="text-muted">{skill.level}%</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
