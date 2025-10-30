import axios from 'axios';

// Usar variável de ambiente ou fallback para desenvolvimento
const baseURL = process.env.REACT_APP_API_URL || 'http://localhost:3033/';

const instance = axios.create({
  baseURL: baseURL,
});

export default instance;