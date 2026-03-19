import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [showHome, setShowHome] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showTrack, setShowTrack] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const [text, setText] = useState("");
  const fullText = "Welcome to Smart Jansunwai";

  const [complaintId, setComplaintId] = useState("");
  const [result, setResult] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    category: "",
    problem: "",
  });

  // Login state
  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  // 🔹 Typing effect
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i + 1));
      i++;
      if (i === fullText.length) clearInterval(interval);
    }, 80);

    return () => clearInterval(interval);
  }, []);

  // 🔹 Input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 🔹 Login change
  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  // 🔹 Generate Complaint ID
  const generateId = () => {
    return "SJ" + Math.floor(100000 + Math.random() * 900000);
  };

  // 🔹 Submit Complaint
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.category || !formData.problem) {
      alert("Please fill all required fields!");
      return;
    }

    const id = generateId();

    const complaint = {
      id,
      ...formData,
      status: "Pending",
    };

    const oldData = JSON.parse(localStorage.getItem("complaints")) || [];
    oldData.push(complaint);
    localStorage.setItem("complaints", JSON.stringify(oldData));

    alert("Complaint Registered!\nYour ID: " + id);

    setFormData({
      name: "",
      phone: "",
      email: "",
      category: "",
      problem: "",
    });

    setShowForm(false);
  };

  // 🔹 Track Complaint
  const handleTrack = () => {
    const data = JSON.parse(localStorage.getItem("complaints")) || [];
    const found = data.find((c) => c.id === complaintId);

    if (found) {
      setResult(found);
    } else {
      alert("No complaint found!");
      setResult(null);
    }
  };

  // 🔹 Login Submit
  const handleLoginSubmit = (e) => {
    e.preventDefault();

    if (loginData.username === "admin" && loginData.password === "1234") {
      alert("Login Successful ✅");
      setShowLogin(false);
    } else {
      alert("Invalid Credentials ❌");
    }
  };

  // 🔹 Splash Screen
  if (!showHome) {
    return (
      <div className="splash">
        <div className="bg-images">
          <img src="/download.jfif" alt="clean india" />
        </div>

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

  // 🔹 Login Page
  if (showLogin) {
    return (
      <div className="form-container">
        <h2>Login</h2>

        <form onSubmit={handleLoginSubmit} className="form">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={loginData.username}
            onChange={handleLoginChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={loginData.password}
            onChange={handleLoginChange}
          />

          <button type="submit" className="btn blue">
            Login
          </button>

          <button type="button" className="btn" onClick={() => setShowLogin(false)}>
            Back
          </button>
        </form>
      </div>
    );
  }

  // 🔹 Register Form Page
  if (showForm) {
    return (
      <div className="form-container">
        <h2>Complaint Registration</h2>

        <form onSubmit={handleSubmit} className="form">
          <input type="text" name="name" placeholder="Full Name *" value={formData.name} onChange={handleChange} />
          <input type="text" name="phone" placeholder="Phone Number *" value={formData.phone} onChange={handleChange} />
          <input type="email" name="email" placeholder="Email (optional)" value={formData.email} onChange={handleChange} />

          <select name="category" value={formData.category} onChange={handleChange}>
            <option value="">Select Problem Category *</option>
            <option value="water">Water Issue</option>
            <option value="electricity">Electricity</option>
            <option value="road">Road/Damage</option>
            <option value="sanitation">Sanitation</option>
            <option value="corruption">Corruption</option>
          </select>

          <textarea name="problem" placeholder="Describe your problem *" rows="4" value={formData.problem} onChange={handleChange}></textarea>

          <button type="submit" className="btn blue">Submit Complaint</button>
          <button type="button" className="btn" onClick={() => setShowForm(false)}>Back</button>
        </form>
      </div>
    );
  }

  // 🔹 Track Page
  if (showTrack) {
    return (
      <div className="form-container">
        <h2>Track Complaint</h2>

        <input
          type="text"
          placeholder="Enter Complaint ID"
          value={complaintId}
          onChange={(e) => setComplaintId(e.target.value)}
        />

        <button className="btn green" onClick={handleTrack}>
          Track
        </button>

        {result && (
          <div className="result">
            <p><b>Name:</b> {result.name}</p>
            <p><b>Category:</b> {result.category}</p>
            <p><b>Problem:</b> {result.problem}</p>
            <p><b>Status:</b> {result.status}</p>
          </div>
        )}

        <button className="btn" onClick={() => setShowTrack(false)}>
          Back
        </button>
      </div>
    );
  }

  // 🔹 MAIN PAGE (Original UI)
  return (
    <div className="container">
      <header className="header">
        <div className="header-inner">
          <h1>जनसुनवाई - समाधान</h1>

          <button className="btn" onClick={() => setShowLogin(true)}>
            Login
          </button>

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
          <button className="btn blue" onClick={() => setShowForm(true)}>
            Register
          </button>
        </div>

        <div className="card">
          <h3>शिकायत की स्थिति</h3>
          <button className="btn green" onClick={() => setShowTrack(true)}>
            Track
          </button>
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