import axios from 'axios';

// Configure Axios globally
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  // withCredentials: true,
});

// // Interceptor: Attach token if it exists
// api.interceptors.request.use((config) => {
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

export default api;

