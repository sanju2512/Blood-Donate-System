import React, { useState } from 'react';
import { addDonor } from '../services/api';

const DonorForm = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [bloodType, setBloodType] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newDonor = await addDonor({ name, bloodType });
    onAdd(newDonor);
    setName('');
    setBloodType('');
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
      <h2 style={{ textAlign: 'center', color: '#b71c1c', marginBottom: '1.5rem' }}>Add Donor</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input
          type="text"
          placeholder="Donor Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <input
          type="text"
          placeholder="Blood Type"
          value={bloodType}
          onChange={(e) => setBloodType(e.target.value)}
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
          Add Donor
        </button>
      </form>
    </div>
  );
};

export default DonorForm;
