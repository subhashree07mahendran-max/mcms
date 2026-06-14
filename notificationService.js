import axios from "axios";

const API_URL =
  "http://localhost:5000/api/notifications";

const getNotifications = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

const markAsRead = async (id) => {
  const response = await axios.put(
    `${API_URL}/${id}/read`
  );

  return response.data;
};

const deleteNotification = async (id) => {
  const response = await axios.delete(
    `${API_URL}/${id}`
  );

  return response.data;
};

export default {
  getNotifications,
  markAsRead,
  deleteNotification,
};