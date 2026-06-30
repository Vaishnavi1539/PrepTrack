import Navbar from "../components/Navbar";
import questions from "../data/questions";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const Dashboard = () => {
  const containerRef = useRef(null);

  const totalQuestions = questions.length;

  const solvedQuestions = questions.filter(
    (q) => localStorage.getItem(`question-${q.id}`) === "true"
  ).length;

  const unsolvedQuestions = totalQuestions - solvedQuestions;

  const completionPercentage = totalQuestions
    ? Math.round((solvedQuestions / totalQuestions) * 100)
    : 0;

  const easyQuestions = questions.filter(
    (q) => q.difficulty === "Easy"
  ).length;

  const mediumQuestions = questions.filter(
    (q) => q.difficulty === "Medium"
  ).length;

  const hardQuestions = questions.filter(
    (q) => q.difficulty === "Hard"
  ).length;

  const difficultyData = [
    { difficulty: "Easy", count: easyQuestions },
    { difficulty: "Medium", count: mediumQuestions },
    { difficulty: "Hard", count: hardQuestions },
  ];

  const pieData = [
    { name: "Solved", value: solvedQuestions },
    { name: "Unsolved", value: unsolvedQuestions },
  ];

  const COLORS = ["#22c55e", "#ef4444"];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".dashboard-header h1",
        {
          y: -40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
        }
      );

      gsap.fromTo(
        ".dashboard-header p",
        {
          y: 20,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: 0.2,
        }
      );

      gsap.fromTo(
        ".dashboard-card",
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.6,
          delay: 0.3,
          clearProps: "all",
        }
      );

      gsap.fromTo(
        ".progress-section",
        {
          x: -40,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          delay: 0.4,
        }
      );

      gsap.fromTo(
        ".topic-progress",
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: 0.5,
        }
      );

      gsap.fromTo(
        ".chart-section",
        {
          scale: 0.95,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 0.7,
          delay: 0.6,
        }
      );

      gsap.fromTo(
        ".recent-activity",
        {
          y: 20,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          delay: 0.7,
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Navbar />

      <div className="dashboard" ref={containerRef}>
        <div className="dashboard-header">
          <h1>Dashboard</h1>
          <p>Track your coding interview preparation progress.</p>
        </div>

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <h2>{totalQuestions}</h2>
            <p>Total Questions</p>
          </div>

          <div className="dashboard-card">
            <h2>{solvedQuestions}</h2>
            <p>Solved Questions</p>
          </div>

          <div className="dashboard-card">
            <h2>{unsolvedQuestions}</h2>
            <p>Unsolved Questions</p>
          </div>

          <div className="dashboard-card">
            <h2>{completionPercentage}%</h2>
            <p>Overall Progress</p>
          </div>
        </div>

        <div className="progress-section">
          <h2>Overall Progress</h2>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>

          <p>{completionPercentage}% Completed</p>
        </div>

        <div className="topic-progress">
          <h2>Topic Progress</h2>

          <div className="topic">
            <span>Arrays</span>
            <span>{questions.filter((q) => q.topic === "Arrays").length}</span>
          </div>

          <div className="topic">
            <span>Stack</span>
            <span>{questions.filter((q) => q.topic === "Stack").length}</span>
          </div>

          <div className="topic">
            <span>Trees</span>
            <span>{questions.filter((q) => q.topic === "Trees").length}</span>
          </div>

          <div className="topic">
            <span>DP</span>
            <span>{questions.filter((q) => q.topic === "DP").length}</span>
          </div>
        </div>

        <div className="chart-section">
          <h2>Solved vs Unsolved</h2>

          <PieChart width={400} height={300}>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="value"
              label
            >
              {pieData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>

          <h2>Difficulty Distribution</h2>

          <BarChart width={500} height={300} data={difficultyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="difficulty" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" fill="#3b82f6" />
          </BarChart>
        </div>

        <div className="recent-activity">
          <h2>Recent Activity</h2>
          <p>No activity yet. Start solving questions!</p>
        </div>
      </div>
    </>
  );
};

export default Dashboard;