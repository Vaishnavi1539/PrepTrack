import { useEffect } from "react";
import gsap from "gsap";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  useEffect(() => {
  console.log("GSAP running");
}, []);
useEffect(() => {
  const tl = gsap.timeline();

  tl.from(".hero h1", {
    y: -50,
    opacity: 0,
    duration: 1,
  })
    .from(".hero p", {
      y: 30,
      opacity: 0,
      duration: 0.8,
    }, "-=0.4")
    .fromTo(
      ".hero-buttons button",
      {
        y: 20,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 0.5,
        clearProps: "all"
      },
      "-=0.3"
    );

  return () => tl.kill();
}, []);
  return (
    <div className="home">
      
      {/* Hero */}
      <div className="hero">
        <h1>
     Crack Your <span>Dream Tech Job</span> with PrepTrack
        </h1>

        <p> Master Data Structures & Algorithms with structured roadmaps,
            topic-wise coding questions, progress tracking, and personalized notes —
            all in one place.
        </p>

     <div className="hero-buttons">

<button className="primary-btn"
onClick={() => navigate("/questions")}>
   Start Practicing
</button>

<button className="secondary-btn"
onClick={() => navigate("/dashboard")}>
View Dashboard</button>

</div>
</div>

      {/* Features */}
      <div className="features">
        <div className="feature-card">
          <h3>📘 DSA Questions</h3>
          <p>Practice coding questions topic-wise.</p>
        </div>

        <div className="feature-card">
          <h3>📊 Progress Tracking</h3>
          <p>Track solved questions and growth.</p>
        </div>

        <div className="feature-card">
          <h3>🗺️ Learning Roadmaps</h3>
          <p>Follow structured interview preparation paths.</p>
        </div>

        <div className="feature-card">
          <h3>📝 Personal Notes</h3>
          <p>Save important concepts and revision notes.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="stats">
        <div className="stat-card">
          <h2>450+</h2>
          <p>Coding Questions</p>
        </div>

        <div className="stat-card">
          <h2>15+</h2>
          <p>Topics Covered</p>
        </div>

        <div className="stat-card">
          <h2>100%</h2>
          <p>Track Progress</p>
        </div>
      </div>

      {/* CTA */}
      <div className="cta">
        <h2>Start your Interview Preparation Today</h2>

        <p>
          Practice coding questions, follow roadmaps, track progress and stay
          interview ready.
        </p>

        <button onClick={() => navigate("/questions")}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Home;