import React, { useState } from "react";
import "../style/signup.css";
import axios from "axios";

const Signup = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    number: "",
    email: "",
    dob: "",
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/signup", formData);
      console.log("Frontend sent:", formData);
      alert(res.data.message);
      console.log(res.data);
    } catch (err) {
      console.error("Error connecting to backend:", err);
      alert("Signup failed. Please try again.");
    }
  };

  return (
    <div className="signup-container">
      <form className="signup-form" onSubmit={handleSubmit}>
        <h2>Sign Up</h2>

        <label htmlFor="fullname">Full Name</label>
        <input
          type="text"
          id="fullname"
          name="fullname"
          placeholder="Enter full name"
          value={formData.fullname}
          onChange={handleChange}
        />

        <label htmlFor="number">Mobile Number</label>
        <input
          type="tel"
          id="number"
          name="number"
          placeholder="Enter mobile number"
          value={formData.number}
          onChange={handleChange}
        />

        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
        />

        <label htmlFor="dob">Date of Birth</label>
        <input
          type="date"
          id="dob"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
        />

        <label htmlFor="username">Username</label>
        <input
          type="text"
          id="username"
          name="username"
          placeholder="Choose username"
          value={formData.username}
          onChange={handleChange}
        />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          placeholder="Enter password"
          value={formData.password}
          onChange={handleChange}
        />

        <button type="submit" className="signup-btn">
          Sign Up
        </button>

        <span className="login-text">
          Already have an account? <a href="/login">Login</a>
        </span>
      </form>
    </div>
  );
};

export default Signup;
