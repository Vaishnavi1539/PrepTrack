import {Link} from "react-router-dom";
function Navbar() {
  return (
    <nav className="navbar">
        <div className="logo">
          <h2>PrepTrack</h2>  
        </div>
       <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/Dashboard">Dashboard</Link>
        <Link to="/Questions">Questions</Link>
        <Link to="/Notes">Notes</Link>
         <Link to="/Roadmap">Roadmap</Link>
       </div>
    </nav>
  );
}

export default Navbar;