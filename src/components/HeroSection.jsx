import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { TypeAnimation } from "react-type-animation";
import AOS from "aos";
import "aos/dist/aos.css";

const HeroSection = () => {
  React.useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section
      id="home"
      style={{
        backgroundColor: "black",
        color: "white",
        minHeight: "100vh",
        fontFamily: "'Poppins', sans-serif",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        position: "relative",
        transition: "0.3s ease",
      }}
    >
      <Container>
        <Row className="align-items-center">
          {/* LEFT */}
          <Col
            md={6}
            className="text-start d-flex flex-column justify-content-center"
            data-aos="fade-right"
          >
            <h5
              style={{
                fontWeight: "600",
                color: "#f25c4d",
                marginBottom: "15px",
                letterSpacing: "1px",
              }}
            >
              Hello<span style={{ color: "white" }}>.</span>
            </h5>

            <h1
              style={{
                fontWeight: "700",
                fontSize: "3rem",
                marginBottom: "10px",
                lineHeight: "1.2",
              }}
            >
              I’m <span style={{ color: "#f25c4d" }}>Bolaji</span>
            </h1>

            <h2
              style={{
                fontWeight: "600",
                fontSize: "1.6rem",
                color: "white",
                marginBottom: "35px",
                minHeight: "40px",
              }}
            >
              <TypeAnimation
                sequence={[
                  "Software Developer",
                  1500,
                  "Frontend Engineer",
                  1500,
                  "React Enthusiast",
                  1500,
                ]}
                wrapper="span"
                speed={45}
                repeat={Infinity}
              />
            </h2>

            {/* BUTTONS */}
            <div className="d-flex flex-wrap gap-3">
              <Button
                style={{
                  backgroundColor: "#f25c4d",
                  border: "none",
                  padding: "12px 30px",
                  fontWeight: "500",
                  borderRadius: "6px",
                  transition: "0.3s ease",
                }}
                onMouseEnter={(e) =>
                  (e.target.style.backgroundColor = "#ff745e")
                }
                onMouseLeave={(e) =>
                  (e.target.style.backgroundColor = "#f25c4d")
                }
              >
                Got a project?
              </Button>

              <Button
                variant="outline-light"
                style={{
                  border: `1px solid #f25c4d`,
                  color: "white",
                  padding: "12px 30px",
                  fontWeight: "500",
                  borderRadius: "6px",
                  backgroundColor: "transparent",
                  transition: "0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#f25c4d";
                  e.target.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "transparent";
                  e.target.style.color = "white";
                }}
              >
                My resume
              </Button>
            </div>
          </Col>

          {/* RIGHT */}
          <Col
            md={6}
            className="d-flex justify-content-center align-items-center mt-5 mt-md-0"
            data-aos="fade-left"
          >
            <div
              style={{
                position: "relative",
                width: "320px",
                height: "320px",
                transition: "transform 0.5s ease",
              }}
              className="hero-img-wrapper"
            >
              {/* Glow */}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "300px",
                  height: "300px",
                  borderRadius: "50%",
                  background:
                    "conic-gradient(from 0deg, #f25c4d, #ff745e, #f25c4d)",
                  filter: "blur(50px)",
                  animation: "rotateGlow 6s linear infinite",
                  zIndex: 1,
                  opacity: 0.7,
                }}
              ></div>

              {/* IMAGE */}
              <img
                src="./images/man.png"
                alt="Profile"
                style={{
                  position: "relative",
                  zIndex: 2,
                  borderRadius: "50%",
                  width: "260px",
                  height: "260px",
                  objectFit: "cover",
                  border: `6px solid black`,
                  boxShadow: "0 0 30px rgba(242, 92, 77, 0.3)",
                  transition: "transform 0.6s ease",
                }}
                className="hero-img"
              />

              {/* OUTER RING */}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "285px",
                  height: "285px",
                  borderRadius: "50%",
                  border: "2px solid rgba(242,92,77,0.4)",
                  animation: "spinRing 10s linear infinite",
                  zIndex: 0,
                }}
              ></div>
            </div>
          </Col>
        </Row>
      </Container>

      {/* SKILLS BAR */}
      <div
        style={{
          backgroundColor: "rgba(255,255,255,0.05)",
          color: "white",
          marginTop: "60px",
          padding: "18px 0",
          position: "absolute",
          bottom: 0,
          width: "100%",
          transition: "0.3s ease",
        }}
      >
        <Container className="d-flex justify-content-between flex-wrap text-center">
          {["HTML5", "CSS", "Javascript", "React", "Git", "Github"].map(
            (skill, index) => (
              <span
                key={index}
                style={{
                  fontSize: "1rem",
                  color: "white",
                  fontWeight: "500",
                  margin: "5px 10px",
                  letterSpacing: "0.5px",
                }}
              >
                {skill}
              </span>
            )
          )}
        </Container>
      </div>

      {/* ANIMATIONS */}
      <style>
        {`
          @keyframes rotateGlow {
            0% { transform: translate(-50%, -50%) rotate(0deg); }
            100% { transform: translate(-50%, -50%) rotate(360deg); }
          }
          @keyframes spinRing {
            0% { transform: translate(-50%, -50%) rotate(0deg); }
            100% { transform: translate(-50%, -50%) rotate(360deg); }
          }

          @media (max-width: 768px) {
            section#home {
              text-align: center;
              padding-top: 100px;
            }
            .hero-img-wrapper {
              transform: scale(0.9);
            }
          }

          .hero-img-wrapper:hover .hero-img {
            transform: scale(1.05);
          }
        `}
      </style>
    </section>
  );
};

export default HeroSection;
