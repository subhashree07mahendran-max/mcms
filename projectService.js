import axios from "axios";

const API_URL = "http://localhost:5000/api/projects";

const getProjects = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

const getProjectById = async (id) => {
  const response = await axios.get(
    `${API_URL}/${id}`
  );

  return response.data;
};

const createProject = async (data) => {
  const response = await axios.post(
    API_URL,
    data
  );

  return response.data;
};

const updateProject = async (id, data) => {
  const response = await axios.put(
    `${API_URL}/${id}`,
    data
  );

  return response.data;
};

export default {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
};