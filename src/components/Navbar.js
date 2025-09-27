import React from "react";

const Navbar = ({ cartCount, goToCart, goToCheckout }) => {
  return (
    <nav style={styles.navbar}>
      <h2 style={styles.logo}>Didat Store</h2>
      <div style={styles.links}>
        <button onClick={goToCart} style={styles.link}>
          Cart ({cartCount})
        </button>
        <button onClick={goToCheckout} style={styles.link}>
          Checkout
        </button>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#007bff",
    color: "white",
  },
  logo: {
    margin: 0,
    fontWeight: "bold",
    fontSize: "20px",
  },
  links: {
    display: "flex",
    gap: "15px",
  },
  link: {
    backgroundColor: "white",
    color: "#007bff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Navbar;
