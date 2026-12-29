// src/components/AboutUs.jsx
export default function AboutUs() {
  return (
    <section className="about-us" id="about">
      <h2>About Us</h2>
      <div className="about-grid">
        <div className="about-card">
          <h3>🎯 Our Mission</h3>
          <p>To help every student understand tough lessons in the simplest way possible using AI.</p>
        </div>
        <div className="about-card">
          <h3>🧠 Smart Learning</h3>
          <p>Visual flowcharts, crisp notes, and instant MCQs designed for faster exam revision.</p>
        </div>
        <div className="about-card">
          <h3>🏆 Fun Rewards</h3>
          <p>Studying shouldn't be boring! Earn funny emoji gifts every time you finish your daily target.</p>
        </div>
      </div>
    </section>
  );
}