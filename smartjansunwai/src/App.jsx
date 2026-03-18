import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [showHome, setShowHome] = useState(false);
  const [text, setText] = useState("");
  const fullText = "Welcome to Smart Jansunwai";

  // typing effect
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i + 1));
      i++;
      if (i === fullText.length) clearInterval(interval);
    }, 80);

    return () => clearInterval(interval);
  }, []);

  // 🔹 Splash Screen
  if (!showHome) {
    return (
      <div className="splash">
        {/* Background Images */}
        <div className="bg-images">
          <img src="/download.jfif" alt="clean india" />
          {/* <img src="/" alt="smile india" />
          <img src="/clean3.jpg" alt="india" /> */}
        </div>

        {/* Overlay Content */}
        <div className="overlay">
          <h1 className="typing">{text}</h1>
          <p className="subtitle">Smart India 🇮🇳 | Clean India</p>

          <button className="enter-btn" onClick={() => setShowHome(true)}>
            Enter
          </button>
        </div>
      </div>
    );
  }

  // 🔹 Main Page (your previous UI)
  return (
    <div className="container">
      <header className="header">
        <div className="header-inner">
          <h1>जनसुनवाई - समाधान</h1>

          <button className="btn">Login</button>
          <button className="btn" onClick={() => setShowHome(false)}>
            Back
          </button>
        </div>
      </header>

      <nav className="navbar">
        <span>Home</span>
        <span>शासनादेश</span>
        <span>Download</span>
        <span>Anti Corruption</span>
        <span>Contact</span>
      </nav>

      <section className="hero">
        <h2>Public Grievance Redressal System</h2>
        <p>Register your complaints and track them easily</p>
      </section>

      <section className="cards">
        <div className="card">
          <h3>शिकायत पंजीकरण</h3>
          <button className="btn blue">Register</button>
        </div>

        <div className="card">
          <h3>शिकायत की स्थिति</h3>
          <button className="btn green">Track</button>
        </div>

        <div className="card">
          <h3>अनुस्मारक</h3>
          <button className="btn yellow">Reminder</button>
        </div>

        <div className="card">
          <h3>प्रतिक्रिया</h3>
          <button className="btn purple">Feedback</button>
        </div>
      </section>

      <footer className="footer">© 2026 Smart JanSunwai</footer>
    </div>
  );
}
