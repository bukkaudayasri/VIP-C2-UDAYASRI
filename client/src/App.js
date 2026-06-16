import React from "react";
import Register from "./Register";
import Login from "./Login";
import ComplaintForm from "./ComplaintForm";
import ComplaintList from "./ComplaintList";
import "./App.css";

function App() {
  const user = localStorage.getItem("user");
  const registered = localStorage.getItem("registered");

  const userData = user
    ? JSON.parse(user)
    : null;

  return (
    <div className="container mt-4">
      <nav className="navbar navbar-dark bg-dark mb-4 rounded">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">
            Online Complaint Registration System
          </span>
        </div>
      </nav>

      <h1 className="text-center text-primary mb-4">
        Online Complaint Registration System
      </h1>

      {/* Show Register first, then Login */}
      {!user && (
        !registered ? <Register /> : <Login />
      )}

      {/* After Login */}
      {user ? (
  <>
    <button
      className="btn btn-danger mb-3"
      onClick={() => {
        localStorage.removeItem("user");
        window.location.reload();
      }}
    >
      Logout
    </button>

    <div className="alert alert-success">
      Welcome, {userData?.user?.name}
    </div>

    <ComplaintForm />
    <ComplaintList />
  </>
) : (
        <div className="alert alert-warning mt-3">
          Please Login First to Access Complaints
        </div>
      )}

      <footer className="bg-dark text-white text-center p-3 mt-4 rounded">
        © 2026 Online Complaint Registration System
      </footer>
    </div>
  );
}

export default App;