import React from "react";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <span className="product-tag">
          Premium Wireless Headphones
        </span>
        <h2>Experience True Silence</h2>
        <p>
          Immerse yourself in music and block out noise...
        </p>
        <button>Buy Now</button>
      </div>
    </section>
  );
}