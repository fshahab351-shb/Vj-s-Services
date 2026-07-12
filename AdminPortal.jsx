import { useState, useEffect } from "react";  // added useEffect
import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";
import Add from "./Add";
import Delete from "./Delete";
import Update from "./Update";
import View from "./View";
import Requests from "./Requests";
import Footer from "../Shared/Footer";
import { view_requests } from "../vjsApi";  // for count

function AdminPortal() {
  const [activePage, setActivePage] = useState("add");
  const [requestCount, setRequestCount] = useState(0);  // real count from DB
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchCount() {
      try {
        const result = await view_requests();
        setRequestCount(result.count);  // count comes from view_requests.php
      } catch (error) {
        console.log("Failed to load request count.");
      }
    }
    fetchCount();
  }, []);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="d-flex flex-column min-vh-100">

      {/* Admin Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-success border-opacity-25 sticky-top">
        <div className="container">

          {/* Brand */}
          <span className="navbar-brand fw-bold fs-5 me-4">
            Vj's <span className="text-success">Services</span> <span className="text-danger small">Admin</span>
          </span>

          {/* Nav Links */}
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav mx-auto gap-2">
              <li className="nav-item">
                <button
                  className={`btn btn-sm fw-medium ${activePage === "add" ? "btn-success text-white" : "text-white-50 border-0 bg-transparent"}`}
                  onClick={() => setActivePage("add")}
                >Add</button>
              </li>
              <li className="nav-item">
                <button
                  className={`btn btn-sm fw-medium ${activePage === "view" ? "btn-success text-white" : "text-white-50 border-0 bg-transparent"}`}
                  onClick={() => setActivePage("view")}
                >View</button>
              </li>
              <li className="nav-item">
                <button
                  className={`btn btn-sm fw-medium ${activePage === "update" ? "btn-success text-white" : "text-white-50 border-0 bg-transparent"}`}
                  onClick={() => setActivePage("update")}
                >Update</button>
              </li>
              <li className="nav-item">
                <button
                  className={`btn btn-sm fw-medium ${activePage === "delete" ? "btn-success text-white" : "text-white-50 border-0 bg-transparent"}`}
                  onClick={() => setActivePage("delete")}
                >Delete</button>
              </li>
              <li className="nav-item">
                <button
                  className={`btn btn-sm fw-medium position-relative ${activePage === "requests" ? "btn-success text-white" : "text-white-50 border-0 bg-transparent"}`}
                  onClick={() => setActivePage("requests")}
                >
                  Requests
                  {/* shows real count, hides when 0 */}
                  {requestCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                      {requestCount}
                    </span>
                  )}
                </button>
              </li>
            </ul>

            {/* Logout Button */}
            <button
              className="btn btn-danger btn-sm px-3"
              onClick={handleLogout}
            >Log Out</button>

          </div>
        </div>
      </nav>

      {/* Page Content */}
      <div className="flex-grow-1">
        {activePage === "add"      && <Add />}
        {activePage === "view"     && <View />}
        {activePage === "update"   && <Update />}
        {activePage === "delete"   && <Delete />}
        {activePage === "requests" && <Requests />}
      </div>

      <Footer />

    </div>
  );
}

export default AdminPortal;