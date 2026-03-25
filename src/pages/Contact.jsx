import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Copy, CheckCircle2 } from "lucide-react";
import { FaLinkedinIn, FaTwitter, FaInstagram, FaGithub } from "react-icons/fa";

const ContactPage = () => {
  const FORMSPREE_URL = "https://formspree.io/f/xlggqora"; // ✅ replace with yours

  const email = "bjmoney879@gmail.com";
  const phone = "+234 913-092-8293";

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    company: "", // ✅ honeypot field (bots fill this)
  });

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({
    show: false,
    type: "success",
    message: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const showToast = (message, type = "success") => {
    setToast({ show: true, type, message });

    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3500);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      showToast("Email copied ✅", "success");
    } catch {
      showToast("Copy failed ❌", "error");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ honeypot spam protection:
    // if "company" has a value, it's most likely a bot
    if (form.company.trim() !== "") {
      showToast("Spam detected ❌", "error");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        }),
      });

      if (res.ok) {
        // ✅ show loader for 3 seconds (as requested)
        setTimeout(() => {
          setLoading(false);

          showToast("Message sent ✅ I’ll get back to you soon!", "success");

          setForm({
            name: "",
            email: "",
            subject: "",
            message: "",
            company: "",
          });
        }, 3000);
      } else {
        setLoading(false);
        showToast("Something went wrong ❌ Please try again.", "error");
      }
    } catch (err) {
      setLoading(false);
      showToast("Network error ❌ Please check your connection.", "error");
    }
  };

  // ✅ shared input styles (no external CSS)
  const inputBaseStyle = {
    background: "rgba(2,6,23,0.55)",
    border: "1px solid rgba(255,255,255,0.14)",
    color: "#fff",
    borderRadius: 10,
    padding: "12px 14px",
    outline: "none",
  };

  const focusGlowStyle = {
    boxShadow:
      "0 0 0 3px rgba(239,68,68,0.25), 0 10px 30px rgba(239,68,68,0.12)",
    border: "1px solid rgba(239,68,68,0.6)",
  };

  const toastBg =
    toast.type === "success"
      ? "rgba(34, 197, 94, 0.18)"
      : "rgba(239, 68, 68, 0.18)";

  const toastBorder =
    toast.type === "success"
      ? "1px solid rgba(34, 197, 94, 0.35)"
      : "1px solid rgba(239, 68, 68, 0.35)";

  return (
    <section
      className="py-5"
      style={{
        minHeight: "100vh",
        backgroundImage: "url('/images/contact-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
        overflowX: "hidden",
        width: "100%",
      }}
    >
      {/* ✅ lighter overlay (background more visible) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(2,6,23,0.62), rgba(2,6,23,0.78))",
          zIndex: 0,
        }}
      />

      {/* ✅ TOAST POPUP */}
      <div
        className="position-fixed top-0 end-0 p-3"
        style={{ zIndex: 9999, pointerEvents: toast.show ? "auto" : "none" }}
      >
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.98 }}
          animate={{
            opacity: toast.show ? 1 : 0,
            y: toast.show ? 0 : -20,
            scale: toast.show ? 1 : 0.98,
          }}
          transition={{ duration: 0.25 }}
          style={{
            pointerEvents: toast.show ? "auto" : "none",
          }}
        >
          <div
            className="rounded-3 px-3 py-3"
            style={{
              minWidth: 280,
              maxWidth: 360,
              background: toastBg,
              border: toastBorder,
              backdropFilter: "blur(16px)",
              color: "#fff",
              boxShadow: "0 10px 35px rgba(0,0,0,0.35)",
            }}
          >
            <div className="d-flex align-items-start justify-content-between gap-3">
              <div className="d-flex align-items-center gap-2">
                <CheckCircle2
                  size={18}
                  color={toast.type === "success" ? "#22c55e" : "#ef4444"}
                />
                <span style={{ fontSize: 14 }}>{toast.message}</span>
              </div>

              <button
                className="btn btn-sm"
                onClick={() => setToast((prev) => ({ ...prev, show: false }))}
                style={{
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.15)",
                  lineHeight: 1,
                }}
              >
                ✕
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      <div
        className="container position-relative"
        style={{
          zIndex: 1,
          //   border: "1px solid red",
          padding: "100px 0 0 0",
        }}
      >
        {/* TOP TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-5"
        >
          <h1
            className="fw-bold"
            style={{
              color: "#f1f5f9",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              textShadow: "0 10px 40px rgba(0,0,0,0.5)",
            }}
          >
            Get in Touch
          </h1>

          <p
            className="mx-auto mt-2"
            style={{
              maxWidth: 650,
              color: "rgba(255,255,255,0.82)",
              lineHeight: 1.6,
            }}
          >
            Got a question, proposal, or just want to say hello? Go ahead <br />
            and drop me a message, I’d love to hear from you!
          </p>

          <a
            href={`mailto:${email}`}
            className="btn px-4 py-2 mt-3 d-inline-flex align-items-center gap-2"
            style={{
              background: "#ef4444",
              color: "#fff",
              borderRadius: 10,
              boxShadow: "0 12px 40px rgba(239,68,68,0.35)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <Mail size={18} />
            {email}
          </a>
        </motion.div>

        {/* GRID */}
        <div
          className="row g-4 align-items-start"
          style={{ marginLeft: 0, marginRight: 0 }}
        >
          {/* LEFT CARD */}
          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="fw-bold mb-2" style={{ color: "#f1f5f9" }}>
              Reach Out to Me!
            </h2>
            <p style={{ color: "rgba(255,255,255,0.75)" }}>
              I'm always open to discussing new projects, creative ideas, or
              opportunities to be part of your visions.
            </p>

            <div
              className="p-4 mt-3 rounded-4"
              style={{
                background: "rgba(15, 23, 42, 0.62)",
                border: "1px solid rgba(255,255,255,0.14)",
                backdropFilter: "blur(18px)",
              }}
            >
              <div className="d-flex align-items-center gap-2 mb-2">
                <span
                  className="d-inline-flex align-items-center justify-content-center rounded-circle"
                  style={{
                    width: 34,
                    height: 34,
                    background: "rgba(239,68,68,0.15)",
                    color: "#ef4444",
                  }}
                >
                  <Mail size={18} />
                </span>

                <h5 className="mb-0" style={{ color: "#ef4444" }}>
                  What we’re
                </h5>
              </div>

              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 14 }}>
                Always ready to collaborate, brainstorm, and build something
                dope.
              </p>

              {/* EMAIL BOX */}
              <div
                className="d-flex align-items-center justify-content-between px-3 py-2 rounded-3 mb-3"
                style={{
                  background: "rgba(2,6,23,0.62)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
              >
                <div className="d-flex align-items-center gap-2">
                  <Mail size={18} color="#fff" />
                  <span style={{ color: "#fff", fontSize: 14 }}>{email}</span>
                </div>

                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={copyEmail}
                  style={{
                    color: "#fff",
                    border: "1px solid rgba(255,255,255,0.16)",
                  }}
                >
                  <Copy size={16} />
                </button>
              </div>

              {/* PHONE BOX */}
              <div
                className="d-flex align-items-center px-3 py-2 rounded-3"
                style={{
                  background: "rgba(2,6,23,0.62)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
              >
                <Phone size={18} color="#fff" />
                <span className="ms-2" style={{ color: "#fff", fontSize: 14 }}>
                  {phone}
                </span>
              </div>

              {/* SOCIALS */}
              <div className="d-flex gap-3 mt-4">
                {[
                  { icon: <FaGithub />, link: "#" },
                  { icon: <FaLinkedinIn />, link: "#" },
                  { icon: <FaTwitter />, link: "#" },
                  { icon: <FaInstagram />, link: "#" },
                ].map((s, i) => (
                  <a
                    key={i}
                    href={s.link}
                    className="d-flex align-items-center justify-content-center rounded-circle"
                    style={{
                      width: 36,
                      height: 36,
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.14)",
                      color: "#fff",
                      textDecoration: "none",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "#f25c4d")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "#b0b8c4")
                    }
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT FORM */}
          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="fw-bold mb-2" style={{ color: "#f1f5f9" }}>
              Send Me a Message
            </h2>
            <p style={{ color: "rgba(255,255,255,0.75)" }}>
              Fill out the form, and I'll get back to you as soon as possible.
            </p>

            <form
              onSubmit={handleSubmit}
              className="p-4 rounded-4"
              style={{
                background: "rgba(15, 23, 42, 0.62)",
                border: "1px solid rgba(255,255,255,0.14)",
                backdropFilter: "blur(18px)",
              }}
            >
              {/* ✅ placeholder visibility boost */}
              <style>
                {`
                  .contact-input::placeholder {
                    color: rgba(255, 255, 255, 0.70) !important;
                    opacity: 1 !important;
                  }
                `}
              </style>

              {/* ✅ honeypot (hidden spam trap) */}
              <input
                type="text"
                name="company"
                value={form.company}
                onChange={handleChange}
                autoComplete="off"
                tabIndex="-1"
                style={{
                  position: "absolute",
                  left: "-5000px",
                  top: "auto",
                  width: "1px",
                  height: "1px",
                  overflow: "hidden",
                }}
              />

              <div className="row g-3">
                <div className="col-md-6">
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    className="form-control contact-input"
                    placeholder="Name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    style={inputBaseStyle}
                    onFocus={(e) =>
                      Object.assign(e.target.style, focusGlowStyle)
                    }
                    onBlur={(e) =>
                      Object.assign(e.target.style, inputBaseStyle)
                    }
                    required
                  />
                </div>

                <div className="col-md-6">
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    className="form-control contact-input"
                    placeholder="Email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    style={inputBaseStyle}
                    onFocus={(e) =>
                      Object.assign(e.target.style, focusGlowStyle)
                    }
                    onBlur={(e) =>
                      Object.assign(e.target.style, inputBaseStyle)
                    }
                    required
                  />
                </div>

                <div className="col-12">
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    className="form-control contact-input"
                    placeholder="Subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    style={inputBaseStyle}
                    onFocus={(e) =>
                      Object.assign(e.target.style, focusGlowStyle)
                    }
                    onBlur={(e) =>
                      Object.assign(e.target.style, inputBaseStyle)
                    }
                    required
                  />
                </div>

                <div className="col-12">
                  <motion.textarea
                    whileFocus={{ scale: 1.01 }}
                    className="form-control contact-input"
                    placeholder="Message"
                    name="message"
                    rows="5"
                    value={form.message}
                    onChange={handleChange}
                    style={{ ...inputBaseStyle, resize: "none" }}
                    onFocus={(e) =>
                      Object.assign(e.target.style, {
                        ...inputBaseStyle,
                        ...focusGlowStyle,
                        resize: "none",
                      })
                    }
                    onBlur={(e) =>
                      Object.assign(e.target.style, {
                        ...inputBaseStyle,
                        resize: "none",
                      })
                    }
                    required
                  />
                </div>

                <div className="col-12">
                  <button
                    className="btn w-100 py-2 d-flex align-items-center justify-content-center gap-2"
                    type="submit"
                    disabled={loading}
                    style={{
                      background: "#ef4444",
                      color: "#fff",
                      borderRadius: 12,
                      boxShadow: "0 15px 45px rgba(239,68,68,0.35)",
                      opacity: loading ? 0.85 : 1,
                    }}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm" />
                        Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>

        {/* FOOTER TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-5"
        >
          <p style={{ color: "rgba(255,255,255,0.75)" }}>
            Excited to hear from you and explore what we can create together!
          </p>
          <p className="mb-0" style={{ color: "#ef4444", fontStyle: "italic" }}>
            - Bolaji
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactPage;
