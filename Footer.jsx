import React from "react";

function Footer() {
  const styles = {
    footer: {
      backgroundColor: "#1e293b",
      color: "#ffffff",
      textAlign: "center",
      padding: "15px 20px",
      marginTop: "20px",
      borderTop: "1px solid #334155",
      fontSize: "14px",
    },

    title: {
      fontWeight: "bold",
      marginBottom: "5px",
    },

    text: {
      color: "#cbd5e1",
      margin: "3px 0",
    },
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.title}>
        MLA Constituency Management System (MCMS)
      </div>

      <p style={styles.text}>
        © {new Date().getFullYear()} MCMS. All Rights Reserved.
      </p>

      <p style={styles.text}>
        Developed for Constituency Administration & Citizen Services
      </p>
    </footer>
  );
}

export default Footer;