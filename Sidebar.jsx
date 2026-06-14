import React from "react";
import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: "📊" },
    { name: "Complaints", path: "/complaints", icon: "📋" },
    { name: "Projects", path: "/projects", icon: "🏗️" },
    { name: "Funds", path: "/funds", icon: "💰" },
    { name: "Officers", path: "/officers", icon: "👨‍💼" },
    { name: "Reports", path: "/reports", icon: "📈" },
    { name: "GIS Map", path: "/gis", icon: "🗺️" },
    { name: "Notifications", path: "/notifications", icon: "🔔" },
    { name: "Documents", path: "/documents", icon: "📁" },
    { name: "Profile", path: "/profile", icon: "👤" },
  ];

  const styles = {
    sidebar: {
      width: "250px",
      height: "100vh",
      backgroundColor: "#1e293b",
      color: "white",
      paddingTop: "20px",
      position: "fixed",
      left: 0,
      top: "70px",
      overflowY: "auto",
    },

    logo: {
      textAlign: "center",
      marginBottom: "25px",
      fontSize: "22px",
      fontWeight: "bold",
      color: "#60a5fa",
    },

    menu: {
      listStyle: "none",
      padding: 0,
      margin: 0,
    },

    menuItem: {
      margin: "5px 10px",
    },

    link: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "12px 15px",
      color: "white",
      textDecoration: "none",
      borderRadius: "8px",
      transition: "0.3s",
    },

    activeLink: {
      backgroundColor: "#2563eb",
      color: "#fff",
    },
  };

  return (
    <div style={styles.sidebar}>
      <div style={styles.logo}>MCMS Menu</div>

      <ul style={styles.menu}>
        {menuItems.map((item) => (
          <li key={item.path} style={styles.menuItem}>
            <Link
              to={item.path}
              style={{
                ...styles.link,
                ...(location.pathname === item.path
                  ? styles.activeLink
                  : {}),
              }}
            >
              <span>{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;