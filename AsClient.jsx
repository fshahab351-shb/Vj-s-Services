import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";
import { register_client } from "../vjsApi"; // import Axios function

function AsClient() {

  // State to show server response message on screen
  const [serverMessage, setServerMessage] = useState("");

  const schema = z.object({
    Name: z.string().min(1, { message: "Name is required." }).max(30, { message: "Maximum 30 characters." }),
    Emailaddress: z.string().email({ message: "Invalid email address." }),
    Password: z.string().min(10, { message: "Minimum 10 characters." }),
    Address: z.string().min(1, { message: "Address is required." }).max(50, { message: "Maximum 50 characters." }),
    Cell: z.string().min(11, { message: "Minimum 11 numbers." }).max(20, { message: "Maximum 20 numbers." }),
    Slot: z.string().min(1, { message: "Slot is required." }).max(20, { message: "Maximum 20 characters." }),
  });

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const nameRef = useRef(null);

  useEffect(() => {
    nameRef.current.focus();
  }, []);

  // Updated submit function — sends data to PHP via Axios
  async function submit(data) {
    try {
      const result = await register_client(data); // call vjsApi function

      console.log(result); // ADD THIS

      setServerMessage(result.message);           // show PHP response message
    } catch (error) {

      console.log(error); // ADD THIS

      setServerMessage("A server error 500 occurred."); // show error if server fails
    }
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <div className="flex-grow-1">

      <form className="w-25 mx-auto mt-4" onSubmit={handleSubmit(submit)}>

        <div className="mb-1">
          <label htmlFor="exampleInputtext1" className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            id="exampleInputtext1"
            {...register("Name")}
            ref={(e) => {
              register("Name").ref(e);
              nameRef.current = e;
            }}
          />
          {errors.Name && <p className="text-danger">{errors.Name.message}</p>}
        </div>

        <div className="mb-1">
          <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
          <input
            type="email"
            className="form-control"
            id="exampleInputEmail1"
            {...register("Emailaddress")}
          />
          {errors.Emailaddress && <p className="text-danger">{errors.Emailaddress.message}</p>}
        </div>

        <div className="mb-1">
          <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            id="exampleInputPassword1"
            {...register("Password")}
          />
          {errors.Password && <p className="text-danger">{errors.Password.message}</p>}
        </div>

        <div className="mb-1">
          <label htmlFor="exampleInputAddress" className="form-label">Address</label>
          <input
            type="text"
            className="form-control"
            id="exampleInputAddress"
            {...register("Address")}
          />
          {errors.Address && <p className="text-danger">{errors.Address.message}</p>}
        </div>

        <div className="mb-1">
          <label htmlFor="exampleInputCell" className="form-label">Cell</label>
          <input
            type="text"
            className="form-control"
            id="exampleInputCell"
            {...register("Cell")}
          />
          {errors.Cell && <p className="text-danger">{errors.Cell.message}</p>}
        </div>

        <div className="mb-1">
          <label htmlFor="exampleInputSlot" className="form-label">Slot</label>
          <input
            type="text"
            className="form-control"
            id="exampleInputSlot"
            {...register("Slot")}
          />
          {errors.Slot && <p className="text-danger">{errors.Slot.message}</p>}
        </div>

        

        <div className="d-flex justify-content-end">
          <button type="submit" className="btn btn-primary">SignUp</button>
        </div>

      </form>

      {/* Show success or error message from PHP server */}
      {serverMessage && (
        <p className="text-center mt-2">
          <strong>{serverMessage}</strong>
        </p>
      )}

      </div>
      <Footer />
    </div>
  );
}

export default AsClient;