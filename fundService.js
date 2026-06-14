import axios from "axios";

const API_URL = "http://localhost:5000/api/funds";

const getFunds = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

const allocateFund = async (data) => {
  const response = await axios.post(
    `${API_URL}/allocate`,
    data
  );

  return response.data;
};

const getFundUtilization = async () => {
  const response = await axios.get(
    `${API_URL}/utilization`
  );

  return response.data;
};

export default {
  getFunds,
  allocateFund,
  getFundUtilization,
};