import axios from 'axios';

/**
 * Instance Axios de base avec l'URL du backend configurée ici.
 * Pour changer d'environnement (dev → prod), modifiez uniquement ce fichier.
 */
const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json' },
});

// Intercepteur : ajoute automatiquement le token JWT à chaque requête
api.interceptors.request.use((config) => {
  const tokens = localStorage.getItem('authTokens');
  if (tokens) {
    try {
      const parsed = JSON.parse(tokens);
      if (parsed.access) {
        config.headers.Authorization = `Bearer ${parsed.access}`;
      }
    } catch (e) {
      // Token corrompu — on ignore
    }
  }
  return config;
});

export default api;
