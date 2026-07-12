import Navbar from "./Shared/Navbar";
import Footer from "./Shared/Footer";

function About() {
  const stats = [
    { number: "500+", label: "Specialists"    },
    { number: "1000+", label: "Happy Clients" },
    { number: "10+",  label: "Services"       },
    { number: "50+",  label: "Cities"         },
  ];

  const reasons = [
    { emoji: "✅", title: "Verified Specialists",   description: "All specialists are verified and approved by our admin team before appearing on the platform."  },
    { emoji: "⚡", title: "Quick Booking",           description: "Book a specialist in minutes. No long waiting times or complicated processes."                   },
    { emoji: "🔒", title: "Secure Platform",         description: "Your data is safe with us. We never share your personal information with anyone."               },
    { emoji: "🌍", title: "Serving Across Pakistan", description: "We connect clients with specialists across major cities all over Pakistan."                      },
  ];

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />

      <div className="flex-grow-1">

        {/* ── Hero Section ── */}
        <div className="bg-dark text-white py-5 text-center">
          <div className="container">
            <span className="badge bg-success mb-2 px-3 py-2">ABOUT US</span>
            <h1 className="fw-bold display-5 mb-3">
              Pakistan's Most Trusted <br /> Service Marketplace
            </h1>
            <p className="text-secondary mx-auto" style={{maxWidth:"500px"}}>
              Vj's Services connects clients with verified professionals across multiple
              categories — making quality service accessible to everyone.
            </p>
          </div>
        </div>

        {/* ── Who We Are ── */}
        <div className="container py-5">
          <div className="row align-items-center g-4">
            <div className="col-md-6">
              <span className="badge bg-success mb-2 px-3 py-2">WHO WE ARE</span>
              <h2 className="fw-bold mb-3">We Connect People with the Right Professionals</h2>
              <p className="text-muted">
                Vj's Services was founded with a simple mission — make it easy for people
                to find and book verified specialists for everyday needs. Whether you need
                a doctor, plumber, event organizer, or any other professional, we have you covered.
              </p>
              <p className="text-muted">
                Our platform ensures that every specialist is verified and approved before
                they can offer their services, giving clients peace of mind and confidence
                in every booking.
              </p>
            </div>
            <div className="col-md-6 text-center">
              <div style={{fontSize:"120px"}}>🤝</div>
            </div>
          </div>
        </div>

        {/* ── Stats ── */}
        <div className="bg-success text-white py-5">
          <div className="container">
            <div className="row text-center g-4">
              {stats.map((stat, index) => (
                <div className="col-6 col-md-3" key={index}>
                  <h2 className="fw-bold display-5">{stat.number}</h2>
                  <p className="mb-0">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Why Choose Us ── */}
        <div className="container py-5">
          <div className="text-center mb-5">
            <span className="badge bg-success mb-2 px-3 py-2">WHY CHOOSE US</span>
            <h2 className="fw-bold">Why Vj's Services?</h2>
            <p className="text-muted">Here's what makes us different from the rest.</p>
          </div>
          <div className="row g-4">
            {reasons.map((reason, index) => (
              <div className="col-md-6" key={index}>
                <div className="card border-0 shadow-sm h-100 p-3">
                  <div className="d-flex align-items-center gap-3 mb-2">
                    <span style={{fontSize:"40px"}}>{reason.emoji}</span>
                    <h5 className="fw-bold mb-0">{reason.title}</h5>
                  </div>
                  <p className="text-muted small">{reason.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Contact ── */}
        <div className="bg-light py-5">
          <div className="container text-center">
            <span className="badge bg-success mb-2 px-3 py-2">CONTACT US</span>
            <h2 className="fw-bold mb-4">Get In Touch</h2>
            <div className="row justify-content-center g-4">
              <div className="col-md-3">
                <div className="card border-0 shadow-sm p-4">
                  <div style={{fontSize:"40px"}}>📧</div>
                  <h6 className="fw-bold mt-2">Email</h6>
                  <p className="text-muted small">vjsservices@gmail.com</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card border-0 shadow-sm p-4">
                  <div style={{fontSize:"40px"}}>📞</div>
                  <h6 className="fw-bold mt-2">Phone</h6>
                  <p className="text-muted small">+92 300 1234567</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card border-0 shadow-sm p-4">
                  <div style={{fontSize:"40px"}}>📍</div>
                  <h6 className="fw-bold mt-2">Location</h6>
                  <p className="text-muted small">Abbottabad, Pakistan</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
}

export default About;