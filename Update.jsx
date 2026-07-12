import { useState } from "react";  // added useState for serverMessage
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { update_specialist } from "../vjsApi";  // added update_specialist import

function Update() {

  const [serverMessage, setServerMessage] = useState("");  // added serverMessage state to show success/fail response from PHP

  const schema = z.object({
    Name: z.string().min(1, { message: "Name is required." }).max(30, { message: "Maximum 30 characters." }),
    ID: z.string().min(1, { message: "ID is required." }).max(20, { message: "Maximum 20 characters." }),
    Email: z.string().email({ message: "Invalid email address." }),
    Profession: z.string().min(1, { message: "Profession is required." }).max(20, { message: "Maximum 20 characters." }),
    Address: z.string().min(1, { message: "Address is required." }).max(50, { message: "Maximum 50 characters." }),
    Contact: z.string().min(11, { message: "Minimum 11 numbers." }).max(20, { message: "Maximum 20 numbers." }),
    Experience: z.string().min(1, { message: "Experience is required." }).max(20, { message: "Maximum 20 characters." }),
  });

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  // updated submit function — sends data to PHP via Axios instead of console.log
  async function submit(data) {
    try {
      const result = await update_specialist(data);  // call vjsApi function
      setServerMessage(result.message);              // show PHP response message
    } catch (error) {
      setServerMessage("A server error 500 occurred.");  // show error if server fails
    }
  }

  return (
    <div className="container mt-4">
      <div className="card shadow p-3">

        <form onSubmit={handleSubmit(submit)}>
          <input
            className="form-control mb-2"
            placeholder="Name"
            {...register("Name")}
          />
          {errors.Name && <p className="text-danger">{errors.Name.message}</p>}

          <input
            className="form-control mb-2"
            placeholder="ID"
            {...register("ID")}
          />
          {errors.ID && <p className="text-danger">{errors.ID.message}</p>}

          <input
            className="form-control mb-2"
            placeholder="Email"
            {...register("Email")}
          />
          {errors.Email && <p className="text-danger">{errors.Email.message}</p>}

          <input
            className="form-control mb-2"
            placeholder="Profession"
            {...register("Profession")}
          />
          {errors.Profession && <p className="text-danger">{errors.Profession.message}</p>}

          <input
            className="form-control mb-2"
            placeholder="Address"
            {...register("Address")}
          />
          {errors.Address && <p className="text-danger">{errors.Address.message}</p>}

          <input
            className="form-control mb-2"
            placeholder="Contact"
            {...register("Contact")}
          />
          {errors.Contact && <p className="text-danger">{errors.Contact.message}</p>}

          <input
            className="form-control mb-2"
            placeholder="Experience"
            {...register("Experience")}
          />
          {errors.Experience && <p className="text-danger">{errors.Experience.message}</p>}

          <button className="btn btn-warning">Update</button>
        </form>

        {/* shows success/fail message from PHP server */}
        {serverMessage && (
          <p className="text-center mt-2">
            <strong>{serverMessage}</strong>
          </p>
        )}

      </div>
    </div>
  );
}

export default Update;