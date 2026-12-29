import React, { useState } from "react";

export default function LessonView({ subject, onBack }) {
  const [selectedOption, setSelectedOption] = useState({});
  const [feedback, setFeedback] = useState({});

  const checkAnswer = (qIndex, chosen, correct) => {
    setSelectedOption({ ...selectedOption, [qIndex]: chosen });
    setFeedback({
      ...feedback,
      [qIndex]: chosen === correct ? "✅ Correct! Great job!" : `❌ Wrong! Correct answer is: ${correct}`
    });
  };

  return (
    <div className="lesson-view">
      <button onClick={onBack} className="btn-back">← Back to Subjects</button>
      <h2>{subject.icon} {subject.name}</h2>

      {subject.lessons.map((lesson, idx) => (
        <div key={idx} className="lesson-card">
          <h3>{lesson.title}</h3>

          <h4>📊 Lesson Flowchart</h4>
          <div className="flowchart">
            {lesson.flowchart.map((step, i) => (
              <React.Fragment key={i}>
                <div className="flow-box">{step}</div>
                {i < lesson.flowchart.length - 1 && <span className="arrow">→</span>}
              </React.Fragment>
            ))}
          </div>

          <h4>📝 Easy Notes</h4>
          <p>{lesson.notes}</p>

          <h4>💡 Examples</h4>
          <ul>
            {lesson.examples.map((ex, i) => <li key={i}>{ex}</li>)}
          </ul>

          <h4>❓ Practice MCQs</h4>
          {lesson.mcqs.map((mcq, qIdx) => (
            <div key={qIdx} className="mcq-box">
              <p><strong>{mcq.question}</strong></p>
              <div className="options">
                {mcq.options.map((opt, oIdx) => (
                  <button
                    key={oIdx}
                    onClick={() => checkAnswer(qIdx, opt, mcq.answer)}
                    className={selectedOption[qIdx] === opt ? "opt selected" : "opt"}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {feedback[qIdx] && <p className="feedback">{feedback[qIdx]}</p>}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}