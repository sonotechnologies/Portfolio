import React, { useEffect, useState } from "react";
import { Container, Row, Col, Form, Button, Toast, ToastContainer } from "react-bootstrap";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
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

const ContactSection = () => {
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      setShowToast(true);
      e.target.reset();
    } else {
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      style={{
        backgroundColor: "#0b1b2b",
        color: "#fff",
        padding: "100px 0",
        fontFamily: "'Poppins', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative Gradient Glow */}
      <div
        style={{
          position: "absolute",
          top: "-80px",
          right: "-100px",
          width: "250px",
          height: "250px",
          background:
            "radial-gradient(circle, rgba(242,92,77,0.35) 0%, transparent 70%)",
          borderRadius: "50%",
          zIndex: 0,
        }}
      ></div>

      <Container style={{ position: "relative", zIndex: 2 }}>
        <div className="text-center mb-5" data-aos="fade-up">
          <h2
            style={{
              fontWeight: "700",
              fontSize: "2.2rem",
              color: "#fff",
            }}
          >
            Let’s <span style={{ color: "#f25c4d" }}>Connect</span>
          </h2>
          <p
            style={{
              color: "#b0b8c4",
              maxWidth: "600px",
              margin: "10px auto 25px",
            }}
          >
            Have a project in mind or just want to say hello?  
            Drop me a message — I’d love to hear from you.
          </p>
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

        <Row className="align-items-center gy-5">
          <Col md={5} data-aos="fade-right">
            <div style={{ color: "#b0b8c4" }}>
              <h4 style={{ fontWeight: "600", color: "#fff" }}>Get in touch</h4>
              <p style={{ marginBottom: "25px", fontSize: "0.95rem" }}>
                Feel free to reach out through the form or use any of the
                contact details below.
              </p>

              <div className="d-flex align-items-start gap-3 mb-3">
                  <FaEnvelope color="#f25c4d" size={20} />
                <span>bjmoney879@gmail.com</span>
              </div>

              <div className="d-flex align-items-start gap-3 mb-3">
                <FaPhoneAlt color="#f25c4d" size={20} />
                <span>+234 913 092 8293</span>
              </div>

              <div className="d-flex align-items-start gap-3 mb-4">
                <FaMapMarkerAlt color="#f25c4d" size={20} />
                <span>Lagos, Nigeria</span>
              </div>

              <div className="d-flex gap-3 mt-4">
                {[FaGithub, FaLinkedin, FaTwitter].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    style={{
                      color: "#b0b8c4",
                      fontSize: "1.2rem",
                      transition: "color 0.3s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "#f25c4d")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "#b0b8c4")
                    }
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </Col>

          <Col md={7} data-aos="fade-left">
            <Form
              onSubmit={handleSubmit}
              style={{
                backgroundColor: "#0e2236",
                padding: "40px",
                borderRadius: "12px",
                boxShadow: "0 0 25px rgba(0,0,0,0.3)",
              }}
            >
              <input
                type="hidden"
                name="access_key"
                value="6ca117b5-1fc1-4e42-9f4e-56e99ecc091a"
              />

              <Row className="gy-4">
                <Col md={6}>
                  <Form.Group controlId="name">
                    <Form.Label style={{ color: "#b0b8c4" }}>Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      required
                      placeholder="Your Name"
                      style={{
                        backgroundColor: "#0b1b2b",
                        color: "#fff",
                        border: "1px solid #1c334d",
                        borderRadius: "8px",
                        padding: "10px",
                      }}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group controlId="email">
                    <Form.Label style={{ color: "#b0b8c4" }}>Email</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      required
                      placeholder="Your Email"
                      style={{
                        backgroundColor: "#0b1b2b",
                        color: "#fff",
                        border: "1px solid #1c334d",
                        borderRadius: "8px",
                        padding: "10px",
                      }}
                    />
                  </Form.Group>
                </Col>

                <Col md={12}>
                  <Form.Group controlId="subject">
                    <Form.Label style={{ color: "#b0b8c4" }}>Subject</Form.Label>
                    <Form.Control
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      style={{
                        backgroundColor: "#0b1b2b",
                        color: "#fff",
                        border: "1px solid #1c334d",
                        borderRadius: "8px",
                        padding: "10px",
                      }}
                    />
                  </Form.Group>
                </Col>

                <Col md={12}>
                  <Form.Group controlId="message">
                    <Form.Label style={{ color: "#b0b8c4" }}>Message</Form.Label>
                    <Form.Control
                      as="textarea"
                      name="message"
                      rows={5}
                      required
                      placeholder="Type your message here..."
                      style={{
                        backgroundColor: "#0b1b2b",
                        color: "#fff",
                        border: "1px solid #1c334d",
                        borderRadius: "8px",
                        padding: "10px",
                      }}
                    />
                  </Form.Group>
                </Col>

                <Col md={12} className="text-end">
                  <Button
                    type="submit"
                    style={{
                      backgroundColor: "#f25c4d",
                      border: "none",
                      borderRadius: "8px",
                      padding: "10px 25px",
                      fontWeight: "500",
                    }}
                  >
                    Send Message →
                  </Button>
                </Col>
              </Row>
            </Form>
          </Col>
        </Row>
      </Container>

      {/* Success Toast */}
      <ToastContainer position="bottom-end" className="p-3">
        <Toast
          bg="success"
          onClose={() => setShowToast(false)}
          show={showToast}
          delay={4000}
          autohide
        >
          <Toast.Header>
            <strong className="me-auto">Message Sent ✅</strong>
          </Toast.Header>
          <Toast.Body>Thank you! Your message was successfully delivered.</Toast.Body>
        </Toast>
      </ToastContainer>
    </section>
  );
};

export default ContactSection;
