import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header style={{
      background: 'linear-gradient(90deg, #b71c1c 60%, #d32f2f 100%)',
      color: 'white',
      padding: '1.5rem 0 1rem 0',
      textAlign: 'center',
      boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
      position: 'relative',
      marginBottom: '2rem'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
        <span style={{ fontSize: '2.5rem', verticalAlign: 'middle' }}>&#10084;&#65039;</span>
        <h1 style={{ fontFamily: 'Segoe UI, Arial, sans-serif', fontWeight: 700, fontSize: '2.2rem', margin: 0, letterSpacing: '1px' }}>
          Blood Donation Management System
        </h1>
      </div>
      <nav style={{ marginTop: '0.5rem' }}>
        <Link
          to="/"
          style={{
            color: 'white',
            margin: '0 1.5rem',
            textDecoration: 'none',
            fontWeight: 500,
            fontSize: '1.1rem',
            padding: '0.3rem 1rem',
            borderRadius: '20px',
            transition: 'background 0.2s, color 0.2s'
          }}
          onMouseOver={e => e.target.style.background='#fff3e0'}
          onMouseOut={e => e.target.style.background='transparent'}
        >
          Home
        </Link>
        <Link
          to="/donors"
          style={{
            color: 'white',
            margin: '0 1.5rem',
            textDecoration: 'none',
            fontWeight: 500,
            fontSize: '1.1rem',
            padding: '0.3rem 1rem',
            borderRadius: '20px',
            transition: 'background 0.2s, color 0.2s'
          }}
          onMouseOver={e => e.target.style.background='#fff3e0'}
          onMouseOut={e => e.target.style.background='transparent'}
        >
          Donors
        </Link>
        <Link
          to="/donations"
          style={{
            color: 'white',
            margin: '0 1.5rem',
            textDecoration: 'none',
            fontWeight: 500,
            fontSize: '1.1rem',
            padding: '0.3rem 1rem',
            borderRadius: '20px',
            transition: 'background 0.2s, color 0.2s'
          }}
          onMouseOver={e => e.target.style.background='#fff3e0'}
          onMouseOut={e => e.target.style.background='transparent'}
        >
          Donations
        </Link>
      </nav>
    </header>
  );
}

export default Header;