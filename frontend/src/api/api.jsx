import axios from 'axios';
const api = axios.create({ baseURL: 'http://localhost:4002' });
export function setToken(token) {
  api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}
export default api;
