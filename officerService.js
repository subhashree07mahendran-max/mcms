import axios from "axios";

const API_URL = "http://localhost:5000/api/officers";

const getOfficers = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

const getOfficerById = async (id) => {
  const response = await axios.get(
    `${API_URL}/${id}`
  );

  return response.data;
};

const getPerformance = async () => {
  const response = await axios.get(
    `${API_URL}/performance`
  );

  return response.data;
};

export default {
  getOfficers,
  getOfficerById,
  getPerformance,
};