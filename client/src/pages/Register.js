// src/pages/Register.js
import React, { useState } from "react";
import { registerUser } from "../api";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminCode, setAdminCode] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Call your API
      const res = await registerUser({ name, email, password, adminCode: adminCode || undefined });

      // Success message from backend (if any)
      alert(res?.data?.message || "Registration successful!");

      // Clear form
      setName("");
      setEmail("");
      setPassword("");
      setAdminCode("");

      // Redirect to login
      navigate("/login");
    } catch (err) {
      // Safe error handling
      if (err.response && err.response.data) {
        alert(err.response.data.message || err.response.data.error || "Registration failed!");
      } else if (err.request) {
        console.error(err.request);
        alert("No response from server. Check backend or network.");
      } else {
        console.error(err.message);
        alert(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h1>Register</h1>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Admin Code (optional)"
          value={adminCode}
          onChange={(e) => setAdminCode(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
};

export default Register;
