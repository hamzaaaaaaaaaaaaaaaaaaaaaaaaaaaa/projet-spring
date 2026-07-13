import api from './api';

/** Liste des dépôts (tous si admin, sinon les miens) */
export const getDeposits = () => api.get('/deposits');

/** Créer un nouveau dépôt */
export const createDeposit = (data) => api.post('/deposits', data);

/** Modifier un dépôt existant */
export const updateDeposit = (id, data) => api.put(`/deposits/${id}`, data);

/** Supprimer un dépôt */
export const deleteDeposit = (id) => api.delete(`/deposits/${id}`);

/** Statistiques par matériau */
export const getStatistics = () => api.get('/deposits/statistics');
