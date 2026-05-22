
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DonorForm from './components/DonorForm';
import DonorList from './components/DonorList';
import DonationForm from './components/DonationForm';
import DonationList from './components/DonationList';
import Header from './components/Header';
import Home from './components/Home';

const App = () => {
  const [donors, setDonors] = useState([]);
  const [donations, setDonations] = useState([]);

  const handleAddDonor = (donor) => {
    setDonors((prev) => [...prev, donor]);
  };

  const handleAddDonation = (donation) => {
    setDonations((prev) => [...prev, donation]);
  };

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/donors" element={
          <>
            <DonorForm onAdd={handleAddDonor} />
            <DonorList />
          </>
        } />
        <Route path="/donations" element={
          <>
            <DonationForm onAdd={handleAddDonation} />
            <DonationList />
          </>
        } />
      </Routes>
    </Router>
  );
};

export default App;
