import React from "react";
import { motion } from "framer-motion";
import { Code, Layout, Zap, PenTool } from "lucide-react";

const journey = [
  {
    year: "2025",
    title: "Frontend Developer at Sono Tech",
    desc: "Currently leading frontend development at Sono Tech, focusing on crafting high-quality SaaS platforms in Fintech.",
    side: "left",
  },
  {
    year: "2023",
    title: "Frontend Developer Internship",
    desc: "Completed a rewarding internship where I honed my skills in React.js, Redux, and modern UI/UX best practices.",
    side: "right",
  },
  {
    year: "2021",
    title: "Began Learning to Code",
    desc: "Started my coding journey at CDT (Creative Digita Technologies) by learning HTML, CSS, and JavaScript, building my first small projects.",
    side: "left",
  },
  {
    year: "Start",
    title: "Passion for the Web",
    desc: "Fascinated by the internet and web technologies, I began exploring and experimenting on my own.",
    side: "right",
  },
];

const services = [
  {
    icon: <Code size={26} />,
    title: "Frontend Development",
    desc: "HTML, CSS, JavaScript, React, Redux Toolkit, Next.js",
    level: 90,
  },
  {
    icon: <Layout size={26} />,
    title: "Responsive Design",
    desc: "Mobile-first & adaptive layouts",
    level: 85,
  },
  {
    icon: <Zap size={26} />,
    title: "Performance Optimization",
    desc: "Fast load times & smooth UX",
    level: 80,
  },
  {
    icon: <PenTool size={26} />,
    title: "UX/UI Design",
    desc: "Clean and intuitive interfaces",
    level: 75,
  }
];

const AboutPage = () => {
  return (
    <section
      className="py-5"
      style={{
        background: "radial-gradient(circle at top, #0f172a, #020617)",
        color: "#e5e7eb"
      }}
    >
      <div className="container">

        {/* HERO */}
        <div className="row align-items-center gy-5 mb-5" style={{padding: "50px 0"}}>
          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-danger fw-semibold mb-2">About Me</p>
            <h1 className="fw-bold mb-2">
              I’m <span className="text-danger">Bolaji</span>
            </h1>
            <h5 className="fw-normal mb-3">Passionate Frontend Developer</h5>
            <p className="mb-4" style={{ maxWidth: 520, color: "#9ca3af" }}>
              I'm from Lagos, Nigeria, specializing in building responsive,
              high-performance web applications with excellent user experiences.
            </p>
            <button className="btn btn-danger px-4 py-2">Get in Touch</button>
          </motion.div>

          <motion.div
            className="col-lg-6 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <div
              className="mx-auto rounded-circle"
              style={{
                width: 280,
                height: 280,
                padding: 6,
                background:
                  "radial-gradient(circle, rgba(239,68,68,0.8), transparent 70%)",
              }}
            >
              <img
                src="/images/man.png"
                alt="Bolaji"
                className="img-fluid rounded-circle"
              />
            </div>
          </motion.div>
        </div>

        {/* JOURNEY SECTION */}
        <div className="row position-relative my-5">

          {/* LEFT TEXT (DESKTOP) */}
          <div className="col-lg-4 mb-5 mb-lg-0">
            <h3 className="fw-bold mb-2">My Journey</h3>
            <p style={{ color: "#9ca3af" }}>
              A look into my journey as a developer
            </p>
          </div>

          {/* TIMELINE */}
          <div className="col-lg-8 position-relative">

            {/* LINE */}
            <motion.div
              className="position-absolute top-0 d-none d-md-block"
              style={{
                left: "50%",
                width: 2,
                height: "100%",
                background: "linear-gradient(#ef4444, transparent)",
              }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            />

            {/* MOBILE LINE */}
            <motion.div
              className="position-absolute top-0 d-md-none"
              style={{
                left: 8,
                width: 2,
                height: "100%",
                background: "linear-gradient(#ef4444, transparent)",
              }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
            />

            {journey.map((item, i) => (
              <div key={i} className="row position-relative mb-5">

                {/* YEAR */}
                <div className="col-12 mb-2 text-md-center">
                  <span
                    className="px-3 py-1 rounded fw-semibold"
                    style={{
                      background: "rgba(239,68,68,0.15)",
                      color: "#ef4444",
                      fontSize: 14,
                    }}
                  >
                    {item.year}
                  </span>
                </div>

                <motion.div
                  className={`col-md-6 ${
                    item.side === "left"
                      ? "text-md-end"
                      : "offset-md-6"
                  }`}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="position-relative ps-4 ps-md-0">

                    {/* DOT */}
                    <motion.div
                      className="position-absolute top-50"
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: "50%",
                        background: "#ef4444",
                        boxShadow: "0 0 12px rgba(239,68,68,0.9)",
                        left: "0",
                        right:
                          item.side === "left" ? "-6px" : "auto",
                        display: "block",
                      }}
                      animate={{
                        scale: [1, 1.4, 1],
                        opacity: [1, 0.6, 1],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />

                    <div
                      className="p-4 rounded"
                      style={{
                        background: "rgba(255,255,255,0.035)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        maxWidth: 520,
                        marginLeft:
                          item.side === "right" ? "auto" : 0,
                      }}
                    >
                      <h6 className="mb-2">{item.title}</h6>
                      <p
                        className="mb-0"
                        style={{ color: "#9ca3af", fontSize: 14 }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* SKILLS & SERVICES WITH BARS */}
        <div className="mt-5">
          <h3 className="fw-bold text-center mb-1">My Skills & Services</h3>
          <p className="text-center mb-4" style={{ color: "#9ca3af" }}>
            What I bring to the table
          </p>

          <div className="row gy-4">
            {services.map((item, i) => (
              <motion.div
                key={i}
                className="col-md-6 col-lg-3"
                whileHover={{ y: -8 }}
              >
                <div
                  className="p-4 h-100 text-center rounded"
                  style={{
                    background: "rgba(255,255,255,0.035)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <div
                    className="mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle"
                    style={{
                      width: 72,
                      height: 72,
                      background:
                        "radial-gradient(circle, rgba(239,68,68,0.25), transparent 70%)",
                      color: "#ef4444",
                      boxShadow:
                        "0 0 22px rgba(239,68,68,0.35)",
                    }}
                  >
                    {item.icon}
                  </div>

                  <h6 className="mb-2">{item.title}</h6>
                  <p
                    className="mb-3"
                    style={{ color: "#9ca3af", fontSize: 14 }}
                  >
                    {item.desc}
                  </p>

                  {/* SKILL BAR */}
                  <div
                    className="w-100 rounded"
                    style={{
                      height: 6,
                      background: "rgba(255,255,255,0.1)",
                      overflow: "hidden",
                    }}
                  >
                    <motion.div
                      style={{
                        height: "100%",
                        background: "#ef4444",
                      }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1 }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutPage;
