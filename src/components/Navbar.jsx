import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const PortfolioNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Projects", path: "/projects" },
    { label: "Contact", path: "/contact" }
  ];

  return (
    <>
      {/* NAVBAR */}
      <nav
        className="navbar navbar-expand-md fixed-top"
        style={{
          background: "var(--bg-main)",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          transition: "0.3s ease",
          backdropFilter: "blur(20px)"
        }}
      >
        <div className="container d-flex justify-content-between align-items-center py-2">

          {/* LOGO */}
          <Link
            to="/"
            className="navbar-brand fw-bold fs-3"
            style={{ color: "white", textDecoration: "none" }}
          >
            Sono<span style={{ color: "#f25c4d" }}>Tech</span>
          </Link>

          {/* RIGHT BUTTONS */}
          <div className="d-flex gap-3">
            {/* MOBILE MENU BUTTON */}
            <button
              className="btn d-md-none"
              onClick={() => setIsOpen(true)}
              style={{ color: "white" }}
            >
              <Menu size={30} />
            </button>
          </div>

          {/* DESKTOP LINKS */}
          <div className="collapse navbar-collapse d-none d-md-flex justify-content-end">
            <ul className="navbar-nav gap-4">
              {links.map((item) => (
                <li key={item.label} className="nav-item">
                  <Link
                    to={item.path}
                    className="nav-link fw-semibold"
                    style={{ color: "white" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </nav>

      {/* SIDE NAV */}
      <div
        className="position-fixed top-0 h-100"
        style={{
          width: "70%",
          maxWidth: "400px",
          right: isOpen ? "0" : "-400px",
          transition: "0.45s ease",
          background: "var(--bg-main)",
          zIndex: "999",
          borderLeft: "1px solid rgba(255,255,255,0.1)",
          backdropFilter: "blur(20px)"
        }}
      >
        <div className="d-flex justify-content-between align-items-center p-4 border-bottom">
          <h4 style={{ color: "var(--text-main)" }}>Menu</h4>
          <button
            className="btn"
            onClick={() => setIsOpen(false)}
            style={{ color: "var(--text-main)" }}
          >
            <X size={28} />
          </button>
        </div>

        <div className="d-flex flex-column px-4 pt-3 gap-4">
          {links.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className="fw-semibold fs-5"
              onClick={() => setIsOpen(false)}
              style={{ color: "white", textDecoration: "none" }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      {/* BACKDROP */}
      {isOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100"
          style={{
            background: "rgba(0,0,0,0.4)",
            zIndex: 998
          }}
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default PortfolioNavbar;
