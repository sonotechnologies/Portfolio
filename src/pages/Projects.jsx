import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Modal } from "react-bootstrap";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const projectData = [
  {
    title: "Horizon Website",
    desc: "A sleek Real Estate website featuring smooth scrolling, interactive components, and AOS scroll effects.",
    category: "React",
    tags: ["Javascript", "React", "CSS"],
    image: "/images/horizon.png",
    live: "https://horizon-bolaji.netlify.app",
    github: "#",
  },
  {
    title: "Finora Platform",
    desc: "A responsive Fintech UI built with React and Redux Toolkit, featuring chart visualizations.",
    category: "React",
    tags: ["Javascript", "Redux", "Recharts"],
    image: "/images/finora.png",
    live: "https://finora-bolaji.netlify.app/",
    github: "#",
  },
  {
    title: "Airpods Website",
    desc: "Advanced Airpods-themed marketing website featuring smooth scrolling and polished UI interactions.",
    category: "UI/UX",
    tags: ["Javascript", "CSS", "Bootstrap"],
    image: "/images/Airpods.png",
    live: "https://airpods-bolaji.netlify.app/",
    github: "#",
  },
  {
    title: "SmartViewer Web App",
    desc: "An AI-powered web application for enhancing and editing images.",
    category: "Tools",
    tags: ["React", "API", "AI"],
    image: "/images/project4.png",
    live: "#",
    github: "#",
  },
  {
    title: "Astro Blog",
    desc: "A fast, SEO-optimized blog built with Astro and React.",
    category: "Fullstack",
    tags: ["Astro", "React", "Markdown"],
    image: "/images/project5.png",
    live: "#",
    github: "#",
  },
  {
    title: "ShopEase eCommerce",
    desc: "A full-featured eCommerce platform with Stripe payments.",
    category: "Fullstack",
    tags: ["React", "Stripe", "Payments"],
    image: "/images/project6.png",
    live: "#",
    github: "#",
  },
];

const filters = ["All", "JavaScript", "React", "Fullstack", "UI/UX", "Tools"];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === "All"
      ? projectData
      : projectData.filter(
          (project) =>
            project.category === activeFilter ||
            project.tags.includes(activeFilter)
        );

  return (
    <>
      <section
        className="py-5"
        style={{
          background: "radial-gradient(circle at top, #0f1c2e, #050b14)",
          padding: "50px 0"
        }}
      >
        <div className="container" >

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="row align-items-center mb-5"
          >
            <div className="col-lg-7" style={{ margin: "80px 0 0 0" }}>
              <h2 className="fw-bold text-white mb-2">My Projects</h2>
              <p className="text-secondary">
                A showcase of my work driven by passion and dedication. Each project
                is built with precision, performance, and user experience in mind.
              </p>

              {/* Filters */}
              <div className="d-flex flex-wrap gap-2 mt-3">
                {filters.map((item) => (
                  <button
                    key={item}
                    onClick={() => setActiveFilter(item)}
                    className="btn btn-sm"
                    style={{
                      background:
                        activeFilter === item ? "#ff5c3b" : "#0e1a2b",
                      color: "#fff",
                      border: "1px solid #1f2f46",
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="col-lg-5 text-center d-none d-lg-block" style={{ margin: "70px 0 0 0" }}>
              <div
                style={{
                  width: 180,
                  height: 180,
                  borderRadius: "50%",
                  margin: "0 auto",
                  padding: 4,
                  background:
                    "radial-gradient(circle, #ff5c3b, transparent 70%)",
                }}
              >
                <img
                  src="/images/man.png"
                  alt="Profile"
                  className="img-fluid rounded-circle"
                />
              </div>
            </div>
          </motion.div>

          {/* Projects Grid */}
          <div className="row g-4">
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  className="col-lg-4 col-md-6"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  transition={{ duration: 0.4 }}
                >
                  <motion.div
                    whileHover={{ y: -8 }}
                    className="h-100 rounded-4 overflow-hidden"
                    style={{
                      background:
                        "linear-gradient(180deg, #0e1a2b, #0a1422)",
                      boxShadow: "0 10px 30px rgba(0,0,0,.45)",
                      cursor: "pointer",
                    }}
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className="overflow-hidden">
                      <motion.img
                        src={project.image}
                        alt={project.title}
                        className="img-fluid w-100"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.4 }}
                      />
                    </div>

                    <div className="p-4">
                      <h5 className="text-white fw-semibold">
                        {project.title}
                      </h5>
                      <p className="text-secondary small">
                        {project.desc}
                      </p>

                      <div className="d-flex flex-wrap gap-2 mb-3">
                        {project.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="badge rounded-pill"
                            style={{
                              background: "#1b2a40",
                              color: "#ffb4a2",
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        className="btn btn-sm"
                        style={{
                          background: "#ff5c3b",
                          color: "#fff",
                        }}
                      >
                        View Project
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mt-5"
          >
            <h4 className="text-white mb-2">
              Let’s <span style={{ color: "#ff5c3b" }}>Connect</span>
            </h4>
            <p className="text-secondary mb-3">
              Have an idea for a project or want to collaborate?
            </p>
            <button
              className="btn px-4 py-2"
              style={{
                background: "#ff5c3b",
                color: "#fff",
                borderRadius: 999,
              }}
            >
              Contact Me
            </button>
          </motion.div>
        </div>
      </section>

      {/* Project Modal */}
      <Modal
        show={!!selectedProject}
        onHide={() => setSelectedProject(null)}
        centered
        size="lg"
        contentClassName="bg-dark text-light"
      >
        {selectedProject && (
          <>
            <Modal.Header closeButton closeVariant="white">
              <Modal.Title>{selectedProject.title}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="img-fluid rounded mb-3"
              />
              <p className="text-secondary">
                {selectedProject.desc}
              </p>

              <div className="d-flex gap-3 mt-3">
                <a
                  href={selectedProject.live}
                  className="btn btn-sm"
                  style={{ background: "#ff5c3b", color: "#fff" }}
                >
                  Live Demo <FaExternalLinkAlt />
                </a>
                <a
                  href={selectedProject.github}
                  className="btn btn-sm btn-outline-light"
                >
                  GitHub <FaGithub />
                </a>
              </div>
            </Modal.Body>
          </>
        )}
      </Modal>
    </>
  );
};

export default Projects;
