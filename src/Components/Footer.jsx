import React from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  ArrowUp,
  ShieldCheck
} from "lucide-react";
import { subjectsData } from "../data/subjectsData";

export default function Footer({ onSelectSubject }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        {/* Brand & Student Demo Note */}
        <div className="footer-brand">
          <div className="footer-logo">
            <GraduationCap size={22} />
            <span>EduAI Prep</span>
          </div>
          <p className="footer-desc">
            Exam preparation assistant with flowcharts, notes, MCQs, a daily
            emoji-reward planner, and a notes-first AI doubt solver.
          </p>
          <div className="footer-badges">
            <span className="footer-pill">
              <Sparkles size={13} /> Live AI + Offline Notes
            </span>
            <span className="footer-pill">
              <ShieldCheck size={13} /> Student Demo Ready
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/planner">Study Planner</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
          </ul>
        </div>

        {/* Subjects Shortcuts */}
        <div className="footer-col">
          <h4>Subjects</h4>
          <ul>
            {subjectsData.map((sub) => (
              <li key={sub.id}>
                {onSelectSubject ? (
                  <button
                    type="button"
                    className="footer-link-btn"
                    onClick={() => {
                      onSelectSubject(sub);
                      scrollToTop();
                    }}
                  >
                    <span>{sub.icon}</span> {sub.name}
                  </button>
                ) : (
                  <Link to={`/?subject=${sub.id}`}>
                    <span>{sub.icon}</span> {sub.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Exam Tips */}
        <div className="footer-col">
          <h4>Exam Workflow</h4>
          <div className="footer-tip-card">
            <BookOpen size={16} />
            <p>
              Scan the flowchart → read notes → solve MCQs → ask related
              doubts in EduAI Tutor.
            </p>
          </div>
          <button
            type="button"
            className="footer-top-btn"
            onClick={scrollToTop}
          >
            <ArrowUp size={15} /> Back to Top
          </button>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} EduAI Prep • Built with Vite + React</span>
        <span>English • தமிழ் • Maths • Science • Social Science</span>
      </div>
    </footer>
  );
}