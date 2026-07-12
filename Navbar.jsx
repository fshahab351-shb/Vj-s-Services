import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { CartContext } from "../Context/CartContext";
import { ThemeContext } from "../Context/ThemeContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);  
  console.log("User from context in Navbar:", user); // Temporary i will remove it later

  const { cartItems } = useContext(CartContext);

  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-success border-opacity-25 sticky-top">
      <div className="container">

        {/* Brand */}
        <Link className="navbar-brand fw-bold fs-5 me-4" to="/">
          Vj's <span className="text-success">Services</span>
        </Link>

        {/* Mobile Toggler */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navMenu">

          {/* Nav Links */}
          <ul className="navbar-nav mx-auto gap-1">
            <li className="nav-item">
              <Link className="nav-link text-white-50 fw-medium" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white-50 fw-medium" to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white-50 fw-medium" to="/services">Services</Link>
            </li>
            
            {/* Admin link only visible to admin role */}
              {user && user.role === "admin" && (
              <li className="nav-item">
             <Link className="nav-link text-danger fw-bold" to="/admin">Admin</Link>
            </li>
           )}

             {/* Dashboard link only visible to specialist role */}
              {user && user.role === "specialist" && (
               <li className="nav-item">
               <Link className="nav-link text-success fw-bold" to="/specialist/dashboard">Dashboard</Link>
               </li>
           )}

          </ul>

          {/* Search + Buttons */}
          <div className="d-flex align-items-center gap-2">

            <input
              className="form-control form-control-sm rounded-pill bg-secondary border-0 text-white"
              type="text"
              placeholder="🔍 Search..."
              style={{width:"170px"}}
            />



            {/* Cart Badge */}      {/* for cartContext*/}
            <span className="badge bg-success">{cartItems.length}</span>

            {/* toggle button for ThemeContext */}
            <button className="btn btn-outline-light btn-sm" onClick={toggleTheme}>
  {darkMode ? "☀️ Light" : "🌙 Dark"}
</button>



      {/* Show signup and login only when not logged in */}
        {!user && (
  <>
    <div className="dropdown">
      <button
        className="btn btn-outline-success btn-sm dropdown-toggle"
        type="button"
        data-bs-toggle="dropdown"
      >
        Sign Up
      </button>
      <ul className="dropdown-menu dropdown-menu-end dropdown-menu-dark shadow border-0">
        <li><Link className="dropdown-item" to="/signup/client">As Client</Link></li>
        <li><Link className="dropdown-item" to="/signup/specialist">As Specialist</Link></li>
      </ul>
    </div>

    <Link to="/login">
      <button className="btn btn-success btn-sm px-3">Log In</button>
    </Link>
  </>
)}

  {/* Show only logout button when logged in — no welcome message */}
{user && (
  <button
    className="btn btn-danger btn-sm px-3"
    onClick={logout}
  >Log Out</button>
)}

          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;