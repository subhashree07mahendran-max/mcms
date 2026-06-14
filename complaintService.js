import axios from "axios";

const API_URL = "http://localhost:5000/api/complaints";

const getComplaints = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

const getComplaintById = async (id) => {
  const response = await axios.get(
    `${API_URL}/${id}`
  );

  return response.data;
};

const createComplaint = async (data) => {
  const response = await axios.post(
    API_URL,
    data
  );

  return response.data;
};

const updateComplaint = async (id, data) => {
  const response = await axios.put(
    `${API_URL}/${id}`,
    data
  );

  return response.data;
};

const deleteComplaint = async (id) => {
  const response = await axios.delete(
    `${API_URL}/${id}`
  );

  return response.data;
};

export default {
  getComplaints,
  getComplaintById,
  createComplaint,
  updateComplaint,
  deleteComplaint,
};