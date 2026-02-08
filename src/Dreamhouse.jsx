import React from "react";

function Dreamhouse() {
  const images = [
    "C:\Users\navee\hayyoda\hayyoda\public\IMG_5320.JPG",
    "https://images.unsplash.com/photo-1526040652367-ac003a0475fe?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1465101162946-4377e57745c3?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=400&q=80"
  ];

  return (
    <div
      style={{
        height: "100vh",
        display: "grid",
        gridTemplateColumns: "repeat(5, 1fr)",
        gridTemplateRows: "repeat(2, 1fr)", // 5x2 = 10 images
        gap: "2px",
        overflow: "hidden",
      }}
    >
      {images.map((src, idx) => (
        <div
          key={idx}
          style={{
            backgroundImage: `url(${src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            width: "100%",
            height: "100%",
          }}
        />
      ))}

      {/* Overlay text */}
      <div
        style={{
          gridColumn: "1 / -1",
          gridRow: "1 / -1",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        <h2 style={{ fontFamily: "cursive", color: "#fff", textShadow: "2px 2px 6px #000", fontSize: "3rem", textAlign: "center" }}>
          Welcome to Dreamhouse 🌟
        </h2>
      </div>
    </div>
  );
}

export default Dreamhouse;
