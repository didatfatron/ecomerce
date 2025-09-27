import React from "react";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p>© {new Date().getFullYear()} IKOMERS. All rights reserved.</p>
    </footer>
  );
};

const styles = {
  footer: {
    marginTop: "40px",
    padding: "15px",
    textAlign: "center",
    backgroundColor: "#f1f1f1",
    color: "#555",
    fontSize: "14px",
  },
};

export default Footer;
