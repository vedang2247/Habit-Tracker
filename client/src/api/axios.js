import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api', // Point this to your Express server
  withCredentials: true, // Mandates that the browser sends the HttpOnly cookie
});

export default api;