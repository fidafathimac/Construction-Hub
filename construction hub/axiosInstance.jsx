// src/utils/axiosInstance.js or wherever you prefer
import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:8000/api/',
});

export default axiosInstance;