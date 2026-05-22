import axios from 'axios';

const BASE_URL = 'http://localhost:8080';

export const getDonors = async () => {
  const res = await axios.get(`${BASE_URL}/donors`);
  return res.data;
};

export const addDonor = async (donor) => {
  const res = await axios.post(`${BASE_URL}/donors`, donor);
  return res.data;
};

export const getDonations = async () => {
  const res = await axios.get(`${BASE_URL}/donations`);
  return res.data;
};

export const addDonation = async (donation) => {
  const res = await axios.post(`${BASE_URL}/donations`, donation);
  return res.data;
};
