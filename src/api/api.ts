import axios from "axios";

const api = axios.create({
  baseURL: "http://192.168.8.72:8000/api", // replace with your LAN IP
  timeout: 8000,
});

export default api;
