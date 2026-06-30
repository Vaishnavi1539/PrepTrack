import Navbar from "../components/Navbar";
import questions from "../data/questions";
import { useEffect } from "react";
import gsap from "gsap";

function Notes() {

  useEffect(() => {
    gsap.from(".notes-page h1", {
      y: -30,
      opacity: 0,
      duration: 0.8,
    });

    gsap.from(".note-card", {
      y: 30,
      opacity: 0,
      stagger: 0.15,
      duration: 0.6,
      delay: 0.2,
    });
  }, []);

  const savedNotes = questions.filter((question) => {
    const note = localStorage.getItem(`note-${question.id}`);
    return note && note.trim() !== "";
  });

  return (
    <>
      <Navbar />

      <div className="notes-page">
        <h1>My Notes</h1>

        <p className="notes-subtitle">
          All your saved notes are available here for quick revision.
        </p>

        {savedNotes.length > 0 ? (
          savedNotes.map((question) => (
            <div
              key={question.id}
              className="note-card" >
              <h2>{question.title}</h2>

              <p>
                {localStorage.getItem(
                  `note-${question.id}`
                )}
              </p>
            </div>
          ))
        ) : (
          <div className="no-notes">
            <h2>No Notes Found 📝</h2>
            <p>
              Start solving questions and save your notes.
            </p>
          </div>
        )}
      </div>
    </>
  );
}

export default Notes;