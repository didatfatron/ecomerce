import React, { useState } from "react";

const ProductCard = ({ product, addToCart }) => {
  const [showDetail, setShowDetail] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [showNotif, setShowNotif] = useState(false);
  const [comment, setComment] = useState("");

  const stars = [1, 2, 3, 4, 5];

  const handleAddToCart = () => {
    addToCart(product);
    setShowNotif(true);
    setTimeout(() => setShowNotif(false), 2000);
  };

  return (
    <div
      style={{
        textAlign: "center",
        margin: "10px",
        position: "relative",
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "10px",
        width: "240px",
        backgroundColor: "#fff",
      }}
    >
      {/* Notifikasi */}
      {showNotif && (
        <div
          style={{
            position: "absolute",
            top: "-25px",
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: "#4CAF50",
            color: "white",
            padding: "5px 10px",
            borderRadius: "5px",
            fontSize: "12px",
            zIndex: 10,
          }}
        >
          Berhasil ditambahkan!
        </div>
      )}

      {/* Gambar */}
      <div
        style={{
          width: "220px",
          height: "200px",
          overflow: "hidden",
          borderRadius: "8px",
          cursor: "pointer",
          margin: "auto",
        }}
        onClick={() => setShowDetail(true)}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            transition: "transform 0.3s, box-shadow 0.3s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "none";
          }}
        />
      </div>

      {/* Nama & Harga */}
      <h3>{product.name}</h3>
      <p>Rp {product.price.toLocaleString()}</p>

      {/* Tombol Add to Cart di card utama */}
      <button
        onClick={handleAddToCart}
        style={{
          padding: "8px 15px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontSize: "14px",
          transition: "0.1s",
          marginTop: "5px",
        }}
        onMouseDown={(e) => (e.currentTarget.style.backgroundColor = "#3e8e41")}
        onMouseUp={(e) => (e.currentTarget.style.backgroundColor = "#4CAF50")}
      >
        Add to Cart
      </button>

      {/* Detail Modal (gambar + rating + komentar saja) */}
      {showDetail && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 10000,
          }}
          onClick={() => setShowDetail(false)}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "10px",
              width: "90%",
              maxWidth: "350px",
              textAlign: "center",
              position: "relative",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2>{product.name}</h2>
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "contain",
                marginBottom: "10px",
              }}
            />

            {/* Rating */}
            <div style={{ marginBottom: "10px" }}>
              {stars.map((star) => (
                <span
                  key={star}
                  style={{
                    cursor: "pointer",
                    color: (hoverRating || rating) >= star ? "#ffc107" : "#e4e5e9",
                    fontSize: "20px",
                  }}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                >
                  ★
                </span>
              ))}
            </div>

            {/* Komentar */}
            <textarea
              placeholder="Tambahkan komentar..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              style={{
                width: "90%",
                height: "50px",
                marginBottom: "10px",
                borderRadius: "5px",
                border: "1px solid #ccc",
                padding: "5px",
                resize: "none",
                fontSize: "14px",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductCard;
