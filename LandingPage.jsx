import { Link } from "react-router-dom";
import Navbar from "./Shared/Navbar";
import { useContext, useState, useEffect } from "react";
import { view_specialists } from "./vjsApi";  // import fetch function
import { CartContext } from "./Context/CartContext";
import { ThemeContext } from "./Context/ThemeContext";
import { AuthContext } from "./Context/AuthContext";  // added for login check
import { useNavigate } from "react-router-dom";
import BookingModal from "./BookingModal";

function LandingPage() {

  const { addToCart } = useContext(CartContext);   //use CartContext here on cards in landingpage
    const { darkMode } = useContext(ThemeContext); // use ThemeContext here
    const { user } = useContext(AuthContext);  // added to check if user is logged in


   const [specialists, setSpecialists] = useState([]);  // replaced hardcoded array with state


   const [selectedSpecialist, setSelectedSpecialist] = useState(null);
const navigate = useNavigate();

useEffect(() => {                                     // fetch real specialists from DB on mount
  async function fetchSpecialists() {
    try {
      const result = await view_specialists();
      setSpecialists(result.specialists);             // set real data from specialists table
    } catch (error) {
      console.log("Failed to load specialists.");
    }
  }
  fetchSpecialists();
}, []);



  function handleBookNow(specialist) {
  if (!user) {
    navigate("/login");  // not logged in → go to login
  } else {
    setSelectedSpecialist(specialist);  // logged in → open modal
  }
}


  const steps = [
    { number: "01", title: "Create Your Account", description: "Sign up as a client or specialist. Quick and easy registration with secure verification."   },
    { number: "02", title: "Choose a Specialist", description: "Browse verified profiles, read reviews, and select the perfect professional for your need." },
    { number: "03", title: "Book & Get Served",   description: "Pick a time slot, confirm your booking, and receive top-quality service at your doorstep." },
  ];

  const testimonials = [
    { stars: "★★★★★", review: "Found an excellent doctor within minutes. The booking process was seamless and the specialist was very professional.", initials: "ZA", name: "Zain Ahmed",  location: "Lahore",    color: "bg-success" },
    { stars: "★★★★★", review: "The plumber fixed our pipe issue in no time. Very affordable and reliable. Highly recommend Vj's Services!",          initials: "FN", name: "Fatima Noor", location: "Karachi",   color: "bg-dark"    },
    { stars: "★★★★☆", review: "Our wedding was planned perfectly by Sara. Every detail was handled with care. It was truly the day of our dreams!",   initials: "HB", name: "Hassan Baig", location: "Islamabad", color: "bg-warning" },
  ];

  return (
    <div className={darkMode ? "bg-dark text-white" : "bg-white text-dark"}> 
       {/*wrap entire return content in a single <div> above with the conditional class for ThemeContext*/}
      <Navbar />

      

      {/* ── Hero ── */}
      <div className="bg-dark text-white py-5">
        <div className="container text-center">

          <h1 className="display-5 fw-bold mb-3">
            Find the Right Specialist <br /> for Every Need
          </h1>

          <p className="text-secondary mb-4 fs-6 mx-auto" style={{maxWidth:"500px"}}>
            Connect instantly with verified doctors, plumbers, event organizers,
            and more — all in one place. Book in minutes, get results today.
          </p>

          <div className="d-flex justify-content-center align-items-center gap-3 mb-4">

            <img src="/logo.png" alt="Logo" className="img-fluid" style={{maxHeight:"150px"}}/>

            {/* SignUp Dropdown */}
            <div className="dropdown">
              <button className="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                SignUp
              </button>
              <ul className="dropdown-menu">
                <li><Link className="dropdown-item" to="/signup/client">As Client</Link></li>
                <li><Link className="dropdown-item" to="/signup/specialist">As Specialist</Link></li>
              </ul>
            </div>

            <Link to="/login">
              <button className="btn btn-primary">Already have Account</button>
            </Link>

          </div>
        </div>
      </div>



      {/* ── Carousel ── */}
      <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="2"></button>
        </div>
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src="/Hospital.jpg" className="d-block w-100" alt="Hospital" style={{height:"420px", objectFit:"cover"}}/>
          </div>
          <div className="carousel-item">
            <img src="/House.jpg" className="d-block w-100" alt="House" style={{height:"420px", objectFit:"cover"}}/>
          </div>
          <div className="carousel-item">
            <img src="/Gym.jpg" className="d-block w-100" alt="Gym" style={{height:"420px", objectFit:"cover"}}/>
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>



   {/* ── Service Cards ── */}
<div className="container py-5">
  <div className="text-center mb-5">
    <span className="badge bg-success mb-2 px-3 py-2">OUR SERVICES</span>
    <h2 className="fw-bold">Meet Our Top Specialists</h2>
    <p className="text-muted mx-auto" style={{maxWidth:"480px"}}>
      Browse verified professionals across multiple categories. Quality service, guaranteed.
    </p>
  </div>
  <div className="row justify-content-center g-4">
    {specialists.map((specialist, index) => (
      <div className="col-md-4" key={index}>
        <div className="card h-100 shadow-sm border-0">
           
           <img
  src={(() => {
    const images = {
        "Driver":      "/pexels-ihor-lypnytskyi-117692765-12970758.jpg",
        "teacher": "/pexels-kampus-8441789.jpg",
        "Labour":      "/pexels-kindelmedia-6868183.jpg",
    };
    return images[specialist.Profession] || "/logo.png";  // fallback to logo if no image found
  })()}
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

           <button
            className="btn btn-primary w-100 mb-2"
             onClick={() => handleBookNow(specialist)}
             >Book Now</button>
            <button className="btn btn-outline-success w-100" onClick={() => addToCart(specialist)}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>



      {/* ── How It Works ── */}
      <div className="bg-light py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-success mb-2 px-3 py-2">PROCESS</span>
            <h2 className="fw-bold">How It Works</h2>
            <p className="text-muted">Get connected with the right specialist in just 3 simple steps.</p>
          </div>
          <div className="row g-4 text-center">
            {steps.map((step, index) => (
              <div className="col-md-4" key={index}>
                <div className="card border-0 shadow-sm h-100 p-3">
                  <div className="display-6 fw-bold text-success mb-3">{step.number}</div>
                  <h5 className="fw-bold">{step.title}</h5>
                  <p className="text-muted small">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Testimonials ── */}
      <div className="container py-5">
        <div className="text-center mb-5">
          <span className="badge bg-success mb-2 px-3 py-2">TESTIMONIALS</span>
          <h2 className="fw-bold">What Our Clients Say</h2>
          <p className="text-muted">Real experiences from real people across Pakistan.</p>
        </div>
        <div className="row g-4">
          {testimonials.map((testimonial, index) => (
            <div className="col-md-4" key={index}>
              <div className="card border-0 shadow-sm h-100 p-3">
                <div className="text-warning mb-2">{testimonial.stars}</div>
                <p className="text-muted fst-italic small">"{testimonial.review}"</p>
                <div className="d-flex align-items-center gap-2 mt-auto">
                  <div className={`rounded-circle ${testimonial.color} text-white d-flex align-items-center justify-content-center fw-bold`} style={{width:"40px", height:"40px"}}>
                    {testimonial.initials}
                  </div>
                  <div>
                    <div className="fw-semibold small">{testimonial.name}</div>
                    <div className="text-muted" style={{fontSize:"0.75rem"}}>Client — {testimonial.location}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>



      {/* ── CTA Banner ── */}
      <div className="bg-primary text-white text-center py-5">
        <div className="container">
          <span className="badge bg-light text-primary mb-3 px-3 py-2">GET STARTED TODAY</span>
          <h2 className="fw-bold mb-3">Ready to Find Your Specialist?</h2>
          <p className="opacity-75 mb-4">Join thousands of satisfied clients across Pakistan. Sign up free today.</p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link to="/signup/client">
              <button className="btn btn-light fw-semibold px-4">Sign Up as Client</button>
            </Link>
            <Link to="/signup/specialist">
              <button className="btn btn-outline-light fw-semibold px-4">Join as Specialist</button>
            </Link>
          </div>
        </div>
      </div>



      {/* ── Footer ── */}
      <footer className="bg-dark text-white pt-5 pb-3">
        <div className="container">
          <div className="row g-4 mb-4">
            <div className="col-lg-4">
              <h5 className="fw-bold mb-3">Vj's <span className="text-success">Services</span></h5>
              <p className="text-secondary small">Pakistan's most trusted platform connecting clients with verified specialists. Quality service, every time.</p>
            </div>
            <div className="col-6 col-lg-2">
              <h6 className="text-uppercase fw-bold mb-3 small">Company</h6>
              <ul className="list-unstyled">
                <li className="mb-2"><Link to="/" className="text-secondary text-decoration-none small">About Us</Link></li>
                <li className="mb-2"><Link to="/" className="text-secondary text-decoration-none small">How It Works</Link></li>
                <li className="mb-2"><Link to="/" className="text-secondary text-decoration-none small">Careers</Link></li>
                <li className="mb-2"><Link to="/" className="text-secondary text-decoration-none small">Contact</Link></li>
              </ul>
            </div>
            <div className="col-6 col-lg-2">
              <h6 className="text-uppercase fw-bold mb-3 small">Services</h6>
              <ul className="list-unstyled">
                <li className="mb-2"><Link to="/" className="text-secondary text-decoration-none small">Doctors</Link></li>
                <li className="mb-2"><Link to="/" className="text-secondary text-decoration-none small">Plumbers</Link></li>
                <li className="mb-2"><Link to="/" className="text-secondary text-decoration-none small">Event Organizers</Link></li>
                <li className="mb-2"><Link to="/" className="text-secondary text-decoration-none small">All Services</Link></li>
              </ul>
            </div>
            <div className="col-6 col-lg-2">
              <h6 className="text-uppercase fw-bold mb-3 small">Account</h6>
              <ul className="list-unstyled">
                <li className="mb-2"><Link to="/signup/client" className="text-secondary text-decoration-none small">Sign Up</Link></li>
                <li className="mb-2"><Link to="/login" className="text-secondary text-decoration-none small">Log In</Link></li>
              </ul>
            </div>
            <div className="col-6 col-lg-2">
              <h6 className="text-uppercase fw-bold mb-3 small">Legal</h6>
              <ul className="list-unstyled">
                <li className="mb-2"><Link to="/" className="text-secondary text-decoration-none small">Privacy Policy</Link></li>
                <li className="mb-2"><Link to="/" className="text-secondary text-decoration-none small">Terms of Service</Link></li>
                <li className="mb-2"><Link to="/" className="text-secondary text-decoration-none small">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>

      {/* Show BookingModal when specialist is selected */}
      {selectedSpecialist && (
        <BookingModal
          specialist={selectedSpecialist}
          onClose={() => setSelectedSpecialist(null)}
        />
      )}

    </div>
  );
}

export default LandingPage;