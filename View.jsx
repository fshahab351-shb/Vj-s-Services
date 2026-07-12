import { useState, useEffect } from "react";  // imports for useState, useEffect
import { view_specialists } from "../vjsApi";  // added view_specialists import
;
function View() {

  const [specialists, setSpecialists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {                                      // useEffect to load data on mount
    async function fetchSpecialists() {                  // replaced dummy data with real DB fetch
      try {
        const result = await view_specialists();
        setSpecialists(result.specialists);              // set real data from database
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    }
    fetchSpecialists();
  }, []);                                                // empty dependency = run once on mount

  return (
    <div className="container mt-4">

      {loading ? (                                       // conditional loading display
        <p>Loading specialists...</p>
      ) : (
      <table className="table table-striped shadow">

        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>ID</th>
            <th>Email</th>
            <th>Profession</th>
            <th>Address</th>
            <th>Contact</th>
            <th>Experience</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {specialists.map((specialist, index) => (
            <tr key={index}>
              <td>{specialist.Name}</td>
              <td>{specialist.id}</td>
              <td>{specialist.Emailaddress}</td>
              <td>{specialist.Profession}</td>
              <td>{specialist.Address}</td>
              <td>{specialist.Cell}</td>
              <td>{specialist.Experience}</td>
              <td>
                <span className={`badge ${specialist.Status === "Active" ? "bg-success" : "bg-primary"}`}>
                  {specialist.Status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
      )}                                                  {/* close conditional */}

    </div>
  );
}

export default View;