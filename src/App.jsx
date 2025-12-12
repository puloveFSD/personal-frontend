import React from "react";
import {
  FaHome, FaUser, FaLightbulb, FaGraduationCap,
  FaThLarge, FaPen, FaPhone,
  FaFacebook, FaTwitter, FaInstagram,
  FaYoutube, FaDribbble
} from "react-icons/fa";

export default function App() {
  return (
    <div className="container-fluid p-4">
      <div className="row g-4">

        {/* LEFT SIDEBAR */}
        <div className="col-md-3">
          <div className="sidebar-card shadow position-relative">

            {/* Avatar */}
            <div className="text-center sidebar-avatar mb-3">
              <img src="https://i.pravatar.cc/150?img=14" alt="avatar" />
            </div>

            {/* Name */}
            <h2 className="text-center fw-bold">
              Pulove Raj <i class="fas fa-grip-horizontal    "></i><span className="text-danger">.</span>
            </h2>
            <p className="text-center">WEB DEVELOPER</p>

            {/* Navigation */}
            <div className="mt-4">
              <a className="nav-link-custom"><FaHome /> Home</a>
              <a className="nav-link-custom"><FaUser /> About</a>
              <a className="nav-link-custom"><FaLightbulb /> Services</a>
              <a className="nav-link-custom"><FaGraduationCap /> Resume</a>
              <a className="nav-link-custom"><FaThLarge /> Works</a>
              <a className="nav-link-custom"><FaPen /> Blog</a>
              <a className="nav-link-custom"><FaPhone /> Contact</a>
            </div>

            {/* Social Icons */}
            <div className="social-icons text-center mt-4">
              <FaFacebook /> <FaTwitter /> <FaInstagram /> <FaYoutube /> <FaDribbble />
            </div>

            <p className="text-center mt-4" style={{ opacity: 0.6 }}>
              © {new Date().toLocaleDateString()} <strong className="text-black">PRG</strong>
            </p>
          </div>
        </div>

        {/* RIGHT HERO SECTION */}
        <div className="col-md-9">
          <div className="hero-card shadow position-relative">

            {/* Background Face */}
            <img
              className="hero-bg-face"
              src="https://i.pravatar.cc/500?img=55"
            />

            <h1 className="fw-bold display-4">
              I'm Pulove Raj Giri<span className="text-danger">.</span>
            </h1>

            <p className="mt-3 fs-5" style={{ maxWidth: "70%" }}>
              I love travelling, camping and coding. I am fond of basketball and love playing other outdoor games.
            </p>

            {/* Buttons */}
            <div className="mt-4 d-flex gap-3">
              <button className="btn btn-danger btn-lg d-flex align-items-center gap-2">
                <FaThLarge /> View Portfolio
              </button>

              <button className="btn btn-outline-light btn-lg d-flex align-items-center gap-2">
                <FaPhone /> Hire me
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
