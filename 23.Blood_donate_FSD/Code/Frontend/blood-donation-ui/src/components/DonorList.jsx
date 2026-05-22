import React, { useEffect, useState } from 'react';
import { getDonors } from '../services/api';

const DonorList = () => {
  const [donors, setDonors] = useState([]);

  useEffect(() => {
    const fetchDonors = async () => {
      const data = await getDonors();
      setDonors(data);
    };
    fetchDonors();
  }, []);

  return (
    <div style={{
      maxWidth: '600px',
      margin: '2rem auto',
      padding: '2rem',
      background: '#fff',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ textAlign: 'center', color: '#b71c1c', marginBottom: '1.5rem' }}>Donors</h2>
      {donors.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#888' }}>No donors found.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f5f5f5' }}>
              <th style={{ padding: '0.75rem', borderBottom: '2px solid #b71c1c', color: '#b71c1c', textAlign: 'left' }}>Name</th>
              <th style={{ padding: '0.75rem', borderBottom: '2px solid #b71c1c', color: '#b71c1c', textAlign: 'left' }}>Blood Type</th>
            </tr>
          </thead>
          <tbody>
            {donors.map((donor) => (
              <tr key={donor.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '0.75rem' }}>{donor.name}</td>
                <td style={{ padding: '0.75rem' }}>{donor.bloodType}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DonorList;
