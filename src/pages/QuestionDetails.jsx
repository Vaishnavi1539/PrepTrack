import { useParams } from "react-router-dom";
import questions from "../data/questions";
import { useState, useEffect } from "react";
import gsap from "gsap";

function QuestionDetails() {
  const { id } = useParams();

  const [solved, setSolved] = useState(
    localStorage.getItem(`question-${id}`) === "true"
  );

  const [notes, setNotes] = useState(
    localStorage.getItem(`note-${id}`) || ""
  );

  const question = questions.find(
    (q) => q.id === Number(id)
  );

  useEffect(() => {
    gsap.from(".question-details", {
      y: 30,
      opacity: 0,
      duration: 0.8,
    });
  }, []);

  if (!question) {
    return (
      <div className="question-details">
        <h2>Question Not Found</h2>
      </div>
    );
  }

  return (
    <div className="question-details">
      <h1>{question.title}</h1>

      <div className="question-info">
        <p>
          <strong>Topic:</strong> {question.topic}
        </p>

        <p>
          <strong>Difficulty:</strong>{" "}
          <span
            className={`difficulty ${question.difficulty.toLowerCase()}`}
          >
            {question.difficulty === "Easy" && "🟢 Easy"}
            {question.difficulty === "Medium" && "🟡 Medium"}
            {question.difficulty === "Hard" && "🔴 Hard"}
          </span>
        </p>

        <p>
          <strong>Question ID:</strong> {question.id}
        </p>
      </div>

      <a
        href={question.link}
        target="_blank"
        rel="noreferrer"
        className="leetcode-btn"
      >🚀 Solve on LeetCode </a>

      <button
        className="solve-btn"
        onClick={() => {
          const newStatus = !solved;

          setSolved(newStatus);

          localStorage.setItem(
            `question-${id}`,
            newStatus
          );
        }}
      >
        {solved ? "✅ Solved"
          : "✔ Mark as Solved"}
      </button>

      <div className="notes-section">
        <h2>My Notes</h2>

        <textarea
          placeholder="Write your notes here..."
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value);

            localStorage.setItem(
              `note-${id}`,
              e.target.value
            );
          }}
        ></textarea>
      </div>
    </div>
  );
}

export default QuestionDetails;