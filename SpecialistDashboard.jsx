import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Shared/Navbar";
import Footer from "./Shared/Footer";
import { specialist_dashboard } from "./vjsApi";
import { AuthContext } from "./Context/AuthContext";

function SpecialistDashboard() {

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [serverMessage, setServerMessage] = useState("");
  const { user } = useContext(AuthContext);  // get specialist id from AuthContext
  const navigate = useNavigate();

  useEffect(() => {
    // redirect to login if not logged in as specialist
    if (!user || user.role !== "specialist") {
      navigate("/login");
      return;
    }

    async function fetchBookings() {
      try {
        const result = await specialist_dashboard({
          action:        "get",           // fetch bookings action
          specialist_id: user.id,         // specialist id from AuthContext
        });
        setBookings(result.bookings);
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    }
    fetchBookings();
  }, []);

  // Accept or Reject booking
  async function handleStatus(booking_id, status) {
    try {
      const result = await specialist_dashboard({
        action:     "update",    // update booking status action
        booking_id: booking_id,
        status:     status,      // "accepted" or "rejected"
      });
      setServerMessage(result.message);

      // update booking status in UI instantly without page reload
      setBookings(bookings.map(booking =>
        booking.id === booking_id ? { ...booking, status: status } : booking
      ));
    } catch (error) {
      setServerMessage("A server error 500 occurred.");
    }
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />

      <div className="flex-grow-1">
        <div className="container py-5">

          <div className="text-center mb-5">
            <span className="badge bg-success mb-2 px-3 py-2">DASHBOARD</span>
            <h2 className="fw-bold">Welcome, {user?.name}</h2>
            <p className="text-muted">Manage your bookings below.</p>
          </div>

          {/* Server message */}
          {serverMessage && (
            <p className="text-center">
              <strong>{serverMessage}</strong>
            </p>
          )}

          {loading ? (
            <p className="text-center">Loading bookings...</p>
          ) : bookings.length === 0 ? (
            <p className="text-center text-muted">No bookings yet.</p>
          ) : (
            <table className="table table-striped shadow">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Client Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Date</th>
                  <th>Slot</th>
                  <th>Problem</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking, index) => (
                  <tr key={index}>
                    <td>{booking.id}</td>
                    <td>{booking.client_name}</td>
                    <td>{booking.client_email}</td>
                    <td>{booking.client_phone}</td>
                    <td>{booking.date}</td>
                    <td>{booking.slot}</td>
                    <td>{booking.problem}</td>
                    <td>
                      <span className={`badge ${
                        booking.status === "accepted" ? "bg-success" :
                        booking.status === "rejected" ? "bg-danger" :
                        "bg-warning"
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                    <td>
                      {booking.status === "pending" && (
                        <>
                          <button
                            className="btn btn-success btn-sm me-2"
                            onClick={() => handleStatus(booking.id, "accepted")}
                          >Accept</button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleStatus(booking.id, "rejected")}
                          >Reject</button>
                        </>
                      )}
                      {booking.status !== "pending" && (
                        <span className="text-muted small">Done</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

        </div>
      </div>

      <Footer />
    </div>
  );
}

export default SpecialistDashboard;