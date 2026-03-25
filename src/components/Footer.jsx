import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

import  { useEffect, useState } from "react";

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

const FooterSection = () => {
  return (
    <footer
      style={{
        backgroundColor: "#081320",
        color: "#b0b8c4",
        padding: "40px 0",
        fontFamily: "'Poppins', sans-serif",
        borderTop: "1px solid #162b45",
      }}
    >
      <Container>
        <Row className="align-items-center">
          <Col md={6} className="text-center text-md-start mb-3 mb-md-0">
            <h5 style={{ color: "#fff", fontWeight: "600" }}>Finora Dev</h5>
            <p style={{ fontSize: "0.9rem", marginBottom: 0 }}>
              Crafting elegant, performant web experiences.
            </p>
          </Col>

          <Col md={6} className="text-center text-md-end">
            {[FaGithub, FaLinkedin, FaTwitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                style={{
                  color: "#b0b8c4",
                  marginLeft: "15px",
                  fontSize: "1.3rem",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#f25c4d")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#b0b8c4")}
              >
                <Icon />
              </a>
            ))}
          </Col>
        </Row>

        <Row className="mt-4">
          <Col className="text-center" style={{ fontSize: "0.85rem" }}>
            © {new Date().getFullYear()} Finora. All Rights Reserved.
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default FooterSection;
