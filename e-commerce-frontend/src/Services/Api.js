import axios from "axios";

const BASE_URL = "http://localhost:5001/api"; // Adjust the URL as needed

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // if you use cookies
});

export const getPhotos = () => api.get("/images");
export const uploadPhoto = (data) =>
  api.post("/images", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const getEvents = () => api.get("/events");
export const createEvent = (data) => api.post("/events", data);

export default api;
