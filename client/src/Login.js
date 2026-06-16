import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const logout = () => {
    localStorage.removeItem("user");
    alert("Logged Out Successfully");
    window.location.reload();
  };

  const login = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data)
      );

      alert("Login Successful");

      window.location.reload();
    } catch (error) {
      console.log(error);

      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert(error.message);
      }
    }
  };

  return (
    <div className="card p-4 mb-4">
      <h3 className="text-primary">User Login</h3>

      <form onSubmit={login}>
        <input
          type="email"
          className="form-control mb-3"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          required
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          required
        />

        {!localStorage.getItem("user") ? (
  <button type="submit" className="btn btn-primary">
    Login
  </button>
) : (
  <button
    type="button"
    className="btn btn-danger"
    onClick={logout}
  >
    Logout
  </button>
)}

      </form>

      
    </div>
  );
}

export default Login;