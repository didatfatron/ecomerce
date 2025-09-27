import React, { useState } from "react";

const Checkout = ({ cart, goToDashboard, setCart }) => {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState(""); // pesan tambahan
  const [isFinished, setIsFinished] = useState(false); // flag selesai checkout

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleFinish = () => {
    if (!name || !address) {
      alert("Mohon isi nama dan alamat terlebih dahulu!");
      return;
    }
    setIsFinished(true); // ubah tampilan menjadi output selesai
  };

  const handleBackToDashboard = () => {
    setCart([]); // kosongkan cart
    goToDashboard(); // kembali ke dashboard
  };

  if (isFinished) {
    return (
      <div style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
        <h2>Terima kasih sudah belanja di Didat Store!!</h2>
        <p><strong>{name}</strong></p>
        <p>Pesanan akan dikirim ke: <em>{address}</em></p>

        <div style={{ marginTop: "20px" }}>
          <h3>Detail Pembelian:</h3>
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} - Rp {item.price.toLocaleString()}
              </li>
            ))}
          </ul>
          <p><strong>Total: Rp {total.toLocaleString()}</strong></p>
          {note && (
            <p>Pesan Tambahan: "{note}"</p>
          )}
        </div>

        <button
          onClick={handleBackToDashboard}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            backgroundColor: "green",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Selesai
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Checkout</h1>

      {cart.length === 0 ? (
        <p style={{ textAlign: "center" }}>Cart kosong 😢</p>
      ) : (
        <>
          {/* Input Nama */}
          <div style={{ marginBottom: "15px" }}>
            <label>Nama Pembeli:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Masukkan nama"
              style={styles.input}
            />
          </div>

          {/* Input Alamat */}
          <div style={{ marginBottom: "15px" }}>
            <label>Alamat:</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Masukkan alamat pengiriman"
              style={{ ...styles.input, height: "80px" }}
            />
          </div>

          {/* Input Pesan Tambahan */}
          <div style={{ marginBottom: "15px" }}>
            <label>Pesan Tambahan:</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Tulis pesan tambahan jika ada"
              style={{ ...styles.input, height: "60px" }}
            />
          </div>

          {/* Detail Pembelian */}
          <div style={{ marginBottom: "20px" }}>
            <h3>Detail Pembelian:</h3>
            <ul>
              {cart.map((item, index) => (
                <li key={index}>
                  {item.name} - Rp {item.price.toLocaleString()}
                </li>
              ))}
            </ul>
            <p style={{ fontWeight: "bold" }}>Total: Rp {total.toLocaleString()}</p>
          </div>

          {/* Tombol Selesai */}
          <button onClick={handleFinish} style={styles.checkoutButton}>
            Selesai
          </button>
        </>
      )}
    </div>
  );
};

const styles = {
  input: {
    width: "100%",
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    marginTop: "5px",
    boxSizing: "border-box",
  },
  checkoutButton: {
    padding: "10px 20px",
    backgroundColor: "green",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Checkout;
