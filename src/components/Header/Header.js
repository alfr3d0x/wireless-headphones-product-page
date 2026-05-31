import React from "react";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="logo">
        SONIQ
      </div>
      <nav>
        <a href="#features">Features</a>
        <a href="#description">Description</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}