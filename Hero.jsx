import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";
import { login_user } from "../vjsApi";          // added login_user import
import { useNavigate } from "react-router-dom";  // added useNavigate for redirect

function Hero() {
  const schema = z.object({
    Emailaddress: z.string().email({ message: "Invalid email address." }),
    Password: z.string().min(6, { message: "Minimum 6 characters." }),
  });

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();  // for redirecting after login

  const [serverMessage, setServerMessage] = useState("");  // shows success/fail message
  const [showToast, setShowToast] = useState(false);  // added for toast notification

  // updated submit — checks DB via PHP instead of just calling login()
  async function submit(data) {
    try {
      const result = await login_user(data);
      if(result.success) {
       login({ email: result.email, role: result.role, name: result.name, id: result.id });
       setShowToast(true);               // show toast
       setTimeout(() => {
       setShowToast(false);            // hide toast after 2 seconds
       
       if(result.role === "admin") {
        navigate("/admin");                   // admin goes to admin panel
        } else if(result.role === "specialist") {
  navigate("/specialist/dashboard");    // specialist goes to dashboard
        } else {
         navigate("/");                        // client goes to home
        }

      }, 2000);
    }
      else {
        setServerMessage(result.message);  // show error message
      }
    } catch (error) {
      setServerMessage("A server error 500 occurred.");
    }
  }

  return (
     <div className="d-flex flex-column min-vh-100">
      <Navbar />


      {/* Toast notification — shows on successful login */}
       {showToast && (
    <div
         style={{
         position: "fixed",
         top: "70px",
         right: "20px",
         zIndex: 9999,
         width: "200px",
       }}
       >
      <div className="toast show shadow" style={{backgroundColor: "#90EE90", color: "black"}}>
       <div className="toast-body fw-semibold">
        ✅ Login Successful!
       </div>
     </div>
    </div>
     )}

     <div className="flex-grow-1">
      <form
        onSubmit={handleSubmit(submit)}
        className="position-absolute top-50 start-50 translate-middle border p-4 rounded shadow bg-light"
      >
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
          <input
            type="email"
            className="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            {...register("Emailaddress")}
          />
          <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
          {errors.Emailaddress && <p className="text-danger">{errors.Emailaddress.message}</p>}
        </div>

        <div className="mb-3">
          <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            id="exampleInputPassword1"
            {...register("Password")}
          />
          {errors.Password && <p className="text-danger">{errors.Password.message}</p>}
        </div>

        <button type="submit" className="btn btn-primary">Submit</button>

        {/* shows success/fail message from PHP server */}
        {serverMessage && (
          <p className="text-center mt-2">
            <strong>{serverMessage}</strong>
          </p>
        )}

      </form>
      </div>
      <Footer />
    </div>
      );
}

export default Hero;