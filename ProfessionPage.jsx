import { useState, useEffect, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Navbar from "./Shared/Navbar";
import Footer from "./Shared/Footer";
import { get_by_profession } from "./vjsApi";
import { CartContext } from "./Context/CartContext";
import { AuthContext } from "./Context/AuthContext";
import BookingModal from "./BookingModal";  //  BookingModal import

// images mapping for each profession
const images = {
  "driver":      "/pexels-ihor-lypnytskyi-117692765-12970758.jpg",
  "electrician": "/pexels-jose-andres-pacheco-cortes-3641213-5463581.jpg",
  "labour":      "/pexels-kindelmedia-6868183.jpg",
};

function ProfessionPage() {

  const { profession } = useParams();          // gets profession from URL e.g. "driver"
  const [specialists, setSpecialists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSpecialist, setSelectedSpecialist] = useState(null);  // added for modal
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);     // to check if user is logged in
  const navigate = useNavigate();

  // capitalize first letter of each word to match DB e.g. "event-organizer" → "Event Organizer"
  const formattedProfession = profession
    .split("-")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  useEffect(() => {
    async function fetchSpecialists() {
      try {
        const result = await get_by_profession({ Profession: formattedProfession });
        setSpecialists(result.specialists);
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    }
    fetchSpecialists();
  }, [profession]);  // re-fetch when profession changes in URL

  function handleBookNow(specialist) {
  if (!user) {
    navigate("/login");  // not logged in → go to login
  } else {
    setSelectedSpecialist(specialist);  // logged in → open modal
  }
}
  

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />

      <div className="flex-grow-1">
        <div className="container py-5">

          <div className="text-center mb-5">
            <span className="badge bg-success mb-2 px-3 py-2">SPECIALISTS</span>
            <h2 className="fw-bold">{formattedProfession} Specialists</h2>
            <p className="text-muted">
              Browse verified {formattedProfession} specialists available for booking.
            </p>
          </div>

          {loading ? (
            <p className="text-center">Loading specialists...</p>
          ) : specialists.length === 0 ? (
            <p className="text-center text-muted">No specialists available for this profession yet.</p>
          ) : (
            <div className="row justify-content-center g-4">
              {specialists.map((specialist, index) => (
                <div className="col-md-4" key={index}>
                  <div className="card h-100 shadow-sm border-0">

                    {/* specific image for each profession */}
                    <img
                      src={images[profession] || "/logo.png"}  // fallback to logo if no image
                      className="card-img-top"
                      alt={specialist.Profession}
                      style={{height:"220px", objectFit:"cover"}}
                    />

                    <div className="card-body">
                      <h5 className="card-title fw-bold">{specialist.Profession}</h5>
                      <p className="card-text text-muted small">
                        {specialist.Name} <br/>
                        <span className="text-success fw-semibold">Experience: {specialist.Experience}</span> <br/>
                        {specialist.Address}
                      </p>

                      {/* Book Now — redirects to login if not logged in */}
                        <button
                          className="btn btn-primary w-100 mb-2"
                          onClick={() => handleBookNow(specialist)}  // pass specialist to modal
                          >Book Now</button>

                      {/* Add to Cart */}
                      <button
                        className="btn btn-outline-success w-100"
                        onClick={() => addToCart(specialist)}
                      >Add to Cart</button>

                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>

     {/* Show BookingModal when specialist is selected */}
      {selectedSpecialist && (
        <BookingModal
          specialist={selectedSpecialist}
          onClose={() => setSelectedSpecialist(null)}  // close modal
        />
      )}

      <Footer />
    </div>
  );
}

export default ProfessionPage;