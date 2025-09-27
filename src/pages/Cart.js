import React from "react";

const Cart = ({ cart, removeFromCart, goToCheckout, goToDashboard }) => {
  return (
    <div>
      <h1 style={{ textAlign: "center", margin: "20px 0" }}>Cart Kamu</h1>
      <div style={styles.cartContainer}>
        {cart.length === 0 && <p style={{ textAlign: "center" }}>Cart kosong 😢</p>}
        {cart.map((item, index) => (
          <div key={index} style={styles.cartItem}>
            <img src={item.image} alt={item.name} style={styles.cartImage} />
            <div>
              <h3>{item.name}</h3>
              <p>Rp {item.price.toLocaleString()}</p>
              <button onClick={() => removeFromCart(index)} style={styles.removeButton}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button onClick={goToCheckout} style={styles.checkoutButton}>
          Checkout
        </button>
        <button onClick={goToDashboard} style={styles.backButton}>
          Kembali Belanja
        </button>
      </div>
    </div>
  );
};

const styles = {
  cartContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "20px",
  },
  cartItem: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "10px",
    marginBottom: "10px",
    width: "400px",
  },
  cartImage: {
    width: "80px",
    height: "80px",
    objectFit: "cover",
    marginRight: "10px",
    borderRadius: "6px",
  },
  removeButton: {
    padding: "5px 10px",
    backgroundColor: "red",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "5px",
  },
  checkoutButton: {
    padding: "8px 15px",
    backgroundColor: "green",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginRight: "10px",
  },
  backButton: {
    padding: "8px 15px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Cart;
