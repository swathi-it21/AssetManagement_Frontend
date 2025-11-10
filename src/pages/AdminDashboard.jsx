import React from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("⚠ Please log in again!");
      navigate("/login");
    } else {
      navigate(path);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  //  Added "Employee List" card here
  const menuItems = [
    {
      title: "Manage Categories",
      desc: "Add, edit, or delete categories used for assets.",
      path: "/categories",
    },
    {
      title: "Manage Assets",
      desc: "Add, edit, or assign assets to employees.",
      path: "/assets",
    },
    {
  title: "Employee List",
  desc: "View all employees.",
  path: "/admin/employees", //  matches App.jsx
},

    {
      title: "Asset Requests",
      desc: "View, approve, or reject asset requests.",
      path: "/admin/asset-requests",
    },
    {
      title: "Return Requests",
      desc: "Manage and approve returned assets.",
      path: "/admin/returns",
    },
    {
      title: "Audit Requests",
      desc: "View and create audit verifications.",
      path: "/admin/audit-requests",
    },
    {
      title: "Service Requests",
      desc: "Manage employee service requests.",
      path: "/admin/service-requests",
    },
  ];

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <h1 style={styles.title}>Welcome to Admin Dashboard</h1>
        <p style={styles.subtitle}>
          Manage your organization’s categories, assets, and employees efficiently in one place.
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
          <p>Over 500+ assets managed | 100+ requests processed successfully</p>
        </footer>
      </div>
    </div>
  );
};

/*  Updated Green Theme (Matches Employee Dashboard) */
const styles = {
  wrapper: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #e0f7ec, #f2fbf6)", // soft green gradient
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
    color: "#166534", // dark green tone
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

export default AdminDashboard;
