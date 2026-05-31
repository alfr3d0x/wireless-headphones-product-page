import './App.css';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import React from "react";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Carousel from "./components/Carousel/Carousel";
import Description from "./components/Description/Description";
import Features from "./components/Features/Features";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <div>
      <Header />
      <Hero />
      <Carousel />
      <Description />
      <Features />
      <Footer />
    </div>
  );
}
export default App;
