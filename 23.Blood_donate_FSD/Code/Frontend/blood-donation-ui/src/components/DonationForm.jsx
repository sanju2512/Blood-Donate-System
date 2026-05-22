import React, { useState } from 'react';
import { addDonation } from '../services/api';

const DonationForm = ({ onAdd }) => {
  const [date, setDate] = useState('');
  const [donorId, setDonorId] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newDonation = await addDonation({ date, donorId });
    onAdd(newDonation);
    setDate('');
    setDonorId('');
  };

  return (
    <div style={{
      maxWidth: '400px',
      margin: '2rem auto',
      padding: '2rem',
      background: '#fff',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ textAlign: 'center', color: '#b71c1c', marginBottom: '1.5rem' }}>Add Donation</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <input
          type="text"
          placeholder="Donor ID"
          value={donorId}
          onChange={(e) => setDonorId(e.target.value)}
          required
          style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button
          type="submit"
          style={{
            padding: '0.5rem',
            borderRadius: '4px',
            border: 'none',
            background: '#b71c1c',
            color: 'white',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'background 0.2s'
          }}
        >
          Add Donation
        </button>
      </form>
    </div>
  );
};

export default DonationForm;
