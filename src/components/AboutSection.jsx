import React, { useEffect, useState } from "react";
import { Container, Row, Col, ProgressBar } from "react-bootstrap";
import AOS from "aos";
import "aos/dist/aos.css";
// --- THEME CONTEXT HOOK (paste at top of each component) ---

const useTheme = () => {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return { theme, toggleTheme };
};
// --- END HOOK ---

const AboutSection = () => {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    const handleScroll = () => {
      const section = document.getElementById("about");
      if (section) {
        const top = section.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
          setAnimated(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const skills = [
    { name: "HTML5", value: 95 },
    { name: "CSS3", value: 90 },
    { name: "JavaScript", value: 88 },
    { name: "React.js", value: 92 },
    { name: "Redux Toolkit", value: 85 },
    { name: "Bootstrap", value: 90 },
    { name: "Git / GitHub", value: 80 },
  ];

  return (
    <section
      id="about"
      style={{
        backgroundColor: "#0b1b2b",
        color: "#fff",
        padding: "100px 0",
        fontFamily: "'Poppins', sans-serif",
        overflow: "hidden",
      }}
    >
      <Container>
        <Row className="align-items-center">
          {/* LEFT SIDE IMAGE */}
          <Col
            md={5}
            className="text-center mb-5 mb-md-0"
            data-aos="fade-right"
          >
            <div
              style={{
                position: "relative",
                display: "inline-block",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "260px",
                  height: "260px",
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, rgba(242,92,77,0.4) 0%, rgba(242,92,77,0) 70%)",
                  filter: "blur(15px)",
                  zIndex: 1,
                }}
              ></div>

              <img
                src="./images/man.png"
                alt="About Me"
                style={{
                  position: "relative",
                  zIndex: 2,
                  width: "260px",
                  height: "260px",
                  borderRadius: "50%",
                  border: "6px solid #0b1b2b",
                  boxShadow: "0 0 25px rgba(242,92,77,0.3)",
                  objectFit: "cover",
                }}
              />
            </div>
          </Col>

          {/* RIGHT SIDE TEXT */}
          <Col md={7} data-aos="fade-left">
            <h2
              style={{
                fontWeight: "700",
                fontSize: "2.2rem",
                color: "#fff",
                marginBottom: "20px",
              }}
            >
              About <span style={{ color: "#f25c4d" }}>Me</span>
            </h2>
            <p
              style={{
                color: "#b0b8c4",
                lineHeight: "1.7",
                marginBottom: "20px",
                fontSize: "1rem",
              }}
            >
              Hello! I’m Bolaji, a passionate{" "}
              <strong>Frontend Developer</strong> dedicated to creating
              interactive, fast, and modern web experiences. My approach focuses
              on transforming design into pixel-perfect, efficient, and dynamic
              user interfaces using React.
            </p>
            <p
              style={{
                color: "#b0b8c4",
                lineHeight: "1.7",
                fontSize: "1rem",
                marginBottom: "40px",
              }}
            >
              I’m constantly learning and evolving with new technologies,
              ensuring that each project I build is optimized for both
              performance and user engagement.
            </p>

            {/* Skill Section */}
            <h5
              style={{
                color: "#fff",
                fontWeight: "600",
                marginBottom: "15px",
              }}
            >
              Skill Proficiency
            </h5>

            {skills.map((skill, index) => (
              <div key={index} style={{ marginBottom: "18px" }}>
                <div
                  className="d-flex justify-content-between align-items-center mb-1"
                  style={{ fontSize: "0.95rem", color: "#fff" }}
                >
                  <span>{skill.name}</span>
                  <span>{skill.value}%</span>
                </div>
                <ProgressBar
                  now={animated ? skill.value : 0}
                  style={{
                    height: "8px",
                    borderRadius: "20px",
                    backgroundColor: "#13273d",
                    transition: "width 1.4s ease-in-out",
                  }}
                />
              </div>
            ))}
          </Col>
        </Row>
      </Container>

      <style>
        {`
          .progress-bar {
            background: linear-gradient(90deg, #f25c4d, #ff745e);
          }

          @media (max-width: 768px) {
            section#about {
              text-align: center;
              padding: 70px 20px;
            }
          }
        `}
      </style>
    </section>
  );
};

export default AboutSection;
