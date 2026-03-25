import { Container, Row, Col, Card, Button } from "react-bootstrap";
import AOS from "aos";
import "aos/dist/aos.css";
// --- THEME CONTEXT HOOK (paste at top of each component) ---
import React, { useEffect, useState } from "react";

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

const ProjectsSection = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const projects = [
    {
      title: "Horizon Website",
      description:
        "A sleek multipage React site featuring smooth animations, reusable components, and AOS scroll effects.",
      image: "./images/horizon.png",
      tools: ["React", "Bootstrap", "AOS"],
      link: "https://horizon-bolaji.netlify.app",
    },
    {
      title: "Finora Platform",
      description:
        "A responsive fintech UI built with React and Redux Toolkit, featuring chart visualizations and modular design.",
      image: "./images/finora.png",
      tools: ["React", "Redux", "Recharts"],
      link: "https://finora-bolaji.netlify.app/",
    },
    {
      title: "Airpods website",
      description:
        "A responsive React-based marketing website featuring structured layouts, adaptive components, and polished UI interactions using Bootstrap",
      image: "./images/Airpods.png",
      tools: ["React", "Web3Forms", "AOS"],
      link: "https://airpods-bolaji.netlify.app/",
    },
  ];

  return (
    <section
      id="projects"
      style={{
        backgroundColor: "#0b1b2b",
        color: "#fff",
        padding: "100px 0",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <Container>
        {/* Section Header */}
        <div className="text-center mb-5" data-aos="fade-up">
          <h2
            style={{
              fontWeight: "700",
              fontSize: "2.2rem",
              color: "#fff",
            }}
          >
            Featured <span style={{ color: "#f25c4d" }}>Projects</span>
          </h2>
          <p
            style={{
              color: "#b0b8c4",
              maxWidth: "600px",
              margin: "10px auto 25px",
              fontSize: "1rem",
            }}
          >
            A curated selection of my recent work — focused on creating clean,
            dynamic, and user-friendly digital experiences.
          </p>

          {/* 🔸 Gradient Divider */}
          <div
            style={{
              width: "120px",
              height: "4px",
              margin: "0 auto",
              borderRadius: "3px",
              background:
                "linear-gradient(90deg, rgba(242,92,77,1) 0%, rgba(255,255,255,0.2) 100%)",
            }}
          ></div>
        </div>

        {/* Projects Grid */}
        <Row className="gy-4 mt-4">
          {projects.map((project, index) => (
            <Col
              key={index}
              md={4}
              sm={6}
              xs={12}
              data-aos="zoom-in"
              data-aos-delay={index * 150}
            >
              <Card
                style={{
                  backgroundColor: "#0e2236",
                  border: "none",
                  borderRadius: "15px",
                  overflow: "hidden",
                  boxShadow: "0 0 15px rgba(0, 0, 0, 0.25)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  cursor: "pointer",
                }}
                className="h-100"
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow =
                    "0 0 25px rgba(242, 92, 77, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 0 15px rgba(0, 0, 0, 0.25)";
                }}
              >
                <div style={{ overflow: "hidden", height: "200px" }}>
                  <Card.Img
                    src={project.image}
                    alt={project.title}
                    style={{
                      objectFit: "cover",
                      height: "100%",
                      width: "100%",
                      transition: "transform 0.5s ease",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.transform = "scale(1.05)")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  />
                </div>
                <Card.Body style={{ padding: "20px" }}>
                  <Card.Title
                    style={{
                      fontSize: "1.3rem",
                      color: "#fff",
                      fontWeight: "600",
                    }}
                  >
                    {project.title}
                  </Card.Title>
                  <Card.Text
                    style={{
                      fontSize: "0.95rem",
                      color: "#b0b8c4",
                      marginBottom: "15px",
                    }}
                  >
                    {project.description}
                  </Card.Text>

                  {/* Tools Tags */}
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                      marginBottom: "15px",
                    }}
                  >
                    {project.tools.map((tool, i) => (
                      <span
                        key={i}
                        style={{
                          backgroundColor: "rgba(242, 92, 77, 0.1)",
                          color: "#f25c4d",
                          padding: "4px 10px",
                          borderRadius: "20px",
                          fontSize: "0.85rem",
                          fontWeight: "500",
                        }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* Button */}
                  <Button
                    style={{
                      backgroundColor: "#f25c4d",
                      border: "none",
                      borderRadius: "6px",
                      padding: "8px 18px",
                      fontSize: "0.9rem",
                      fontWeight: "500",
                    }}
                    href={project.link}
                  >
                    View Project
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Custom Styles */}
      <style>
        {`
          @media (max-width: 768px) {
            section#projects {
              padding: 70px 20px;
              text-align: center;
            }
          }
        `}
      </style>
    </section>
  );
};

export default ProjectsSection;
