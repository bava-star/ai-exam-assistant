import React, { useState, useEffect } from "react";

const slides = [
  { title: "AI-Powered Exam Preparation", desc: "Clear every doubt instantly with your personal 24/7 AI Tutor." },
  { title: "Visual Flowcharts & Smart Notes", desc: "Master English, Tamil, Maths, Science & Social with easy visual flowcharts." },
  { title: "Daily Schedules & Funny Rewards", desc: "Complete your daily study tasks and unlock hilarious emoji gifts!" }
];

export default function Carousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="carousel">
      <div className="slide">
        <h1>{slides[index].title}</h1>
        <p>{slides[index].desc}</p>
        <div className="dots">
          {slides.map((_, i) => (
            <span
              key={i}
              className={i === index ? "dot active" : "dot"}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}