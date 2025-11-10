import React from "react";
import { useNavigate } from "react-router-dom";

const EmployeeDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("employeeId");
    navigate("/login");
  };

  const handleNavigation = (path) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("⚠ Please log in again!");
      navigate("/login");
    } else {
      navigate(path);
    }
  };

  const menuItems = [
    { title: "View Categories", desc: "See all asset categories available.", path: "/employee-categories" },
    { title: "View Assets", desc: "View and request available assets.", path: "/employee-assets" },
    { title: "My Requests", desc: "Track your asset requests.", path: "/employee-requests" },
    { title: "My Assigned Assets", desc: "View assets assigned to you by admin.", path: "/employee-assigned-assets" },
    { title: "Return Assets", desc: "Return your assigned assets.", path: "/employee-return" },
    { title: "Verify Audits", desc: "Verify or reject assigned audit requests.", path: "/employee/audit-verify" },
    

    { title: "Service Requests", desc: "Raise a request for asset service or repair.", path: "/employee/service-request" },
  ];

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <h1 style={styles.title}>Welcome to Employee Dashboard</h1>
        <p style={styles.subtitle}>
          Manage your assigned assets, requests, and audits seamlessly in one place.
        </p>

        <div style={styles.gridContainer}>
          {menuItems.map((item, index) => (
            <div
              key={index}
              style={styles.card}
              onClick={() => handleNavigation(item.path)}
            >
              <h3 style={styles.cardTitle}>{item.title}</h3>
              <p style={styles.cardDesc}>{item.desc}</p>
            </div>
          ))}
        </div>

        <button style={styles.logoutButton} onClick={handleLogout}>
          Logout
        </button>

        <footer style={styles.footer}>
          <p>Empowering employees to manage assets efficiently</p>
        </footer>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #e0f7ec, #f2fbf6)",
    padding: "40px 20px",
  },
  container: {
    textAlign: "center",
    fontFamily: "'Poppins', sans-serif",
    width: "90%",
    maxWidth: "1200px",
  },
  title: {
    fontSize: "28px",
    color: "#166534",
    marginBottom: "10px",
  },
  subtitle: {
    color: "#444",
    marginBottom: "40px",
  },
  gridContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "25px",
    justifyContent: "center",
  },
  card: {
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    transition: "transform 0.25s ease, box-shadow 0.25s ease",
    cursor: "pointer",
  },
  cardTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#166534",
    marginBottom: "10px",
  },
  cardDesc: {
    color: "#555",
    fontSize: "14px",
    lineHeight: "1.5",
  },
  logoutButton: {
    marginTop: "40px",
    padding: "12px 40px",
    backgroundColor: "#22c55e",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  footer: {
    marginTop: "40px",
    color: "#444",
    fontSize: "14px",
  },
};

export default EmployeeDashboard;
