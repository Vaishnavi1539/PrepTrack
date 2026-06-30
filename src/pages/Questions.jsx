import questions from "../data/questions";
import { useState } from "react";
import { Link } from "react-router-dom";

function Questions() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");

  const topics = [
    "All",
    "Arrays",
    "Strings",
    "Stack",
    "Linked List",
    "Trees",
  ];

  const solvedCount = questions.filter(
    (question) =>
      localStorage.getItem(`question-${question.id}`) === "true"
  ).length;

  const totalQuestions = questions.length;

  const filteredQuestions = questions.filter((question) => {
    const matchesSearch = question.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesTopic =
      selectedTopic === "All" ||
      question.topic === selectedTopic;

    const isSolved =
      localStorage.getItem(`question-${question.id}`) === "true";

    const matchesStatus =
      statusFilter === "All" ||
      (statusFilter === "Solved" && isSolved) ||
      (statusFilter === "Unsolved" && !isSolved);

    const matchesDifficulty =
      difficultyFilter === "All" ||
      question.difficulty === difficultyFilter;

    return (
      matchesSearch &&
      matchesTopic &&
      matchesStatus &&
      matchesDifficulty
    );
  });

  return (
    <div className="questions-page">
      <h1>Coding Interview Questions</h1>

      <p className="questions-subtitle">
        Practice DSA questions by topic, difficulty, and track your progress.
      </p>

      <div className="progress-counter">
        <h3>
          🎯 Progress: {solvedCount} / {totalQuestions} Questions Solved
        </h3>
      </div>

      <input
        type="text"
        placeholder="🔍 Search Questions..."
        className="search-input"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <select
        className="topic-filter"
        value={selectedTopic}
        onChange={(e) => setSelectedTopic(e.target.value)}
      >
        {topics.map((topic) => (
          <option key={topic} value={topic}>
            {topic}
          </option>
        ))}
      </select>

      <select
        className="topic-filter"
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
      >
        <option value="All">All Questions</option>
        <option value="Solved">Solved Questions</option>
        <option value="Unsolved">Unsolved Questions</option>
      </select>

      <select
        className="topic-filter"
        value={difficultyFilter}
        onChange={(e) => setDifficultyFilter(e.target.value)}
      >
        <option value="All">All Difficulties</option>
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        <option value="Hard">Hard</option>
      </select>

      <div className="questions-container">
        {filteredQuestions.length > 0 ? (
          filteredQuestions.map((question) => (
            <Link
              key={question.id}
              to={`/question/${question.id}`}
              className="question-card-link"
            >
              <div className="question-card">
                <h3>{question.title}</h3>

                <p>
                  <strong>Topic:</strong> {question.topic}
                </p>

                <p
                  className={`difficulty ${question.difficulty.toLowerCase()}`}
                >
                  {question.difficulty === "Easy" && "🟢 Easy"}
                  {question.difficulty === "Medium" && "🟡 Medium"}
                  {question.difficulty === "Hard" && "🔴 Hard"}
                </p>
              </div>
            </Link>
          ))
        ) : (
          <div className="no-results">
            <h2>No Questions Found 😔</h2>
            <p>Try changing your search keyword or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Questions;