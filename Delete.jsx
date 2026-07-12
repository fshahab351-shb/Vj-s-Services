import { useState } from "react";  // removed useEffect, not needed
import { delete_specialist } from "../vjsApi";  // only delete_specialist needed

function Delete() {

  const [serverMessage, setServerMessage] = useState("");  // shows success/fail message from PHP

  async function handleDelete(data) {
    try {
      const result = await delete_specialist({ id: data.id });
      setServerMessage(result.message);
    } catch (error) {
      setServerMessage("A server error 500 occurred.");
    }
  }

  return (
    <div className="container mt-4">
      <div className="card shadow p-3">

        <input
          className="form-control mb-2"
          placeholder="Enter Specialist ID to Delete"
          id="specialistId"
        />

        <button
          className="btn btn-danger"
          onClick={() => handleDelete({ id: document.getElementById("specialistId").value })}
        >Delete</button>

        {/* shows success/fail message from PHP */}
        {serverMessage && (
          <p className="text-center mt-2">
            <strong>{serverMessage}</strong>
          </p>
        )}

      </div>
    </div>
  );
}

export default Delete;