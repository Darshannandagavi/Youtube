
import axios from "axios";

let getClerkToken = null;

export const setClerkTokenGetter = (getter) => {
  getClerkToken = typeof getter === "function" ? getter : null;
};

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: true,
});

API.interceptors.request.use(async (request) => {
  if (getClerkToken) {
    const token = await getClerkToken();
    if (token) {
      request.headers.Authorization = `Bearer ${token}`;
    }
  }
  return request;
});

export default API;
