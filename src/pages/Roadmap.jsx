import questions from "../data/questions";
import roadmapData from "../data/roadmapData";
import { useEffect } from "react";
import gsap from "gsap";

function Roadmap() {
  useEffect(() => {
    gsap.from(".roadmap-page h1", {
      y: -30,
      opacity: 0,
      duration: 0.8,
    });

    gsap.from(".roadmap-card", {
      y: 20,
      opacity: 0,
      stagger: 0.15,
      duration: 0.6,
      delay: 0.2,
      clearProps: "all",
    });
  }, []);

  return (
    <div className="roadmap-page">
      <h1>DSA Learning Roadmap</h1>

      <p className="roadmap-subtitle">
        Track your progress topic by topic and stay consistent.
      </p>

      {roadmapData.map((item) => {
        const solvedCount = questions.filter(
          (q) =>
            q.topic === item.topic &&
            localStorage.getItem(`question-${q.id}`) === "true"
        ).length;

        // ✅ SAFE percentage calculation
        const percentage =
          item.total > 0
            ? Math.round((solvedCount / item.total) * 100)
            : 0;

        return (
          <div key={item.topic} className="roadmap-card">
            <h2>{item.topic}</h2>

            <p>
              <strong>Progress:</strong> {solvedCount} / {item.total} Questions Completed
            </p>

            <div className="roadmap-progress">
              <div
                className="roadmap-fill"
                style={{ width: `${percentage}%` }}/>
            </div>

            <p>{percentage}% Completed</p>
          </div>
        );
      })}
    </div>
  );
}

export default Roadmap;