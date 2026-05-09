import axios from 'axios';

const api = axios.create({
  baseURL: 'http://146.235.38.123:8080/', 
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;