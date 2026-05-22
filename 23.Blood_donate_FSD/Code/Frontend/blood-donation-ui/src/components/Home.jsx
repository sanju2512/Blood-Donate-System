import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', background: '#f8fafc', minHeight: '100vh', paddingBottom: '2rem' }}>
      {/* Hero Section */}
      <section style={{ background: "linear-gradient(90deg, #b71c1c 60%, #f44336 100%)", color: "#fff", padding: "3rem 1rem 2rem 1rem", textAlign: "center", borderRadius: "0 0 32px 32px", boxShadow: "0 4px 16px rgba(183,28,28,0.08)" }}>
        <h1 style={{ fontSize: "2.5rem", fontWeight: 700, marginBottom: "1rem", letterSpacing: "-1px" }}>Donate Blood, Save Lives</h1>
        <p style={{ fontSize: "1.25rem", marginBottom: "2rem", fontWeight: 400 }}>Be the reason someone lives. Join our donor community today.</p>
        <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
          <Link to="/donors" style={{ background: "#fff", color: "#b71c1c", padding: "0.75rem 1.5rem", borderRadius: "24px", fontWeight: 600, textDecoration: "none", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", transition: "background 0.2s, color 0.2s" }}>Become a Donor</Link>
          <Link to="/donations" style={{ background: "#fff", color: "#b71c1c", padding: "0.75rem 1.5rem", borderRadius: "24px", fontWeight: 600, textDecoration: "none", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", transition: "background 0.2s, color 0.2s" }}>View Donations</Link>
          <Link to="/donations" style={{ background: "#fff", color: "#b71c1c", padding: "0.75rem 1.5rem", borderRadius: "24px", fontWeight: 600, textDecoration: "none", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", transition: "background 0.2s, color 0.2s" }}>Register Donation</Link>
        </div>
      </section>

      {/* About Section */}
      <section style={{ maxWidth: "700px", margin: "2.5rem auto 1.5rem auto", background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", padding: "2rem" }}>
        <h2 style={{ color: "#b71c1c", marginBottom: "1rem" }}>About Us</h2>
        <p style={{ fontSize: "1.1rem", color: "#333" }}>
          Our mission is to make blood donation simple, transparent, and accessible for all. We connect donors with those in need through a smart, streamlined system.
        </p>
      </section>

      {/* Why Donate Section */}
      <section style={{ maxWidth: "900px", margin: "2rem auto 1.5rem auto", padding: "1.5rem 1rem" }}>
        <h2 style={{ color: "#b71c1c", textAlign: "center", marginBottom: "1.5rem" }}>Why Donate?</h2>
        <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 220px", background: "#fff", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", padding: "1.5rem", textAlign: "center" }}>
            <span style={{ fontSize: "2.5rem" }}>❤️</span>
            <h3 style={{ color: "#b71c1c", margin: "0.75rem 0 0.5rem 0" }}>Save 3 Lives</h3>
            <p style={{ color: "#444" }}>One donation can save up to 3 lives.</p>
          </div>
          <div style={{ flex: "1 1 220px", background: "#fff", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", padding: "1.5rem", textAlign: "center" }}>
            <span style={{ fontSize: "2.5rem" }}>⏱️</span>
            <h3 style={{ color: "#b71c1c", margin: "0.75rem 0 0.5rem 0" }}>Safe & Quick</h3>
            <p style={{ color: "#444" }}>Safe and quick process for every donor.</p>
          </div>
          <div style={{ flex: "1 1 220px", background: "#fff", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", padding: "1.5rem", textAlign: "center" }}>
            <span style={{ fontSize: "2.5rem" }}>🔔</span>
            <h3 style={{ color: "#b71c1c", margin: "0.75rem 0 0.5rem 0" }}>Get Notified</h3>
            <p style={{ color: "#444" }}>You get notified when your blood saves a life.</p>
          </div>
        </div>
      </section>

      {/* Stats / Impact Section */}
      <section style={{ maxWidth: "700px", margin: "2rem auto 1.5rem auto", background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", padding: "2rem" }}>
        <h2 style={{ color: "#b71c1c", marginBottom: "1.5rem", textAlign: "center" }}>Our Impact</h2>
        <div style={{ display: "flex", justifyContent: "space-around", gap: "1.5rem", flexWrap: "wrap" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "2rem", fontWeight: 700, color: "#b71c1c" }}>123</div>
            <div style={{ color: "#444" }}>Total Donors</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "2rem", fontWeight: 700, color: "#b71c1c" }}>87</div>
            <div style={{ color: "#444" }}>Total Donations</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "2rem", fontWeight: 700, color: "#b71c1c" }}>210+</div>
            <div style={{ color: "#444" }}>Lives Impacted</div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section style={{ maxWidth: "700px", margin: "2rem auto 1.5rem auto", background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", padding: "2rem" }}>
        <h2 style={{ color: "#b71c1c", marginBottom: "1.5rem", textAlign: "center" }}>How it Works</h2>
        <ol style={{ color: "#444", fontSize: "1.1rem", paddingLeft: "1.5rem" }}>
          <li style={{ marginBottom: "0.75rem" }}>Register as a donor</li>
          <li style={{ marginBottom: "0.75rem" }}>Log your donation</li>
          <li>Track your impact</li>
        </ol>
      </section>

      {/* Testimonials Section */}
      <section style={{ maxWidth: "700px", margin: "2rem auto 1.5rem auto", background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", padding: "2rem" }}>
        <h2 style={{ color: "#b71c1c", marginBottom: "1.5rem", textAlign: "center" }}>Testimonials</h2>
        <blockquote style={{ fontStyle: "italic", color: "#333", borderLeft: "4px solid #b71c1c", paddingLeft: "1rem", marginBottom: "0.5rem" }}>
          “I never knew it was this easy to help someone. Thanks to this platform, I feel like a hero.”
        </blockquote>
        <div style={{ textAlign: "right", color: "#b71c1c", fontWeight: 500 }}>– A Donor</div>
      </section>

      {/* Contact / Footer Section */}
      <footer style={{ background: "#b71c1c", color: "#fff", padding: "2rem 1rem 1rem 1rem", borderRadius: "16px 16px 0 0", marginTop: "2.5rem", textAlign: "center" }}>
        <div style={{ marginBottom: "0.5rem" }}>
          <span style={{ fontWeight: 500 }}>Contact us:</span> blooddonate@example.com
        </div>
        <div style={{ marginBottom: "0.5rem" }}>
          <span style={{ fontWeight: 500 }}>Emergency Helpline:</span> 1800-123-456
        </div>
        <div>
          <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" style={{ color: "#fff", margin: "0 0.5rem", textDecoration: "underline" }}>Twitter</a>
          <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" style={{ color: "#fff", margin: "0 0.5rem", textDecoration: "underline" }}>Facebook</a>
          <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" style={{ color: "#fff", margin: "0 0.5rem", textDecoration: "underline" }}>Instagram</a>
        </div>
        <div style={{ marginTop: "1rem", fontSize: "0.95rem" }}>© {new Date().getFullYear()} Blood Donation Management System</div>
      </footer>
    </div>
  );
}

export default Home;