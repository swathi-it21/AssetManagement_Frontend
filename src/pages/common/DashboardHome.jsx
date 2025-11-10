import React from "react";
import { useNavigate } from "react-router-dom";

function DashboardHome() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen w-full flex flex-col bg-cover bg-center relative text-white"
      style={{
        backgroundImage: "url('/background.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/*  Top-right Login/Register */}
      <div className="top-right-buttons">
        <button
          onClick={() => navigate("/login")}
          className="px-4 py-2 bg-black/70 text-white rounded-md hover:bg-white hover:text-black font-semibold transition"
        >
          Login
        </button>
        <button
          onClick={() => navigate("/auth")}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-semibold transition"
        >
          Register
        </button>
      </div>

      {/*  Two-column layout */}
      <main className="relative z-20 flex flex-1 items-center justify-between px-20">
        {/* Left box: Logo */}
        <div className="flex-1 flex justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm">
            <img
              src="/hexaware-logo.png"
              alt="Hexaware Logo"
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* Right box: Empower text */}
        <div className="flex-1 flex justify-center">
          <div className="max-w-md text-left">
            <h1 className="text-5xl font-extrabold mb-4 text-white">
              Asset Management System
            </h1>
            <p className="text-lg text-gray-200 leading-relaxed mb-6">
              Empower your organization with a seamless digital platform to
              manage, monitor, and optimize assets — ensuring transparency,
              security, and efficiency across all departments.
            </p>
            <button
              onClick={() => navigate("/login")}
              className="px-8 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition font-semibold"
            >
              Get Started
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-20 text-center py-4 text-white text-sm tracking-wide">
        © {new Date().getFullYear()} Hexaware Technologies | Smart Solutions.
        Secure Assets. Sustained Growth.
      </footer>
    </div>
  );
}

export default DashboardHome;
