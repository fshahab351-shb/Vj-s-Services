import { createBrowserRouter } from "react-router-dom";
import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "./Context/AuthContext";

// Landing
import LandingPage from "./LandingPage";

// Login
import Hero from "./Login/Hero";

// SignUp
import AsClient from "./SignUp/AsClient";
import AsSpecialist from "./SignUp/AsSpecialist";

// Admin
import AdminPortal from "./components/AdminPortal";

// About
import About from "./About";

// Services
import Services from "./Services";
import ProfessionPage from "./ProfessionPage";

// Specialist
import SpecialistDashboard from "./SpecialistDashboard";

// Protected route — only admin can access /admin
function ProtectedAdmin() {
  const { user } = useContext(AuthContext);
  if (!user || user.role !== "admin") {
    return <Navigate to="/login" />;  // redirect to login if not admin
  }
  return <AdminPortal />;
}

const router = createBrowserRouter([
  { path: "/",                  element: <LandingPage />    },
  { path: "/login",             element: <Hero />           },
  { path: "/signup/client",     element: <AsClient />       },
  { path: "/signup/specialist", element: <AsSpecialist />   },
  { path: "/admin",             element: <ProtectedAdmin /> },
  { path: "/about",    element: <About />    },
  { path: "/services",             element: <Services />       },
  { path: "/services/:profession", element: <ProfessionPage /> },
  { path: "/specialist/dashboard",      element: <SpecialistDashboard />  },
]);

export default router;