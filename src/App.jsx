import {BrowserRouter,Routes,Route} from "react-router-dom";
import {useState,useEffect} from "react";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Questions from "./pages/Questions";
import QuestionDetails from "./pages/QuestionDetails";
import Notes from "./pages/Notes";
import Roadmap from "./pages/Roadmap";

function App(){
  const[darkMode,setDarkMode]=useState(
    localStorage.getItem("darkMode")==="true"
  );

  useEffect(()=>{
  localStorage.setItem("darkMode",darkMode);
  },[darkMode]);

  return(
     <div className={darkMode ? "dark-mode" : "light-mode"}>
      
      <button
        className="theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

    <BrowserRouter>
    <Routes>
       <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/questions" element={<Questions />} />
        <Route path="/question/:id" element={<QuestionDetails />} />
        <Route path="/notes" element={<Notes />} />
         <Route path="/Roadmap" element={<Roadmap />} />
    </Routes>
    </BrowserRouter>
    </div>
  )
}
export default App;