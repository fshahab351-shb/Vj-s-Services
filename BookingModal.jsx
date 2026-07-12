import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { create_booking } from "./vjsApi";

function BookingModal({ specialist, onClose }) {

  const [serverMessage, setServerMessage] = useState("");

  const schema = z.object({
    client_name:  z.string().min(1, { message: "Name is required."  }).max(100, { message: "Maximum 100 characters." }),
    client_email: z.string().email({ message: "Invalid email address." }),
    client_phone: z.string().min(11, { message: "Minimum 11 numbers." }).max(20, { message: "Maximum 20 numbers." }),
    date:         z.string().min(1, { message: "Date is required."  }),
    slot:         z.string().min(1, { message: "Slot is required."  }),
    problem:      z.string().min(1, { message: "Problem is required." }).max(255, { message: "Maximum 255 characters." }),
  });

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  async function submit(data) {
    try {
      const result = await create_booking({
        ...data,
        specialist_id:   specialist.id,          // from specialist card
        specialist_name: specialist.Name,        // from specialist card
        profession:      specialist.Profession,  // from specialist card
      });
      setServerMessage(result.message);
    } catch (error) {
      setServerMessage("A server error 500 occurred.");
    }
  }

  return (
    <>
      {/* Modal Backdrop */}
      <div
        className="modal-backdrop fade show"
        onClick={onClose}  // close modal when clicking outside
      ></div>

      {/* Modal */}
      <div className="modal fade show d-block" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">

            {/* Modal Header */}
            <div className="modal-header">
              <h5 className="modal-title fw-bold">
                Book {specialist.Name} — {specialist.Profession}
              </h5>
              <button
                className="btn-close"
                onClick={onClose}  // close modal on X click
              ></button>
            </div>

            {/* Modal Body */}
            <div className="modal-body">
              <form onSubmit={handleSubmit(submit)}>

                <input
                  className="form-control mb-2"
                  placeholder="Your Name"
                  {...register("client_name")}
                />
                {errors.client_name && <p className="text-danger">{errors.client_name.message}</p>}

                <input
                  className="form-control mb-2"
                  placeholder="Your Email"
                  type="email"
                  {...register("client_email")}
                />
                {errors.client_email && <p className="text-danger">{errors.client_email.message}</p>}

                <input
                  className="form-control mb-2"
                  placeholder="Your Phone"
                  {...register("client_phone")}
                />
                {errors.client_phone && <p className="text-danger">{errors.client_phone.message}</p>}

                <input
                  className="form-control mb-2"
                  placeholder="Date"
                  type="date"
                  {...register("date")}
                />
                {errors.date && <p className="text-danger">{errors.date.message}</p>}

                <input
                  className="form-control mb-2"
                  placeholder="Time Slot e.g. 10:00 AM"
                  {...register("slot")}
                />
                {errors.slot && <p className="text-danger">{errors.slot.message}</p>}

                <textarea
                  className="form-control mb-2"
                  placeholder="Describe your problem"
                  rows="3"
                  {...register("problem")}
                />
                {errors.problem && <p className="text-danger">{errors.problem.message}</p>}

                <button className="btn btn-primary w-100">Confirm Booking</button>

              </form>

              {/* Server message */}
              {serverMessage && (
                <p className="text-center mt-2">
                  <strong>{serverMessage}</strong>
                </p>
              )}

            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default BookingModal;