import axios from "axios";

const API_URL = "http://localhost:5000/api/reports";

const getComplaintReports = async () => {
  const response = await axios.get(
    `${API_URL}/complaints`
  );

  return response.data;
};

const getProjectReports = async () => {
  const response = await axios.get(
    `${API_URL}/projects`
  );

  return response.data;
};

const getFundReports = async () => {
  const response = await axios.get(
    `${API_URL}/funds`
  );

  return response.data;
};

const getAnalytics = async () => {
  const response = await axios.get(
    `${API_URL}/analytics`
  );

  return response.data;
};

export default {
  getComplaintReports,
  getProjectReports,
  getFundReports,
  getAnalytics,
};