import React, { useState, useEffect } from "react";
import axios from "axios";

function ComplaintList() {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/complaints"
      );
      setComplaints(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const updateComplaint = async (id, status) => {
  try {
    await axios.put(
      `http://localhost:5000/api/complaints/${id}`,
      { status }
    );

    fetchComplaints();
  } catch (error) {
    console.error(error);
  }
};

  const deleteComplaint = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/complaints/${id}`
      );

      fetchComplaints();
    } catch (error) {
      console.error(error);
    }
  };

  const filteredComplaints = complaints.filter(
    (complaint) => {
      const matchesSearch =
        complaint.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        complaint.category
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ||
        complaint.status === statusFilter;

      return matchesSearch && matchesStatus;
    }
  );

  return (
    <div className="container mt-4">

      {/* Dashboard Cards */}
      <div className="row mb-4">

        <div className="col-md-4">
          <div className="card text-center bg-primary text-white p-3">
            <h5>Total Complaints</h5>
            <h2>{complaints.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-center bg-success text-white p-3">
            <h5>Resolved</h5>
            <h2>
              {
                complaints.filter(
                  (c) => c.status === "Resolved"
                ).length
              }
            </h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-center bg-warning text-dark p-3">
            <h5>Pending</h5>
            <h2>
              {
                complaints.filter(
                  (c) => c.status !== "Resolved"
                ).length
              }
            </h2>
          </div>
        </div>

      </div>

      {/* Search */}
      <input
        type="text"
        className="form-select mb-3"
        placeholder="Search complaints..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      {/* Status Dropdown */}
      <select
        className="form-select mb-3"
        value={statusFilter}
        onChange={(e) =>
          setStatusFilter(e.target.value)
        }
      >
        <option value="All">
          All Complaints
        </option>

        <option value="Pending">Pending</option>
<option value="In Progress">In Progress</option>
<option value="Resolved">Resolved</option>
      </select>

      <h2 className="mb-3 text-danger">
        Testing Dropdown
      </h2>

      {filteredComplaints.map(
        (complaint) => (
          <div
            key={complaint.complaintId}
            className="card mb-3 shadow-sm"
          >
            <div className="card-body">

              <h4>
                {complaint.title}
              </h4>

              <p>
                {complaint.description}
              </p>

            <p>
  <strong>Complaint ID:</strong>{" "}
{complaint.complaintId || complaint._id}
</p>

<p>
  <strong>
    Category:
  </strong>{" "}
  {complaint.category}
</p>

<p>
  <strong>
    Priority:
  </strong>{" "}
  <span
    className={`badge ${
      complaint.priority === "High"
        ? "bg-danger"
        : complaint.priority === "Medium"
        ? "bg-warning text-dark"
        : "bg-success"
    }`}
  >
    {complaint.priority}
  </span>
</p>

              <p>
                <strong>
                  Status:
                </strong>{" "}
                <span
  className={`badge ${
    complaint.status === "Resolved"
      ? "bg-success"
      : complaint.status === "In Progress"
      ? "bg-primary"
      : "bg-warning text-dark"
  }`}
>
  {complaint.status}
</span>
              </p>

              <p>
                <strong>
                  Created:
                </strong>{" "}
                {complaint.createdAt
                  ? new Date(
                      complaint.createdAt
                    ).toLocaleString()
                  : "Not Available"}
              </p>
              {/* In Progress Button */}
<button
  className="btn btn-warning me-2"
  disabled={
    complaint.status === "In Progress" ||
    complaint.status === "Resolved"
  }
  onClick={() =>
    updateComplaint(
      complaint._id,
      "In Progress"
    )
  }
>
  In Progress
</button>

{/* Mark Resolved Button */}
<button
  className="btn btn-success me-2"
  disabled={
    complaint.status === "Resolved"
  }
  onClick={() =>
    updateComplaint(
      complaint._id,
      "Resolved"
    )
  }
>
  Mark Resolved
</button>

{/* Delete Button */}
<button
  className="btn btn-danger"
  onClick={() => {
    if (
      window.confirm(
        "Are you sure you want to delete this complaint?"
      )
    ) {
      deleteComplaint(
        complaint._id
      );
    }
  }}
>
  Delete
</button>
            </div>
          </div>
        )
      )}
    </div>
  );
}

export default ComplaintList;