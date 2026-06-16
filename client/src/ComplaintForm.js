import React, { useState } from "react";
import axios from "axios";

function ComplaintForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("Medium");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/complaints", {
        title,
        description,
        category,
        priority,
        status: "Pending",
      });

      alert("Complaint Submitted Successfully!");

      setTitle("");
      setDescription("");
      setCategory("");
      setPriority("Medium");

      window.location.reload();
    }catch (error) {
  console.log(error.response);
  alert(
    error.response?.data?.message ||
    error.message
  );
}
  };

  return (
    <div className="card p-4 mb-4">
      <h3 className="text-primary mb-4">
        Register Complaint
      </h3>

      <form onSubmit={handleSubmit}>

        {/* Title */}
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Complaint Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        {/* Description */}
        <div className="mb-3">
          <textarea
            className="form-control"
            rows="4"
            placeholder="Enter Complaint Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          ></textarea>
        </div>

        {/* Category */}
        <div className="mb-3">
          <select
            className="form-control"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Select Category</option>
            <option value="Roads">Roads</option>
            <option value="Electrical">Electrical</option>
            <option value="Water">Water</option>
            <option value="Sanitation">Sanitation</option>
            <option value="Public">Public</option>
            <option value="Utilities">Utilities</option>
          </select>
        </div>

        {/* Priority */}
        <div className="mb-3">
          <select
            className="form-control"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="Low">Low Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="High">High Priority</option>
          </select>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
        >
          Submit Complaint
        </button>

      </form>
    </div>
  );
}

export default ComplaintForm;

      