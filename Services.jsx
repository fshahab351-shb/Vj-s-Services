import { Link } from "react-router-dom";
import Navbar from "./Shared/Navbar";
import Footer from "./Shared/Footer";

const professions = [
  { title: "Doctor",          emoji: "🩺", description: "Find verified doctors for all medical needs."           },
  { title: "Plumber",         emoji: "🔧", description: "Expert plumbers for home and office solutions."        },
  { title: "Event Organizer", emoji: "🎉", description: "Professional event planners for every occasion."       },
  { title: "Trainer",         emoji: "💪", description: "Certified trainers for fitness and skill development." },
  { title: "Psychologist",    emoji: "🧠", description: "Licensed psychologists for mental health support."     },
  { title: "Engineer",        emoji: "⚙️", description: "Skilled engineers for technical projects."             },
  { title: "Labour",          emoji: "🏗️", description: "Reliable labour for all kinds of work."               },
  { title: "Mechanic",        emoji: "🔩", description: "Expert mechanics for vehicle repairs."                 },
  { title: "Electrician",     emoji: "⚡", description: "Certified electricians for safe electrical work."      },
  { title: "Driver",          emoji: "🚗", description: "Professional drivers for safe and reliable transport." },
];

function Services() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />

      <div className="flex-grow-1">
        <div className="container py-5">

          <div className="text-center mb-5">
            <span className="badge bg-success mb-2 px-3 py-2">OUR SERVICES</span>
            <h2 className="fw-bold">Browse by Profession</h2>
            <p className="text-muted mx-auto" style={{maxWidth:"480px"}}>
              Select a profession to find verified specialists ready to help you.
            </p>
          </div>

          <div className="row justify-content-center g-4">
            {professions.map((profession, index) => (
              <div className="col-md-4" key={index}>
                <div className="card h-100 shadow-sm border-0">

                  {/* Emoji as general image */}
                  <div
                    className="d-flex align-items-center justify-content-center bg-light"
                    style={{height:"220px", fontSize:"80px"}}
                  >
                    {profession.emoji}
                  </div>

                  <div className="card-body">
                    <h5 className="card-title fw-bold">{profession.title}</h5>
                    <p className="card-text text-muted small">{profession.description}</p>
                    <Link to={`/services/${profession.title.toLowerCase().replace(" ", "-")}`}>
                      <button className="btn btn-primary w-100">View Specialists</button>
                    </Link>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Services;