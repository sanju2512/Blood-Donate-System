import React, { useEffect, useState } from 'react';
import { getDonations } from '../services/api';

const DonationList = () => {
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    const fetchDonations = async () => {
      const data = await getDonations();
      setDonations(data);
    };
    fetchDonations();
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
      <h2 style={{ textAlign: 'center', color: '#b71c1c', marginBottom: '1.5rem' }}>Donations</h2>
      {donations.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#888' }}>No donations found.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f5f5f5' }}>
              <th style={{ padding: '0.75rem', borderBottom: '2px solid #b71c1c', color: '#b71c1c', textAlign: 'left' }}>Date</th>
              <th style={{ padding: '0.75rem', borderBottom: '2px solid #b71c1c', color: '#b71c1c', textAlign: 'left' }}>Donor ID</th>
            </tr>
          </thead>
          <tbody>
            {donations.map((donation) => (
              <tr key={donation.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '0.75rem' }}>{donation.date}</td>
                <td style={{ padding: '0.75rem' }}>{donation.donorId}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DonationList;
