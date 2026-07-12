import { Link } from "react-router-dom";

function Index() {
  return (
    <div className="container mt-4">
      <div className="btn-group mb-3">
        <Link to="/admin/add"     className="btn btn-primary">Add</Link>
        <Link to="/admin/view"    className="btn btn-success">View</Link>
        <Link to="/admin/update"  className="btn btn-warning">Update</Link>
        <Link to="/admin/delete"  className="btn btn-danger">Delete</Link>

        <Link to="/admin/requests" className="btn btn-primary position-relative">
          Requests
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            4+
          </span>
        </Link>
      </div>
    </div>
  );
}

export default Index;  // ← only ONE export default per file