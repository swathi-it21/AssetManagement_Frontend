import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AuthPage1() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  //  Live validation
  useEffect(() => {
    const newErrors = {};

    if (!name.trim()) newErrors.name = "Name is required";

    // Email validation
    const emailRegex = /^[a-zA-Z0-9@.]+$/;
    if (!email) newErrors.email = "Email is required";
    else if (!email.includes("@")) newErrors.email = "Enter a valid email";
    else if (!emailRegex.test(email))
      newErrors.email = "No special characters allowed in email";

    // Phone validation
    if (!phone.match(/^[0-9]{10}$/) && phone.length > 0)
      newErrors.phone = "Phone number must be exactly 10 digits";

    // Password validation (4 to 8 characters)
    if (password.length === 0) newErrors.password = "Password is required";
    else if (password.length < 4)
      newErrors.password = "Password must be at least 4 characters";
    else if (password.length > 8)
      newErrors.password = "Password must not exceed 8 characters";

    setErrors(newErrors);
  }, [name, phone, email, password]);

  const validateBeforeSubmit = () => {
    return (
      name.trim() &&
      email &&
      email.includes("@") &&
      /^[a-zA-Z0-9@.]+$/.test(email) &&
      phone.match(/^[0-9]{10}$/) &&
      password.length >= 4 &&
      password.length <= 8
    );
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!validateBeforeSubmit()) {
      alert("Please correct the errors before submitting.");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:8080/api/auth/register",
        { name, phone, email, password },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Employee registered successfully!");
      navigate("/login");
    } catch (err) {
      console.error("Error registering employee:", err);
      if (err.response?.data?.includes("Email already exists")) {
        alert("Email already exists. Try a different one.");
      } else {
        alert("Registration failed. Try again later.");
      }
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        background: "linear-gradient(to bottom right, #e6f5ff, #fde8f0)",
      }}
    >
      {/* Outer white box */}
      <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 w-[400px] text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Register Employee
        </h2>

        {/* Centered form */}
        <form
          onSubmit={handleRegister}
          className="space-y-4 flex flex-col items-center"
        >
          {/* Name */}
          <div className="w-[250px] text-left">
            <label className="block text-gray-700 font-medium mb-1 text-center">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter name"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-200 outline-none text-center"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1 text-center">
                {errors.name}
              </p>
            )}
          </div>

          {/* Phone */}
          <div className="w-[250px] text-left">
            <label className="block text-gray-700 font-medium mb-1 text-center">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter 10-digit number"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-200 outline-none text-center"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1 text-center">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="w-[250px] text-left">
            <label className="block text-gray-700 font-medium mb-1 text-center">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-200 outline-none text-center"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1 text-center">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="w-[250px] text-left">
            <label className="block text-gray-700 font-medium mb-1 text-center">
              Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="4–8 characters"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-200 outline-none text-center"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1 text-center">
                {errors.password}
              </p>
            )}
          </div>

          {/* Register Button */}
          <button
            type="submit"
            style={{
              width: "250px",
              backgroundColor: "#16a34a",
              color: "white",
              fontWeight: "600",
              padding: "8px 0",
              borderRadius: "8px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#15803d")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#16a34a")}
          >
            Register
          </button>
        </form>

        {/* Go to Login */}
        <p className="text-gray-700 mt-4 text-center">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/login")}
            className="text-green-600 hover:underline font-medium"
          >
            Go to Login
          </button>
        </p>
      </div>
    </div>
  );
}

export default AuthPage1;
