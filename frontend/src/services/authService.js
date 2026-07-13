import api from './api';

/** Connexion — retourne { access, user_id, username, is_staff } */
export const login = (username, password) =>
  api.post('/auth/login', { username, password });

/** Inscription d'un nouvel utilisateur */
export const register = (userData) =>
  api.post('/auth/register', userData);

/** Demande d'envoi d'un code de réinitialisation par email */
export const requestPasswordReset = (email) =>
  api.post('/auth/password-reset', { email });

/** Confirmation du code et changement de mot de passe */
export const confirmPasswordReset = (email, code, new_password) =>
  api.post('/auth/password-reset/confirm', { email, code, new_password });
