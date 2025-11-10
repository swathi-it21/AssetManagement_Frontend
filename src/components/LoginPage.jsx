import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  //  Validation for input fields
  const validate = () => {
    const newErrors = {};
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!email.includes("@")) newErrors.email = "Enter a valid email";
    if (!password.trim()) newErrors.password = "Password is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  //  Login handler
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validate()) {
      alert("Please correct the errors before logging in.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:8080/api/auth/login", {
        email,
        password,
      });

      //  Match backend response fields correctly
      const { token, role, id } = res.data;

      //  Save all important details in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      localStorage.setItem("employeeId", id); // fixed line

      //  Navigate based on role
      if (role === "ADMIN") {
        navigate("/admin-dashboard");
      } else if (role === "EMPLOYEE") {
        navigate("/employee-dashboard");
      } else {
        alert("Unknown role. Please contact admin.");
      }
    } catch (err) {
      console.error("Login failed:", err);
      alert("Invalid credentials. Please try again.");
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
      <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 w-[380px] text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Asset Management System
        </h2>

        {/* Centered Form */}
        <form onSubmit={handleLogin} className="flex flex-col items-center space-y-4">
          {/* Email */}
          <div className="w-full flex flex-col items-center">
            <label className="block text-gray-700 font-medium mb-1 text-left w-[250px]">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-[250px] p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-200 outline-none text-center"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="w-full flex flex-col items-center">
            <label className="block text-gray-700 font-medium mb-1 text-left w-[250px]">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-[250px] p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-200 outline-none text-center"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          {/* Green Sign In button */}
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
            Sign In
          </button>
        </form>

        {/* Register here section */}
        <div className="flex flex-col items-center mt-6 space-y-2">
          <p className="text-gray-700">New user?</p>
          <button
            onClick={() => navigate("/auth")}
            className="text-white font-medium px-4 py-2 rounded-md"
            style={{
              backgroundColor: "#4F46E5",
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
              width: "180px",
            }}
          >
            Register here
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
