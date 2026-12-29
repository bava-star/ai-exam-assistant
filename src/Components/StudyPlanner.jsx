import React, { useState } from "react";

const funnyGifts = [
  "🎉 Dancing Banana! 🍌💃",
  "🦄 Unicorn of Genius! ✨",
  "😎 Cool Pizza Slice! 🍕",
  "🚀 Rocket to 100/100! 🏆",
  "🐱 Party Cat says Meow! 🥳"
];

export default function StudyPlanner() {
  const [tasks, setTasks] = useState([
    { id: 1, day: "Day 1", topic: "Maths: Solve 5 Linear Equations", note: "Remember to balance both sides!", done: false },
    { id: 2, day: "Day 2", topic: "Science: Draw Photosynthesis Flowchart", note: "Sunlight + CO₂ + Water = Food", done: false },
    { id: 3, day: "Day 3", topic: "Tamil: Memorize 2 Thirukkural", note: "Write them once without seeing.", done: false }
  ]);
  const [reward, setReward] = useState("");

  const completeTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: true } : t)));
    const randomGift = funnyGifts[Math.floor(Math.random() * funnyGifts.length)];
    setReward(`🎁 Task Completed! Your Funny Gift: ${randomGift}`);
  };

  return (
    <section className="planner">
      <h2>📅 AI Daily Study Schedule & Notes</h2>
      {reward && <div className="reward-banner">{reward}</div>}
      <div className="task-list">
        {tasks.map((t) => (
          <div key={t.id} className={`task-card ${t.done ? "done" : ""}`}>
            <div>
              <strong>{t.day}: {t.topic}</strong>
              <p className="task-note">📌 Daily Note: {t.note}</p>
            </div>
            <button onClick={() => completeTask(t.id)} disabled={t.done}>
              {t.done ? "Finished ✅" : "Mark Done & Get Gift"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}