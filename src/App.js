import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProductCard from "./components/ProductCard";
import Checkout from "./pages/Checkout";
import Cart from "./pages/Cart"; // <-- import Cart

const productsData = [
  { name: "Baju", price: 120000, image: "/assets/products/baju.jpg" },
  { name: "Jaket", price: 250000, image: "/assets/products/jaket.jpg" },
  { name: "Sepatu", price: 300000, image: "/assets/products/sepatu.jpg" },
  { name: "Celana", price: 150000, image: "/assets/products/celana.jpg" },
  { name: "Tas", price: 200000, image: "/assets/products/tas.jpg" },
  { name: "Topi", price: 80000, image: "/assets/products/topi.jpg" },
];

function App() {
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("dashboard");
  const [notification, setNotification] = useState("");

  const addToCart = (product) => {
    setCart([...cart, product]);
    setNotification(`${product.name} berhasil ditambahkan ke cart!`);
    setTimeout(() => setNotification(""), 2000);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const goToCart = () => setPage("cart");
  const goToCheckout = () => setPage("checkout");
  const goToDashboard = () => setPage("dashboard");

  return (
    <div>
      <Navbar cartCount={cart.length} goToCart={goToCart} goToCheckout={goToCheckout} />
      {notification && <div style={styles.notification}>{notification}</div>}

      {page === "dashboard" && (
        <div style={{ padding: "20px" }}>
          <h1 style={{ textAlign: "center", marginBottom: "20px", fontWeight: "bold", fontSize: "28px" }}>
            Rekomendasi Produk
          </h1>
          <div style={styles.productsContainer}>
            {productsData.map((product, index) => (
              <ProductCard key={index} product={product} addToCart={addToCart} />
            ))}
          </div>
        </div>
      )}

      {page === "cart" && (
        <Cart
          cart={cart}
          removeFromCart={removeFromCart}
          goToCheckout={goToCheckout}
          goToDashboard={goToDashboard}
        />
      )}

      {page === "checkout" && (
        <Checkout cart={cart} goToDashboard={goToDashboard} setCart={setCart} />
      )}

      <Footer />
    </div>
  );
}

const styles = {
  productsContainer: {
    display: "grid",
    gap: "20px",
    justifyItems: "center",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  },
  notification: {
    position: "fixed",
    top: "10px",
    left: "50%",
    transform: "translateX(-50%)",
    backgroundColor: "#28a745",
    color: "white",
    padding: "10px 20px",
    borderRadius: "8px",
    zIndex: 1000,
  },
};

export default App;
