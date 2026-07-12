import { useState, useEffect } from "react";
import { view_requests, approve_specialist, reject_specialist } from "../vjsApi"; // import Axios functions

function Requests() {

  const [specialists, setSpecialists] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all pending requests from DB on mount
  const loadRequests = async () => {
    try {
      const result = await view_requests();
      if(result.success) {
        setSpecialists(result.requests); // set data from DB into state
      }
      setLoading(false);
    } catch (error) {
      console.log("Failed to load requests.");
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests(); // run once on mount
  }, []);

  // Approve button — copies to specialists table, deletes from pending_specialists
  const handleApprove = async (id) => {
    try {
      const result = await approve_specialist({ id });
      alert(result.message);
      loadRequests(); // refresh table after approve
    } catch (error) {
      alert("Server error occurred.");
    }
  };

  // Reject button — deletes from pending_specialists only
  const handleReject = async (id) => {
    try {
      const result = await reject_specialist({ id });
      alert(result.message);
      loadRequests(); // refresh table after reject
    } catch (error) {
      alert("Server error occurred.");
    }
  };

  return (
    <div className="container mt-4">

      {loading ? (
        <p>Loading requests...</p>
      ) : (
      <table className="table table-striped shadow">

        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Profession</th>
            <th>Experience</th>
            <th>Address</th>
            <th>Options</th>
          </tr>
        </thead>

        <tbody>
          {specialists.map((specialist, index) => (
            <tr key={index}>
              <td>{specialist.id}</td>
              <td>{specialist.Name}</td>
              <td>{specialist.Profession}</td>
              <td>{specialist.Experience}</td>
              <td>{specialist.Address}</td>
              <td>
                {/* Pass specialist id to approve and reject handlers */}
                <button className="btn btn-success btn-sm me-2" onClick={() => handleApprove(specialist.id)}>Approve</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleReject(specialist.id)}>Reject</button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
      )}                                                  {/* close conditional*/}

    </div>
  );
}

export default Requests;