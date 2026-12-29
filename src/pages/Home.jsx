// src/pages/Home.jsx
import React, { useState } from "react";
import Carousel from "../Components/Carousel";
import LessonView from "../Components/LessonView";
import StudyPlanner from "../components/StudyPlanner";
import AboutUs from "../Components/AboutUs";
import { subjectsData } from "../data/subjectsData";

export default function Home() {
  const [activeSubject, setActiveSubject] = useState(null);

  return (
    <div>
      <Carousel />
      <main className="container">
        {activeSubject ? (
          <LessonView subject={activeSubject} onBack={() => setActiveSubject(null)} />
        ) : (
          <section className="subjects-section" id="subjects">
            <h2>Select Your Subject</h2>
            <div className="subjects-grid">
              {subjectsData.map((sub) => (
                <div
                  key={sub.id}
                  className="subject-card"
                  style={{ borderTop: `5px solid ${sub.color}` }}
                  onClick={() => setActiveSubject(sub)}
                >
                  <span className="sub-icon">{sub.icon}</span>
                  <h3>{sub.name}</h3>
                  <p>Flowchart • Notes • MCQs</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <StudyPlanner />
        <AboutUs />
      </main>
    </div>
  );
}