import React from "react";
import Slider from "react-slick";
import "./Carousel.css";
import headphone1 from "../../assets/headphones1.jpg";
import headphone2 from "../../assets/headphones2.jpg";
import headphone3 from "../../assets/headphones3.jpg";
export default function Carousel() {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
    };
    const images = [headphone1, headphone2, headphone3];
    return (
        <section className="carousel-container">
            <Slider {...settings}>
                {images.map((img, i) => (
                <div key={i}>
                    <img src={img} alt={`Headphone ${i + 1}`} />
                </div>
                ))}
            </Slider>
        </section>
    );
}