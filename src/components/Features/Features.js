import React from "react";
import "./Features.css";

export default function Features() {
    return (
        <section id="features" className="features">
            <div className="features-grid">
                <div className="feature-card">
                    <h3>Noise Cancellation</h3>
                    <p>Industry-leading ANC technology.</p>
                </div>

                <div className="feature-card">
                    <h3>40 Hour Battery</h3>
                    <p>Listen all week without charging.</p>
                </div>

                <div className="feature-card">
                    <h3>Bluetooth 5.3</h3>
                    <p>Fast and reliable wireless connection.</p>
                </div>
            </div>
        </section>
    );
}