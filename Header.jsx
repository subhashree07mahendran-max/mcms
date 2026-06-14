import React from "react";
import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user")) || {
    name: "Guest User",
    role: "Citizen",
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const styles = {
    header: {
      height: "70px",
      background: "#1e40af",
      color: "white",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "0 25px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    },
    headerLeft: {
      display: "flex",
      flexDirection: "column",
    },
    title: {
      margin: 0,
      fontSize: "24px",
      fontWeight: "bold",
    },
    subtitle: {
      fontSize: "12px",
    },
    headerRight: {
      display: "flex",
      alignItems: "center",
      gap: "20px",
    },
    notificationBtn: {
      border: "none",
      background: "transparent",
      color: "white",
      fontSize: "22px",
      cursor: "pointer",
    },
    userInfo: {
      textAlign: "right",
    },
    userName: {
      margin: 0,
    },
    userRole: {
      color: "#dbeafe",
      fontSize: "12px",
    },
    logoutBtn: {
      background: "#dc2626",
      color: "white",
      border: "none",
      padding: "8px 16px",
      borderRadius: "5px",
      cursor: "pointer",
    },
  };

  return (
    <header style={styles.header}>
      <div style={styles.headerLeft}>
        <h2 style={styles.title}>MCMS</h2>
        <span style={styles.subtitle}>
          MLA Constituency Management System
        </span>
      </div>

      <div style={styles.headerRight}>
        <button style={styles.notificationBtn}>
          🔔
        </button>

        <div style={styles.userInfo}>
          <h4 style={styles.userName}>{user.name}</h4>
          <small style={styles.userRole}>{user.role}</small>
        </div>

        <button
          style={styles.logoutBtn}
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;